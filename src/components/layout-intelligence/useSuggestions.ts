import { useState, useMemo, useCallback } from 'react';
import { LayoutItem, Suggestion, GRID_COLS } from './layoutData';

export const useSuggestions = (items: LayoutItem[]) => {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const suggestions = useMemo<Suggestion[]>(() => {
    const rules: Suggestion[] = [];
    const billing = items.find((i) => i.type === 'billing');
    const impulse = items.find((i) => i.type === 'impulse');
    const highDemandNearEntrance = items.some(
      (i) => (i.demand === 'high' || i.demand === 'medium') && !i.isFixed && i.x < 3
    );
    const aisle = items.find((i) => i.type === 'aisle');

    // Rule 1: Billing counter too close to entrance
    if (billing && billing.x < 6) {
      rules.push({
        id: 'rule-1',
        type: 'critical',
        title: 'Billing Counter Too Close to Entrance',
        description: 'Customers check out too quickly before exploring the full store.',
        impact: '+20% dwell time if moved deeper',
        icon: 'AlertTriangle',
        dismissed: false,
      });
    }

    // Rule 2: Impulse items far from billing
    if (impulse && billing && (impulse.x < billing.x - 2 || impulse.x > billing.x + billing.w + 2)) {
      // Re-verifying user prompt for condition: impulse item x < (GRID_COLS - 4)
      if (impulse.x < GRID_COLS - 4) {
        rules.push({
          id: 'rule-2',
          type: 'opportunity',
          title: 'Impulse Items Not Near Checkout',
          description: 'Place impulse racks within 2 cells of billing to boost add-ons.',
          impact: '+15% impulse purchases',
          icon: 'Zap',
          dismissed: false,
        });
      }
    }

    // Rule 3: High-demand items too accessible
    if (highDemandNearEntrance) {
      rules.push({
        id: 'rule-3',
        type: 'warning',
        title: 'High-Demand Items Too Accessible',
        description: 'Move staples deeper to increase store exploration and basket size.',
        impact: '+8% avg basket size',
        icon: 'TrendingUp',
        dismissed: false,
      });
    }

    // Rule 4: Aisle placement disrupts flow
    if (aisle && (aisle.y <= 1 || aisle.y >= 6)) {
      rules.push({
        id: 'rule-4',
        type: 'warning',
        title: 'Aisle Placement Disrupts Flow',
        description: 'Central horizontal placement guides customers past more products.',
        impact: '+5% product discovery',
        icon: 'Navigation',
        dismissed: false,
      });
    }

    // Rule 5: Default optimization
    if (rules.length === 0) {
      rules.push({
        id: 'rule-5',
        type: 'opportunity',
        title: 'Layout is Well Optimized!',
        description: 'Consider adding a seasonal display near the entrance for promotions.',
        impact: '+3% seasonal revenue',
        icon: 'Sparkles',
        dismissed: false,
      });
    }

    return rules.filter((s) => !dismissedIds.has(s.id));
  }, [items, dismissedIds]);

  const dismissSuggestion = useCallback((id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]));
  }, []);

  return { suggestions, dismissSuggestion };
};
