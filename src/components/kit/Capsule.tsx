import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The kit's capsule button (`.btn`). One primary per view.
 * `white` and `photo` are for use on top of a scene image, where the theme doesn't apply.
 */
const capsule = cva(
  "pressable inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold tracking-[-0.01em] disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary: "bg-brand text-white shadow-[0_8px_24px_-10px_hsl(var(--brand)/0.8)] hover:brightness-110",
        tinted: "bg-brand-tint text-link hover:brightness-110",
        gray: "bg-muted text-foreground hover:bg-fill-strong",
        plain: "text-link hover:opacity-75",
        black: "bg-black text-white shadow-[0_14px_34px_-14px_rgba(0,0,0,0.7)] hover:bg-[#1c1c1e]",
        white: "bg-white text-black shadow-[0_10px_30px_-12px_rgba(0,20,80,0.6)] hover:bg-white/90",
        photo: "on-photo text-white hover:bg-[#13295f]",
      },
      size: {
        sm: "h-9 px-4 text-[14px]",
        md: "h-11 px-5 text-[15px]",
        lg: "h-[52px] px-6 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface CapsuleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof capsule> {
  asChild?: boolean;
}

export type CapsuleVariant = NonNullable<CapsuleProps["variant"]>;
export type CapsuleSize = NonNullable<CapsuleProps["size"]>;

export const Capsule = React.forwardRef<HTMLButtonElement, CapsuleProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(capsule({ variant, size }), className)} {...props} />;
  },
);
Capsule.displayName = "Capsule";
