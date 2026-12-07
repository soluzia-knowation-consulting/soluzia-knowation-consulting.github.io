import { describe, expect, it } from "vitest";
import { countdownTo } from "./countdown";

const deadline = new Date(2028, 6, 20);

describe("countdownTo (FSMA 204: 20 jul 2028)", () => {
  it("calcula meses y días restantes", () => {
    expect(countdownTo(deadline, new Date(2026, 10, 8))).toEqual({ months: 20, days: 12 });
  });
  it("devuelve cero después de la fecha", () => {
    expect(countdownTo(deadline, new Date(2029, 0, 1))).toEqual({ months: 0, days: 0 });
  });
});
