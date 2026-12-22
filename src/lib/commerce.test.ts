import { describe, expect, it } from "vitest";
import { checkoutEnabled } from "./commerce";
describe("checkout",()=>it("remains disabled during foundation",()=>expect(checkoutEnabled).toBe(false)));
