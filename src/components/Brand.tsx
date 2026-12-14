import {
  ArrowRightLeft, BellRing, Gauge, Layers, ListCollapse, LoaderCircle, Menu, MousePointerClick,
  PanelBottom, PanelLeft, PanelTop, Sparkles, SquareStack, TextCursorInput, Type, type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  ArrowRightLeft, BellRing, Gauge, ListCollapse, LoaderCircle, Menu, MousePointerClick, PanelBottom, PanelLeft, PanelTop, Sparkles, SquareStack, TextCursorInput, Type,
};

export function CategoryIcon({ name, size = 18 }: { name: string; size?: number }) {
  const Icon = categoryIcons[name] ?? Layers;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function Logo() {
  return (
    <svg className="logo-mark" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <rect width="34" height="34" rx="10" className="logo-bg" />
      <path d="M8 25 C 15 25, 13 9, 26 9" className="logo-curve" />
      <rect x="5.5" y="22.5" width="5" height="5" rx="1" transform="rotate(45 8 25)" className="logo-key-a" />
      <rect x="23.5" y="6.5" width="5" height="5" rx="1" transform="rotate(45 26 9)" className="logo-key-b" />
    </svg>
  );
}

