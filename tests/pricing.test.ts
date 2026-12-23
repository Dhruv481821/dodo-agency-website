import { expect, it } from "vitest";
import { estimate } from "@/config/pricing";

it("quotes only listed items, once each", () => {
  expect(estimate("starter", [])?.total).toBe(4999);
  expect(estimate("professional", ["page", "page", "invalid"])?.total).toBe(11499);
  expect(estimate("premium", ["page", "booking", "blog"])?.total).toBe(26499);
  expect(estimate("invalid", [])).toBeNull();
});
