import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/site-data";
import { brl, track, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "h3";
}) {
  return <Tag className={cn("eyebrow", className)}>{children}</Tag>;
}

export function Hairline({
  className,
  vertical,
  tone = "base",
}: {
  className?: string;
  vertical?: boolean;
  tone?: "soft" | "base" | "strong" | "accent" | "dark";
}) {
  const color = {
    soft: "bg-hairline-soft",
    base: "bg-hairline",
    strong: "bg-hairline-strong",
    accent: "bg-primary",
    dark: "bg-hairline-dark",
  }[tone];
  return (
    <span
      aria-hidden="true"
      className={cn("block shrink-0", vertical ? "w-px self-stretch" : "h-px w-full", color, className)}
    />
  );
}

const tones = {
  "ink-800": "bg-ink-800",
  "ink-700": "bg-ink-700",
  "ink-600": "bg-ink-600",
  paper: "bg-paper text-near-black [--eyebrow-color:var(--accent-light)] [&_h2]:text-near-black [&_h3]:text-near-black",
  brand:
    "bg-primary text-on-dark [--eyebrow-color:var(--on-dark-subtle)] [&_h2]:text-on-dark [&_h3]:text-on-dark [&_h4]:text-on-dark",
} as const;

export function Section({
  id,
  tone = "ink-800",
  labelledBy,
  className,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section-y", tones[tone], className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  as?: "div" | "li";
}) {
  return <Tag className={className}>{children}</Tag>;
}

type ActionLinkProps = {
  children: ReactNode;
  href: string;
  className?: string | undefined;
  external?: boolean | undefined;
  underline?: boolean | undefined;
  onClick?: (() => void) | undefined;
  ariaLabel?: string | undefined;
  tone?: "accent" | "light" | undefined;
};

export function ActionLink({
  children,
  href,
  className,
  external,
  underline,
  onClick,
  ariaLabel,
  tone = "accent",
}: ActionLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "action-text group inline-flex min-h-11 items-center underline-offset-4 hover:underline",
        tone === "accent" ? "text-primary" : "text-sky",
        className,
      )}
    >
      <span className={cn(underline && "underline")}>{children}</span>
    </a>
  );
}

export function WaActionLink({
  children,
  message,
  event,
  className,
  ariaLabel,
  underline,
  tone,
}: {
  children: ReactNode;
  message?: string;
  event: string;
  className?: string;
  ariaLabel?: string;
  underline?: boolean;
  tone?: "accent" | "light";
}) {
  return (
    <ActionLink
      href={waLink(message)}
      external
      underline={underline}
      className={className}
      ariaLabel={ariaLabel}
      tone={tone}
      onClick={() => track("whatsapp_click", { source: event })}
    >
      {children}
    </ActionLink>
  );
}

export function PhotoFrame({
  image,
  caption,
  label,
  className,
  priority = false,
  overlay = "none",
  sizes,
}: {
  image: SiteImage;
  caption: string;
  label?: string;
  className?: string;
  priority?: boolean;
  overlay?: "none" | "light" | "strong" | "left" | "deep";
  sizes?: string;
  zoom?: boolean;
}) {
  const layer = {
    none: "bg-transparent",
    light: "bg-ink-900/15",
    strong: "bg-ink-900/55",
    deep: "bg-ink-900/85",
    left: "bg-[linear-gradient(90deg,var(--ink-900)_0%,color-mix(in_srgb,var(--ink-900)_82%,transparent)_45%,color-mix(in_srgb,var(--ink-900)_20%,transparent)_100%)]",
  }[overlay];
  return (
    <div className={cn("group/photo relative overflow-hidden bg-ink-600", className)}>
      {image.src ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes ?? image.sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "sync" : "async"}
          className="photo-tone absolute inset-0 size-full object-cover"
        />
      ) : (
        <span role="img" aria-label={caption} className="absolute inset-0 flex items-end p-4">
          <span className="text-sm text-subtle">{caption}</span>
        </span>
      )}
      {image.src && overlay !== "none" && <span aria-hidden="true" className={cn("absolute inset-0", layer)} />}
      {label && (
        <span className="eyebrow absolute left-4 top-4 rounded-full bg-ink-900/85 px-4 py-2 !text-on-dark">{label}</span>
      )}
    </div>
  );
}

export function PriceRow({ label, price, className }: { label: string; price: number; className?: string }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 border-b border-hairline py-4", className)}>
      <dt className="min-w-0 text-[15px]">{label}</dt>
      <dd className="tabular shrink-0 text-[19px] font-bold text-heading">{brl(price)}</dd>
    </div>
  );
}

export function WaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <path d="M3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5l.9 2-.6.8c.5 1 1.3 1.8 2.3 2.3l.8-.6 2 .9v.5c0 .3-.2.7-.6.9-.7.4-1.6.3-3-.4a8 8 0 0 1-3.3-3.4c-.4-.9-.4-1.8.2-2.4z" />
    </svg>
  );
}
