import { useState, useCallback } from 'react';
import { check, request, PERMISSIONS, RESULTS, Permission } from 'react-native-permissions';
import { Platform, NativeModules } from 'react-native';

export type AccessScope = 'calendar' | 'contacts' | 'health' | 'music' | 'usage';

export const useAccessControls = () => {
  const [accessMap, setAccessMap] = useState<Record<AccessScope, boolean>>({
    calendar: false, contacts: false, health: false, music: false, usage: false,
  });

  const getSystemNode = (scope: AccessScope): Permission | null => {
    if (scope === 'calendar') return Platform.OS === 'ios' ? PERMISSIONS.IOS.CALENDARS : PERMISSIONS.ANDROID.READ_CALENDAR;
    if (scope === 'contacts') return Platform.OS === 'ios' ? PERMISSIONS.IOS.CONTACTS : PERMISSIONS.ANDROID.READ_CONTACTS;
    if (scope === 'music') {
      if (Platform.OS === 'ios') return PERMISSIONS.IOS.MEDIA_LIBRARY;
      return Number(Platform.Version) >= 33 ? PERMISSIONS.ANDROID.READ_MEDIA_AUDIO : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
    }
    return null;
  };

  const evaluateAccess = useCallback(async (scope: AccessScope) => {
    const node = getSystemNode(scope);
    let ok = false;
    if (node) {
      ok = (await check(node)) === RESULTS.GRANTED;
    } else if (scope === 'usage' && Platform.OS === 'android') {
      ok = await NativeModules.AppUsageModule?.checkPermission?.();
    } else if (scope === 'health') {
      ok = await NativeModules.HealthModule?.checkPermission?.();
    }
    setAccessMap(prev => ({ ...prev, [scope]: !!ok }));
    return !!ok;
  }, []);

  const requestAccess = useCallback(async (scope: AccessScope) => {
    const node = getSystemNode(scope);
    let ok = false;
    if (node) {
      ok = (await request(node)) === RESULTS.GRANTED;
    } else if (scope === 'usage' && Platform.OS === 'android') {
      ok = await NativeModules.AppUsageModule?.requestPermission?.();
    } else if (scope === 'health') {
      ok = await NativeModules.HealthModule?.requestPermission?.();
    }
    setAccessMap(prev => ({ ...prev, [scope]: !!ok }));
    return !!ok;
  }, []);

  return { accessMap, evaluateAccess, requestAccess };
};
