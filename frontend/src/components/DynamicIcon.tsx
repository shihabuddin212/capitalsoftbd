import {
  Code2,
  Smartphone,
  BrainCircuit,
  CloudCog,
  Building2,
  ShieldCheck,
  Users,
  Layers,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  GraduationCap,
  Cpu,
  Globe2,
} from "lucide-react";

const ICON_MAP = {
  Code2,
  Smartphone,
  BrainCircuit,
  CloudCog,
  Building2,
  ShieldCheck,
  Users,
  Layers,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  GraduationCap,
  Cpu,
  Globe2,
} as const;

export type DynamicIconName = keyof typeof ICON_MAP;

export function DynamicIcon({
  name,
  className = "h-6 w-6",
}: {
  name: DynamicIconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
