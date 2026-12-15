import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        brand:
          "font-ui rounded-lg border border-primary bg-primary font-semibold text-primary-foreground shadow-xs hover:bg-primary/90",
        brandOutline:
          "font-ui rounded-lg border border-primary bg-background font-semibold text-button-ink shadow-xs hover:bg-secondary",
        brandBlue:
          "rounded-lg bg-brand-blue font-semibold text-primary-foreground hover:bg-brand-blue/90 [&_svg]:size-5",
        nav: "text-nav hover:text-brand bg-transparent shadow-none",
        iconNav: "text-primary hover:text-brand bg-transparent shadow-none [&_svg]:size-6",
        arrowPrev: "text-arrow hover:text-brand-blue bg-transparent shadow-none [&_svg]:size-8",
        arrowNext: "text-brand-blue hover:text-brand-blue/80 bg-transparent shadow-none [&_svg]:size-8",
        dot: "rounded-full bg-border aria-pressed:bg-brand-blue aria-pressed:w-12 transition-all",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        header: "h-9 px-3 text-sm",
        md: "h-10 px-3.5 text-sm",
        hero: "h-12 px-[18px] text-base",
        cta: "h-[52px] px-6 text-sm",
        arrow: "h-[38px] w-8 p-0",
        dot: "h-1.5 w-4 p-0",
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
