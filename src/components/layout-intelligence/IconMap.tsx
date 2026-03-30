import {
  DoorOpen,
  DoorClosed,
  CreditCard,
  BookOpen,
  Package,
  Zap,
  ArrowRight,
  AlertCircle,
  AlertTriangle,
  TrendingUp,
  Layout,
  Move,
  Sparkles,
  Navigation,
  Info,
  HelpCircle,
  Plus,
  X,
  CheckCircle,
  type LucideIcon,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Single source of truth for all icons used across layout-intelligence.
// Adding a new icon: import it above, add an entry here — that's it.
// `satisfies` ensures every value is a valid LucideIcon while preserving
// the exact key literals for `IconName` inference below.
// ---------------------------------------------------------------------------
export const iconMap = {
  DoorOpen,
  DoorClosed,
  CreditCard,
  BookOpen,
  Package,
  Zap,
  ArrowRight,
  AlertCircle,
  AlertTriangle,
  TrendingUp,
  Layout,
  Move,
  Sparkles,
  Navigation,
  Info,
  HelpCircle,
  Plus,
  X,
  CheckCircle,
} satisfies Record<string, LucideIcon>;

/** Union of every valid icon name — auto-derived, always in sync with the map. */
export type IconName = keyof typeof iconMap;

/** Re-export for convenience when the component type is needed. */
export type { LucideIcon };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Type guard — narrows an arbitrary `string` to `IconName`.
 * Safe for runtime data coming from JSON, props, or data files.
 */
export function isIconName(name: string): name is IconName {
  return Object.prototype.hasOwnProperty.call(iconMap, name);
}

/**
 * Safe icon resolver — always returns a `LucideIcon`, never `undefined`.
 * Unknown names fall back to `HelpCircle` so callers never need to null-check.
 */
export function getIcon(name: string): LucideIcon {
  return isIconName(name) ? iconMap[name] : HelpCircle;
}

