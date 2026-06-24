import { ContextResolver, AggregatedContext } from '../Context';
import { InsightItem } from '../../types/Models';

export class HealthWellnessStrategy implements ContextResolver {
  readonly identifier = 'resolver_health_wellness';

  analyze(context: AggregatedContext): InsightItem[] {
    const results: InsightItem[] = [];
    const now = Date.now();

    if (!context.healthData) return results;
    const { sleepMinutesLastNight, stepsToday } = context.healthData;

    if (sleepMinutesLastNight > 0 && sleepMinutesLastNight < 360) {
      results.push({
        id: 'metric_sleep',
        type: 'wellness',
        title: 'Not much sleep last night?',
        message: 'You logged less than 6 hours of sleep. Try to take it easy today.',
        relevanceScore: 75,
        source: 'health',
        action: { type: 'intent', url: 'iraintelligence://relax', label: 'Relaxation exercises' },
        timestamp: now
      });
    }

    let socialUsage = 0;
    for (const app of context.appUsage) {
      const target = app.packageName.toLowerCase();
      if (target.includes('instagram') || target.includes('facebook') || target.includes('twitter')) {
        socialUsage += app.totalTimeInForeground;
      }
    }

    if (socialUsage > 7200000) {
      results.push({
        id: 'metric_screentime',
        type: 'wellness',
        title: 'Screen time alert',
        message: "You've been on social media for over 2 hours today. Need a break?",
        relevanceScore: 65,
        source: 'usage',
        timestamp: now
      });
    }

    if (context.timeOfDay === 'evening' && stepsToday < 2000) {
      results.push({
        id: 'metric_steps',
        type: 'wellness',
        title: 'Time for a walk?',
        message: 'You only have 2,000 steps today. A 10-minute walk could refresh you.',
        relevanceScore: 70,
        source: 'health',
        timestamp: now
      });
    }

    return results;
  }
}
