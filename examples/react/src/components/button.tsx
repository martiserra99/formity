import { cva } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "flex shrink-0 cursor-pointer items-center justify-center font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary:
          "h-10.5 gap-2.5 rounded-[10px] bg-accent px-5.5 text-lg text-on-accent hover:bg-[#10b981]",
        secondary:
          "h-10.5 gap-2.5 rounded-[10px] border-2 border-line bg-surface px-4 text-lg text-ink hover:border-accent-strong",
        tint: "h-8.5 rounded-lg bg-tint px-3 text-base text-accent-text hover:bg-tint-strong hover:text-ink",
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
