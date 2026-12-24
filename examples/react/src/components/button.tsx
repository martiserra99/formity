import { cva } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "flex shrink-0 cursor-pointer items-center justify-center text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary:
          "h-9 gap-2 rounded-lg bg-accent px-4 text-on-accent hover:bg-[#009966]",
        secondary:
          "h-9 gap-2 rounded-lg border border-line bg-surface px-3.5 text-ink hover:border-accent-strong",
        tint: "h-8 rounded-md bg-tint px-3 text-accent-text hover:bg-tint-strong hover:text-ink",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: "primary" | "secondary" | "tint";
}

export function Button({ className, variant, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant }), className)} {...props} />
  );
}
