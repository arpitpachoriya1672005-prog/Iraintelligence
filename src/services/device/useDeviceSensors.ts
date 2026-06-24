import { useState, useCallback } from 'react';
import { NativeModules, Platform } from 'react-native';

const normalizeEventTimes = (evt: any): any => {
  if (!evt || typeof evt !== 'object') return evt;
  const start = evt.startDate < 1e12 ? evt.startDate * 1000 : evt.startDate;
  let end = evt.endDate;
  if (typeof end === 'number') {
    end = end < 1e12 ? end * 1000 : end;
  }
  return { ...evt, startDate: start, endDate: end };
};

const bridge = NativeModules as any;

export const useDeviceSensors = () => {
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const fetchCalendarGraph = useCallback(async () => {
    const rangeMs = 604800000;
    const now = Date.now();
    try {
      if (!bridge.CalendarModule?.getEvents) return [];
      const s = Platform.OS === 'android' ? now - rangeMs : (now - rangeMs) / 1000;
      const e = Platform.OS === 'android' ? now + rangeMs : (now + rangeMs) / 1000;
      const items = await bridge.CalendarModule.getEvents(s, e);
      return Array.isArray(items) ? items.map(normalizeEventTimes) : [];
    } catch { return []; }
  }, []);

  const fetchContactGraph = useCallback(async () => {
    try { return bridge.ContactsModule?.getFrequentContacts ? await bridge.ContactsModule.getFrequentContacts() : []; } 
    catch { return []; }
  }, []);

  const fetchVitals = useCallback(async () => {
    try { return bridge.HealthModule?.getHealthData ? await bridge.HealthModule.getHealthData() : null; } 
    catch { return null; }
  }, []);

  const fetchAudioHistory = useCallback(async () => {
    try { return bridge.MusicModule?.getMusicHistory ? await bridge.MusicModule.getMusicHistory() : []; } 
    catch { return []; }
  }, []);

  const fetchScreenTime = useCallback(async () => {
    try { return bridge.AppUsageModule?.getAppUsageStats ? await bridge.AppUsageModule.getAppUsageStats() : []; } 
    catch { return []; }
  }, []);

  const fetchAppRegistry = useCallback(async () => {
    try { return bridge.InstalledAppsModule?.getInstalledApps ? await bridge.InstalledAppsModule.getInstalledApps() : []; } 
    catch { return []; }
  }, []);

  const synthesizeContext = useCallback(async () => {
    setIsSynthesizing(true);
    try {
      const [calendarEvents, contacts, healthData, musicHistory, appUsage, installedApps] = await Promise.all([
        fetchCalendarGraph(), fetchContactGraph(), fetchVitals(), fetchAudioHistory(), fetchScreenTime(), fetchAppRegistry()
      ]);
      return { calendarEvents, contacts, healthData, musicHistory, appUsage, installedApps };
    } catch {
      return null;
    } finally {
      setIsSynthesizing(false);
    }
  }, [fetchCalendarGraph, fetchContactGraph, fetchVitals, fetchAudioHistory, fetchScreenTime, fetchAppRegistry]);

  return { isSynthesizing, synthesizeContext };
};
