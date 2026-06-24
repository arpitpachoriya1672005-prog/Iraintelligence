import { InsightItem } from '../types/Models';
import { AggregatedContext, ContextResolver, TimePeriod } from './Context';
import { CommunicationStrategy } from './strategies/CommunicationStrategy';
import { UpcomingEventsStrategy } from './strategies/UpcomingEventsStrategy';
import { HealthWellnessStrategy } from './strategies/HealthWellnessStrategy';
import { RoutinePromptStrategy } from './strategies/RoutinePromptStrategy';
import { MindfulMomentsStrategy } from './strategies/MindfulMomentsStrategy';

export class IntelligenceCore {
  private resolvers: ContextResolver[];

  constructor() {
    this.resolvers = [
      new CommunicationStrategy(),
      new UpcomingEventsStrategy(),
      new HealthWellnessStrategy(),
      new RoutinePromptStrategy(),
      new MindfulMomentsStrategy(),
    ];
  }

  public registerCustomResolvers(extraResolvers: ContextResolver[]) {
    this.resolvers = [...this.resolvers, ...extraResolvers];
  }

  public processContext(context: AggregatedContext): InsightItem[] {
    let gatheredInsights: InsightItem[] = [];

    for (const resolver of this.resolvers) {
      try {
        const partials = resolver.analyze(context);
        gatheredInsights = gatheredInsights.concat(partials);
      } catch (err) {
        console.warn(`Resolver [${resolver.identifier}] failed:`, err);
      }
    }

    gatheredInsights = gatheredInsights.map(insight => {
      let finalScore = insight.relevanceScore;
      if (insight.type === 'reminder') {
        finalScore += 10;
      }
      if (insight.type === 'wellness') {
        finalScore -= 5;
      }
      insight.relevanceScore = Math.max(0, Math.min(finalScore, 100));
      return insight;
    });

    gatheredInsights.sort((a, b) => b.relevanceScore - a.relevanceScore);
    return gatheredInsights.slice(0, 5);
  }

  public static identifyTimePeriod(): TimePeriod {
    const hr = new Date().getHours();
    if (hr >= 5 && hr < 12) return 'morning';
    if (hr >= 12 && hr < 17) return 'afternoon';
    if (hr >= 17 && hr < 22) return 'evening';
    return 'night';
  }
}
