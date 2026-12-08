import { describe, expect, it } from "vitest";
import * as content from "./site-data";
import { servicePages, shouldShowTestimonials, site } from "./site-data";

describe("conteúdo do site", () => {
  it("só ativa depoimentos quando a flag está ativa e há pelo menos três", () => {
    expect(shouldShowTestimonials(true, 2)).toBe(false);
    expect(shouldShowTestimonials(true, 3)).toBe(true);
    expect(shouldShowTestimonials(false, 3)).toBe(false);
  });

  it("usa os contatos, horário e coordenadas confirmados no perfil da empresa", () => {
    expect(site.phone).toEqual({ display: "(67) 3213-0810", number: "+556732130810" });
    expect(site.email).toBe("contato@sedep.com.br");
    expect(site.hours).toBe("Segunda a sexta, das 7h30 às 17h30");
    expect(site.weekendHours).toBe("Sábado e domingo: fechado");
    expect(site.address.lat).toBe(-20.459327);
    expect(site.address.lng).toBe(-54.604805);
  });

  it("não usa travessões nem meias-riscas nos textos do site", () => {
    expect(JSON.stringify(content)).not.toMatch(/[—–]/);
  });

  it("mantém as quatro páginas de serviço com URLs únicas", () => {
    expect(servicePages.map((page) => page.slug)).toEqual([
      "escritorio-virtual",
      "endereco-fiscal-campo-grande",
      "sala-de-reuniao-campo-grande",
      "sala-de-videoconferencia-audiencias",
    ]);
    expect(new Set(servicePages.map((page) => page.slug)).size).toBe(4);
  });
});
