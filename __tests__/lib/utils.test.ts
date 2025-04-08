import { cn } from "@/lib/utils"
import { describe, expect, it } from "vitest"

describe("Utils", () => {
  describe("cn function", () => {
    it("combines class names correctly", () => {
      const result = cn("class1", "class2")
      expect(result).toBe("class1 class2")
    })

    it("handles conditional class names", () => {
      const result = cn("class1", true && "class2", false && "class3")
      expect(result).toBe("class1 class2")
    })

    it("handles undefined and null values", () => {
      const result = cn("class1", undefined, null, "class2")
      expect(result).toBe("class1 class2")
    })

    it("handles object notation for conditional classes", () => {
      const result = cn("class1", { class2: true, class3: false })
      expect(result).toBe("class1 class2")
    })
  })
})

