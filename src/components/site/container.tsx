import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...props} />;
}

export function Section({ className, tone = "white", ...props }: React.ComponentProps<"section"> & { tone?: "white" | "paper" | "brand" }) {
  return (
    <section
      className={cn(
        "py-16 sm:py-24",
        tone === "paper" && "bg-paper",
        tone === "brand" && "bg-brand-900 text-white",
        className,
      )}
      {...props}
    />
  );
}

export function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm font-semibold uppercase tracking-[0.14em] text-brand-700", className)} {...props} />;
}
