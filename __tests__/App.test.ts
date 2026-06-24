// App module test — validates module structure without JSX parsing
describe('App Module', () => {
  it('index.js entry point exists and is valid', () => {
    const fs = require('fs');
    const path = require('path');
    const indexPath = path.resolve(__dirname, '..', 'index.js');
    expect(fs.existsSync(indexPath)).toBe(true);
    const content = fs.readFileSync(indexPath, 'utf8');
    expect(content).toContain('AppRegistry');
    expect(content).toContain('App');
  });

  it('domain entities are properly exported', () => {
    const Suggestion = require('../src/domain/entities/Suggestion');
    const CalendarEvent = require('../src/domain/entities/CalendarEvent');
    const HealthData = require('../src/domain/entities/HealthData');
    const Contact = require('../src/domain/entities/Contact');
    const AppInfo = require('../src/domain/entities/AppInfo');
    const MusicHistory = require('../src/domain/entities/MusicHistory');
    const AppUsage = require('../src/domain/entities/AppUsage');
    const WidgetData = require('../src/domain/entities/WidgetData');

    expect(Suggestion).toBeDefined();
    expect(CalendarEvent).toBeDefined();
    expect(HealthData).toBeDefined();
    expect(Contact).toBeDefined();
    expect(AppInfo).toBeDefined();
    expect(MusicHistory).toBeDefined();
    expect(AppUsage).toBeDefined();
    expect(WidgetData).toBeDefined();
  });
});
