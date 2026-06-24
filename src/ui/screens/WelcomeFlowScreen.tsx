import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Animated } from 'react-native';
import { useAccessControls, AccessScope } from '../../services/device/useAccessControls';

const ONBOARDING_STAGES = [
  { id: 'calendar', t: 'Calendar Access', icon: '🗓️', desc: 'We use your calendar to suggest when to leave for meetings and provide a daily brief.' },
  { id: 'contacts', t: 'Contacts Access', icon: '👥', desc: 'We suggest quick chats with your frequent contacts to help you stay in touch.' },
  { id: 'health', t: 'Health & Activity', icon: '⌚', desc: 'We track steps and sleep to offer timely wellness nudges (like suggesting a walk).' }
] as const;

export const WelcomeFlowScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [index, setIndex] = useState(0);
  const { requestAccess } = useAccessControls();
  
  const fade = useRef(new Animated.Value(1)).current;
  const throb = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(throb, { toValue: 1.1, duration: 2000, useNativeDriver: true }),
        Animated.timing(throb, { toValue: 1, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, [throb]);

  const pushToNext = (action: () => void) => {
    Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
      action();
      Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    });
  };

  const onConfirm = async () => {
    const scopeId = ONBOARDING_STAGES[index].id;
    if (scopeId === 'calendar' || scopeId === 'contacts') {
      await requestAccess(scopeId as AccessScope);
    }
    advance();
  };

  const advance = () => {
    if (index < ONBOARDING_STAGES.length - 1) {
      pushToNext(() => setIndex(index + 1));
    } else {
      onFinish();
    }
  };

  const activeStage = ONBOARDING_STAGES[index];

  return (
    <SafeAreaView style={stylings.base}>
      <View style={stylings.topGutter}>
        <View style={stylings.indicators}>
          {ONBOARDING_STAGES.map((_, i) => (
            <View key={i} style={[stylings.dotNeutral, i === index && stylings.dotCurrent, i < index && stylings.dotPast]} />
          ))}
        </View>
        <Text style={stylings.indicatorText}>Step {index + 1} of {ONBOARDING_STAGES.length}</Text>
      </View>
      
      <Animated.View style={[stylings.central, { opacity: fade, transform: [{ scale: fade.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }]}>
        <ScrollView contentContainerStyle={stylings.scroller}>
          <Animated.View style={[stylings.iconBox, { transform: [{ scale: throb }] }]}>
            <Text style={{ fontSize: 50 }}>{activeStage.icon}</Text>
          </Animated.View>
          <Text style={stylings.stageTitle}>{activeStage.t}</Text>
          <Text style={stylings.stageBody}>{activeStage.desc}</Text>
          
          <View style={stylings.privacyCard}>
            <Text style={stylings.privacyHeader}>Safe & Private</Text>
            <Text style={stylings.privacyText}>
              Ira Intelligence operates purely on-device. This data never leaves your phone, but granting access allows the contextual engine to personalize your experience.
            </Text>
          </View>
        </ScrollView>
      </Animated.View>

      <View style={stylings.bottomGutter}>
        <TouchableOpacity style={stylings.btnPrimary} onPress={onConfirm}>
          <Text style={stylings.btnPrimaryLabel}>Grant Access</Text>
        </TouchableOpacity>
        <TouchableOpacity style={stylings.btnSecondary} onPress={advance}>
          <Text style={stylings.btnSecondaryLabel}>Not Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const stylings = StyleSheet.create({
  base: { flex: 1, backgroundColor: '#F8FAFC' },
  topGutter: { padding: 24, alignItems: 'center' },
  indicators: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  dotNeutral: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#E2E8F0' },
  dotCurrent: { width: 20, backgroundColor: '#6366F1' },
  dotPast: { backgroundColor: '#6366F1' },
  indicatorText: { color: '#6366F1', fontWeight: '800', fontSize: 12, textTransform: 'uppercase', letterSpacing: 2 },
  central: { flex: 1 },
  scroller: { flexGrow: 1, padding: 32, alignItems: 'center', justifyContent: 'center' },
  iconBox: { width: 140, height: 140, borderRadius: 40, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 40, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.15, shadowRadius: 30, elevation: 10 },
  stageTitle: { fontSize: 34, fontWeight: '900', marginBottom: 16, color: '#0F172A', textAlign: 'center', letterSpacing: -1 },
  stageBody: { fontSize: 18, color: '#475569', textAlign: 'center', lineHeight: 28, marginBottom: 40 },
  privacyCard: { backgroundColor: '#fff', padding: 24, borderRadius: 24, borderWidth: 1, borderColor: '#F1F5F9', width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 3 },
  privacyHeader: { fontWeight: '800', color: '#1E293B', marginBottom: 10, fontSize: 16 },
  privacyText: { color: '#64748B', fontSize: 15, lineHeight: 24 },
  bottomGutter: { padding: 32, paddingTop: 16 },
  btnPrimary: { backgroundColor: '#6366F1', padding: 20, borderRadius: 20, alignItems: 'center', marginBottom: 12, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 8 },
  btnPrimaryLabel: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  btnSecondary: { padding: 18, alignItems: 'center', borderRadius: 20, borderWidth: 1.5, borderColor: '#E2E8F0', backgroundColor: 'transparent' },
  btnSecondaryLabel: { color: '#94A3B8', fontSize: 16, fontWeight: '700' }
});
