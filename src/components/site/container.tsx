import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...props} />;
}

export function Section({ className, tone = "white", ...props }: React.ComponentProps<"section"> & { tone?: "white" | "paper" | "brand" }) {
  return (
    <section
      className={cn("py-16 sm:py-24", tone === "paper" && "border-t border-line bg-white", tone === "brand" && "bg-brand-900 text-white", className)}
      {...props}
    />
  );
}

/** Small-caps section label with a leading orange hairline (luxury eyebrow). */
export function Eyebrow({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p className={cn("lux-eyebrow flex items-center gap-3 text-muted-ink", className)} {...props}>
      <span aria-hidden className="h-px w-8 bg-orange" />
      {children}
    </p>
  );
}
