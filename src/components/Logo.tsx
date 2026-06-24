import { cn } from "@/lib/utils";
import logo from "@/assets/infensol-logo.png";

interface LogoProps {
  className?: string;
  /** Optional small tagline under the wordmark */
  showTagline?: boolean;
}

/**
 * INFENSOL brand logo — uses the exact wordmark extracted from the brochure.
 * Transparent background, correct proportions, high resolution.
 */
export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <span className="inline-flex flex-col leading-none">
      <img
        src={logo}
        alt="INFENSOL"
        width={880}
        height={146}
        className={cn("h-7 w-auto select-none", className)}
        draggable={false}
      />
      {showTagline && (
        <span className="mt-1 pl-1 text-[8px] font-semibold uppercase tracking-[0.34em] text-muted-foreground">
          German Windows &amp; Doors
        </span>
      )}
    </span>
  );
}
