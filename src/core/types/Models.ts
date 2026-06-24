export type ActivityCategory = 'social' | 'productivity' | 'game' | 'health' | 'other';

export interface InstalledApplication {
  packageName: string;
  appName: string;
  category?: ActivityCategory;
  isInstalled: boolean;
}

export interface ApplicationUsageMetric {
  packageName: string;
  totalTimeInForeground: number;
  lastTimeUsed: number;
}

export interface ScheduledEvent {
  id: string;
  title: string;
  description?: string;
  startDate: number;
  endDate: number;
  location?: string;
  isAllDay: boolean;
  attendees: string[];
}

export interface FrequentContact {
  id: string;
  name: string;
  phoneNumber?: string;
  email?: string;
  interactionFrequency: number;
  lastContacted: number;
}

export interface WellnessMetrics {
  stepsToday: number;
  sleepMinutesLastNight: number;
  lastUpdated: number;
}

export interface TrackPlayHistory {
  trackId: string;
  title: string;
  artist: string;
  playedAt: number;
  playCount: number;
}

export type ActionIntent = 'deeplink' | 'intent';

export interface ActionLink {
  type: ActionIntent;
  url: string;
  label: string;
}

export type InsightCategory = 'conversation' | 'reminder' | 'wellness' | 'timely' | 'presence';

export interface InsightItem {
  id: string;
  type: InsightCategory;
  title: string;
  message: string;
  relevanceScore: number;
  source: string;
  action?: ActionLink;
  timestamp: number;
}

export interface PlatformWidgetState {
  unreadCount?: number;
  latestMessage?: {
    sender: string;
    text: string;
  };
  nextEventTitle?: string;
  suggestion?: InsightItem;
  lastUpdated: number;
}
