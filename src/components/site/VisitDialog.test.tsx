import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VisitProvider, useVisit } from "./VisitDialog";

function Opener() {
  const visit = useVisit();
  return <button onClick={() => visit("teste")}>Abrir agendamento</button>;
}

describe("agendamento de visita", () => {
  it("devolve o foco ao botão que abriu a janela quando ela fecha com Escape", async () => {
    render(
      <VisitProvider>
        <Opener />
      </VisitProvider>,
    );
    const opener = screen.getByRole("button", { name: "Abrir agendamento" });
    opener.focus();
    fireEvent.click(opener);

    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(opener).toHaveFocus());
  });
});
