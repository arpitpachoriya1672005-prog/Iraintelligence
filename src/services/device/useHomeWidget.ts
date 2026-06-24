import { useCallback } from 'react';
import { NativeModules, Platform } from 'react-native';
import { PlatformWidgetState } from '../../core/types/Models';

export const useHomeWidget = () => {
  const syncWidgetState = useCallback(async (partial: Partial<PlatformWidgetState>) => {
    try {
      if (Platform.OS === 'android' && NativeModules.WidgetDataModule?.setSnapshot) {
        await NativeModules.WidgetDataModule.setSnapshot(JSON.stringify({ lastUpdated: Date.now(), ...partial }));
      }
    } catch {}
  }, []);

  const pingWidgetRefresh = useCallback(async () => {
    try {
      if (Platform.OS === 'android' && NativeModules.WidgetDataModule?.requestRefresh) {
        await NativeModules.WidgetDataModule.requestRefresh();
      }
    } catch {}
  }, []);

  return { syncWidgetState, pingWidgetRefresh };
};
