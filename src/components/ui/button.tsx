import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-[15px] font-semibold cursor-pointer transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border border-primary bg-primary text-primary-foreground hover:bg-accent-light hover:border-accent-light",
        solid: "border border-primary bg-primary text-primary-foreground hover:bg-accent-light hover:border-accent-light",
        accent: "border border-sky bg-sky text-ink-900 hover:bg-paper hover:border-paper",
        cta: "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        ghost: "text-heading hover:text-primary",
        link: "text-primary underline underline-offset-4",
        outline: "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
        darkOutline: "border border-hairline-dark bg-transparent text-on-dark hover:bg-paper hover:text-primary",
        destructive: "border border-destructive text-destructive",
        secondary: "border border-hairline-strong bg-paper text-heading hover:border-primary hover:text-primary",
      },
      size: {
        default: "min-h-12 px-7 py-3",
        sm: "min-h-11 px-5 py-2.5",
        lg: "min-h-14 px-8 py-4 text-[15px]",
        xl: "min-h-12 px-7 py-3",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
