import { ContextResolver, AggregatedContext } from '../Context';
import { InsightItem } from '../../types/Models';

export class RoutinePromptStrategy implements ContextResolver {
  readonly identifier = 'resolver_routine_prompt';

  analyze(context: AggregatedContext): InsightItem[] {
    const results: InsightItem[] = [];
    const now = Date.now();

    if (context.timeOfDay === 'evening' && context.musicHistory.length > 0) {
      const selectedTrack = context.musicHistory[0];
      results.push({
        id: 'routine_music',
        type: 'timely',
        title: 'Evening vibes',
        message: `Listen to ${selectedTrack.title} by ${selectedTrack.artist} to wind down?`,
        relevanceScore: 60,
        source: 'music',
        action: { type: 'deeplink', url: `iraintelligence://music?trackId=${selectedTrack.trackId}`, label: 'Play' },
        timestamp: now
      });
    }

    if (context.timeOfDay === 'morning') {
      results.push({
        id: 'routine_morning',
        type: 'timely',
        title: 'Good Morning',
        message: `You have ${context.calendarEvents.length} events scheduled today.`,
        relevanceScore: 50,
        source: 'calendar',
        timestamp: now
      });
    } else {
      results.push({
        id: 'routine_welcome',
        type: 'timely',
        title: 'Ira Intelligence is ready',
        message: 'You have enabled your intelligence sources. Ira is now monitoring for timely moments.',
        relevanceScore: 40,
        source: 'app',
        timestamp: now
      });
    }

    return results;
  }
}
