import { SuggestionEngine } from '../../../src/domain/engine/SuggestionEngine';
import { CrossAppContext } from '../../../src/domain/engine/rules/SuggestionRule';

describe('SuggestionEngine', () => {
  let engine: SuggestionEngine;

  beforeEach(() => {
    engine = new SuggestionEngine();
  });

  it('should generate morning brief if time is morning', () => {
    const context: CrossAppContext = {
      calendarEvents: [
        { id: '1', title: 'Standup', startDate: Date.now() + 3600000, endDate: Date.now() + 7200000, isAllDay: false, attendees: [] }
      ],
      healthData: { stepsToday: 0, sleepMinutesLastNight: 400, lastUpdated: Date.now() },
      contacts: [],
      installedApps: [],
      appUsage: [],
      musicHistory: [],
      timeOfDay: 'morning'
    };

    const suggestions = engine.generateSuggestions(context);
    
    // Check if morning brief rule triggered
    const morningBrief = suggestions.find(s => s.id === 'timely_morning');
    expect(morningBrief).toBeDefined();
    expect(morningBrief?.title).toBe('Good Morning');
  });

  it('should suggest a walk in the evening if steps are low', () => {
    const context: CrossAppContext = {
      calendarEvents: [],
      healthData: { stepsToday: 1500, sleepMinutesLastNight: 450, lastUpdated: Date.now() },
      contacts: [],
      installedApps: [],
      appUsage: [],
      musicHistory: [],
      timeOfDay: 'evening'
    };

    const suggestions = engine.generateSuggestions(context);
    const stepNudge = suggestions.find(s => s.id === 'wellness_steps');
    
    expect(stepNudge).toBeDefined();
    expect(stepNudge?.type).toBe('wellness');
    // We dampen wellness rules in the engine by -5, so 70 - 5 = 65
    expect(stepNudge?.relevanceScore).toBe(65); 
  });

  it('should prioritize reminders over other suggestions due to scoring multipliers', () => {
    const now = Date.now();
    const context: CrossAppContext = {
      calendarEvents: [
        { id: '1', title: 'Meeting', startDate: now + 600000, endDate: now + 3600000, isAllDay: false, attendees: [] } // 10 mins away
      ], // Reminder Base Score: 90 - (10 * 0.2) = 88. After boost: 98
      healthData: { stepsToday: 1500, sleepMinutesLastNight: 450, lastUpdated: now },
      contacts: [],
      installedApps: [],
      appUsage: [],
      musicHistory: [],
      timeOfDay: 'evening'
    }; // Evening low steps Base Score: 70. After dampener: 65

    const suggestions = engine.generateSuggestions(context);
    expect(suggestions.length).toBeGreaterThanOrEqual(1);
    expect(suggestions[0].type).toBe('reminder');
    expect(suggestions[0].relevanceScore).toBe(98);
  });

  it('should emit presence moment when an event is soon and activity signal exists', () => {
    const nowMs = Date.now();
    const context: CrossAppContext = {
      calendarEvents: [
        {
          id: '1',
          title: 'Sync',
          startDate: nowMs + 600 * 1000,
          endDate: nowMs + 3600 * 1000,
          isAllDay: false,
          attendees: [],
        },
      ],
      healthData: { stepsToday: 4000, sleepMinutesLastNight: 420, lastUpdated: Date.now() },
      contacts: [],
      installedApps: [],
      appUsage: [],
      musicHistory: [],
      timeOfDay: 'afternoon',
    };

    const suggestions = engine.generateSuggestions(context);
    const presence = suggestions.find((s) => s.type === 'presence');
    expect(presence).toBeDefined();
    expect(presence?.source).toBe('calendar');
  });
});
