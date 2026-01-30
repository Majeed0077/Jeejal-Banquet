import { HeroCorner } from "./HeroCorner";

export function HeroCornerRight({ className = "" }: { className?: string }) {
  return <HeroCorner className={`scale-x-[-1] ${className}`} />;
}
