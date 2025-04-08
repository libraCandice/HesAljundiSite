# Multi-stage build for better efficiency and smaller final image
FROM node:20-alpine AS base

# Set working directory
WORKDIR /app

# Install dependencies only when needed
FROM base AS deps

# Install additional dependencies needed for builds
RUN apk add --no-cache libc6-compat python3 make g++ git

# Copy package files
COPY package.json ./
# Check if package-lock.json exists and use appropriate install command
RUN if [ -f package-lock.json ]; then \
        cp package-lock.json ./; \
        npm ci --legacy-peer-deps; \
    else \
        npm install --legacy-peer-deps; \
    fi \
    && npm cache clean --force \
    && rm -rf /root/.npm /root/.node-gyp

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Set environment variables
ENV NEXT_TELEMETRY_DISABLED 1
ENV NODE_ENV production

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

# Set environment variables
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Set proper permissions for the Next.js cache
RUN mkdir -p .next/cache && chown -R nextjs:nodejs .next

# Copy only necessary files from the builder stage
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/next.config.mjs ./next.config.mjs

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

# Apply security hardening
RUN apk add --no-cache dumb-init && \
    chmod -R 755 /app

# Switch to non-root user for security
USER nextjs

# Expose the port the app runs on
EXPOSE 3000

# Use dumb-init as PID 1 to handle signals properly
ENTRYPOINT ["/usr/bin/dumb-init", "--"]

# Start the application
CMD ["sh", "-c", "if [ -f ./server.js ]; then node server.js; else npx next start; fi"]

