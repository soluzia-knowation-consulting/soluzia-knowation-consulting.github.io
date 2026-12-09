import { describe, expect, it } from "vitest";
import { SITE_VERSION } from "@/generated/version";

describe("Versión del sitio", () => {
  it("declara una versión semántica válida (mayor.menor.parche)", () => {
    expect(SITE_VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("no se queda en el valor inicial de respaldo sin actualizar", () => {
    // El fallback checkeado es "0.0.0": si aparece, version.mjs no corrió.
    expect(SITE_VERSION).not.toBe("0.0.0");
  });
});
