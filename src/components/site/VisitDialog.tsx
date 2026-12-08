import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { track, waLink, waMessages } from "@/lib/whatsapp";

const Ctx = createContext<(source: string) => void>(() => {});
export const useVisit = () => useContext(Ctx);

const periods = ["manhã", "tarde"];
const fieldCls =
  "h-12 w-full border-0 border-b border-hairline-strong bg-transparent px-0 text-base text-heading [color-scheme:light] placeholder:text-subtle focus-visible:border-primary focus-visible:outline-none";

export function VisitProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState("manhã");
  const openerRef = useRef<HTMLElement | null>(null);
  const openDialog = (source: string) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    track("agendar_visita_abrir", { source });
    setOpen(true);
  };
  const restoreFocus = (event: Event) => {
    event.preventDefault();
    if (openerRef.current?.isConnected) {
      openerRef.current.focus();
      return;
    }
    document.querySelector<HTMLElement>('button[aria-label="Abrir menu"]')?.focus();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const d = date ? date.split("-").reverse().join("/") : "";
    track("agendar_visita_enviar", { period });
    window.open(waLink(waMessages.visit(name.trim(), d, period)), "_blank", "noopener");
    setOpen(false);
  };

  return (
    <Ctx.Provider value={openDialog}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent onCloseAutoFocus={restoreFocus} className="rounded-3xl border border-hairline bg-paper p-8 shadow-none sm:max-w-md">
          <DialogHeader className="text-left">
            <p className="eyebrow">Rua da Paz, 17</p>
            <DialogTitle className="mt-3 font-sans text-[28px] font-bold tracking-tight text-heading">Agende sua visita.</DialogTitle>
            <DialogDescription className="text-[14px] text-subtle">
              Enviamos seu pedido pelo WhatsApp. A equipe confirma o horário.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="mt-4 space-y-6">
            <div>
              <label htmlFor="v-name" className="eyebrow">Seu nome</label>
              <input id="v-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldCls} />
            </div>
            <div>
              <label htmlFor="v-date" className="eyebrow">Data preferida</label>
              <input id="v-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={fieldCls} />
            </div>
            <fieldset>
              <legend className="eyebrow">Período preferido</legend>
              <div className="mt-3 grid grid-cols-2 border border-hairline-strong">
                {periods.map((p, i) => (
                  <label
                    key={p}
                    className={`flex h-12 cursor-pointer items-center justify-center text-[14px] capitalize has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-primary ${i ? "border-l border-hairline-strong" : ""}`}
                  >
                    <input type="radio" name="period" value={p} checked={period === p} onChange={() => setPeriod(p)} className="sr-only" />
                    {p}
                  </label>
                ))}
              </div>
            </fieldset>
            <Button type="submit" variant="solid" className="w-full">Enviar pelo WhatsApp</Button>
          </form>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
