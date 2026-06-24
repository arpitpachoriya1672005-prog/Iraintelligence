import { ScheduledEvent, WellnessMetrics, InstalledApplication, FrequentContact, TrackPlayHistory, ApplicationUsageMetric } from '../types/Models';

export type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'night';

export interface AggregatedContext {
  calendarEvents: ScheduledEvent[];
  healthData: WellnessMetrics | null;
  installedApps: InstalledApplication[];
  contacts: FrequentContact[];
  musicHistory: TrackPlayHistory[];
  appUsage: ApplicationUsageMetric[];
  timeOfDay: TimePeriod;
}

export interface ContextResolver {
  readonly identifier: string;
  analyze(context: AggregatedContext): import('../types/Models').InsightItem[];
}
