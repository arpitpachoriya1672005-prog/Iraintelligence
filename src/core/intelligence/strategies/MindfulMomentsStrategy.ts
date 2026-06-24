import { ContextResolver, AggregatedContext } from '../Context';
import { InsightItem } from '../../types/Models';

export class MindfulMomentsStrategy implements ContextResolver {
  readonly identifier = 'resolver_mindful_moments';

  analyze(context: AggregatedContext): InsightItem[] {
    const results: InsightItem[] = [];
    const currentMs = Date.now();
    const next60Mins = currentMs + 3600000;

    const nearEvents = context.calendarEvents.filter(e => e.startDate > currentMs && e.startDate < next60Mins);
    const dailySteps = context.healthData?.stepsToday;

    if (nearEvents.length >= 1 && (dailySteps === undefined || dailySteps > 2000)) {
      results.push({
        id: 'mindful_focus',
        type: 'presence',
        title: 'Ira feels present',
        message: nearEvents.length > 1
            ? 'You have several things lined up. Take one mindful minute before the next block.'
            : 'Something is coming up soon. You are on top of it — a short pause might help you show up fully.',
        relevanceScore: 72,
        source: 'calendar',
        action: { type: 'deeplink', url: 'iraintelligence://home', label: 'Open Ira' },
        timestamp: currentMs,
      });
    }

    return results;
  }
}
