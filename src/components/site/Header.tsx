import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { header, logo, nav, serviceNav, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useVisit } from "./VisitDialog";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="/" className={cn("flex min-h-11 items-center", className)} aria-label={`${site.name}, página inicial`}>
      <img src={logo.src} alt="Espaço SEDEP Coworking" width={logo.width} height={logo.height} className="h-12 w-auto" />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const visit = useVisit();

  return (
    <header className="sticky inset-x-0 top-0 z-40 border-b border-hairline bg-paper">
      <div className="container-site flex h-24 items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <Logo />
          <span className="hidden text-[14px] text-subtle xl:inline">{header.addressEyebrow}</span>
        </div>
        <div className="flex items-center gap-7">
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex gap-7">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-[14px] font-medium text-heading transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button variant="cta" className="hidden lg:inline-flex" onClick={() => visit("header")}>
            {header.visit}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-heading hover:text-primary lg:hidden" aria-label="Abrir menu">
                <Menu className="size-6" strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-none overflow-y-auto border-0 bg-paper p-0 shadow-none sm:max-w-none [&>button:first-child]:hidden"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="container-site flex h-24 items-center justify-between">
                <Logo />
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" className="text-heading hover:text-primary" aria-label="Fechar menu">
                    <X className="size-6" strokeWidth={1.5} />
                  </Button>
                </SheetClose>
              </div>
              <nav aria-label="Menu móvel" className="container-site mt-6 pb-10">
                <ul className="border-t border-hairline">
                  {[...nav, ...serviceNav].map((item) => (
                    <li key={item.label} className="border-b border-hairline">
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-16 items-center text-[24px] font-bold tracking-tight text-heading"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="solid"
                  className="mt-10 w-full"
                  onClick={() => {
                    setOpen(false);
                    visit("menu");
                  }}
                >
                  {header.visit}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
