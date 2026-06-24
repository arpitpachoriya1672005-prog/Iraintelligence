import { ContextResolver, AggregatedContext } from '../Context';
import { InsightItem } from '../../types/Models';

export class UpcomingEventsStrategy implements ContextResolver {
  readonly identifier = 'resolver_upcoming_events';

  analyze(context: AggregatedContext): InsightItem[] {
    const results: InsightItem[] = [];
    const now = Date.now();

    for (const evt of context.calendarEvents) {
      const diffMs = evt.startDate - now;
      const hoursUntil = diffMs / 3600000;
      
      if (hoursUntil > 0 && hoursUntil <= 2) {
        const minutes = Math.round(hoursUntil * 60);
        let score = 90 - (minutes * 0.2);
        
        results.push({
          id: `evt_${evt.id}`,
          type: 'reminder',
          title: `Upcoming: ${evt.title}`,
          message: evt.location ? `In ${minutes} mins at ${evt.location}.` : `Starts in ${minutes} mins.`,
          relevanceScore: score,
          source: 'calendar',
          action: { type: 'deeplink', url: `iraintelligence://calendar?eventId=${evt.id}`, label: 'View Details' },
          timestamp: now
        });
      }
    }
    return results;
  }
}
