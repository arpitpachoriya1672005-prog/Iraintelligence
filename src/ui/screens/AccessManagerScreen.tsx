import React from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, SafeAreaView } from 'react-native';
import { useAccessControls, AccessScope } from '../../services/device/useAccessControls';
import { useFocusEffect } from '@react-navigation/native';

const MODULES: Array<{ key: AccessScope; uiTitle: string; uiDesc: string }> = [
  { key: 'calendar', uiTitle: 'Calendar Events', uiDesc: 'Provides meeting reminders and daily briefs' },
  { key: 'contacts', uiTitle: 'Frequent Contacts', uiDesc: 'Suggests quick chats with friends' },
  { key: 'health', uiTitle: 'Health & Fitness', uiDesc: 'Tracks steps and sleep for wellness nudges' },
  { key: 'music', uiTitle: 'Music History', uiDesc: 'Suggests playlists based on time of day' },
  { key: 'usage', uiTitle: 'App Usage', uiDesc: 'Alerts you if screen time is high' },
];

export const AccessManagerScreen = () => {
  const { accessMap, evaluateAccess, requestAccess } = useAccessControls();

  useFocusEffect(
    React.useCallback(() => {
      MODULES.forEach(m => {
        void evaluateAccess(m.key);
      });
    }, [evaluateAccess])
  );

  const handleSwitch = async (key: AccessScope, nextVal: boolean) => {
    if (nextVal) {
      await requestAccess(key);
    } else {
      await evaluateAccess(key);
    }
  };

  return (
    <SafeAreaView style={struct.window}>
      <Text style={struct.pageBlurb}>Manage your intelligence signals. Enabling sources allows Ira to provide more relevant cards.</Text>
      <ScrollView contentContainerStyle={struct.grid}>
        {MODULES.map((item) => {
          const isActive = accessMap[item.key];
          return (
            <View key={item.key} style={struct.cellBox}>
              <View style={struct.cellContent}>
                <Text style={struct.cellHeading}>{item.uiTitle}</Text>
                <Text style={struct.cellSubtitle}>{item.uiDesc}</Text>
                {!isActive && (
                  <View style={struct.degradedTag}>
                    <Text style={struct.degradedTagLabel}>Degraded Mode</Text>
                  </View>
                )}
              </View>
              <Switch
                value={isActive}
                onValueChange={(val) => void handleSwitch(item.key, val)}
                trackColor={{ false: '#CBD5E1', true: '#6366F1' }}
                thumbColor={isActive ? '#FFFFFF' : '#F8FAFC'}
              />
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

const struct = StyleSheet.create({
  window: { flex: 1, backgroundColor: '#F8FAFC' },
  pageBlurb: { fontSize: 16, color: '#64748B', paddingHorizontal: 28, paddingVertical: 24, lineHeight: 24, fontWeight: '500' },
  grid: { paddingHorizontal: 20, gap: 16, paddingBottom: 40 },
  cellBox: { flexDirection: 'row', padding: 24, backgroundColor: '#fff', borderRadius: 24, alignItems: 'center', borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#0F172A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 10, elevation: 2 },
  cellContent: { flex: 1, paddingRight: 20 },
  cellHeading: { fontSize: 18, fontWeight: '800', color: '#1E293B', marginBottom: 6 },
  cellSubtitle: { fontSize: 14, color: '#64748B', lineHeight: 22 },
  degradedTag: { marginTop: 12, backgroundColor: '#FEF2F2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#FEE2E2' },
  degradedTagLabel: { fontSize: 10, color: '#EF4444', fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1 },
});
