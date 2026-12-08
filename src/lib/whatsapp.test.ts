import { describe, expect, it } from "vitest";
import { waLink, waMessages, brl } from "./whatsapp";
import { plans, rooms } from "./site-data";

describe("whatsapp", () => {
  it("encodes message into wa.me link", () => {
    expect(waLink("Olá mundo")).toBe("https://wa.me/5567998393633?text=Ol%C3%A1%20mundo");
  });
  it("plan prices match", () => {
    expect(plans.map((p) => p.price)).toEqual([170, 270]);
  });
  it("room message includes price", () => {
    const v = rooms.find((r) => r.id === "video")!.prices[1]!;
    expect(v.price).toBe(210);
    expect(waMessages.room("Sala de Videoconferência", v.label, v.price)).toContain(brl(210));
  });
});
