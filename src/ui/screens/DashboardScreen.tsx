import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Animated, ActivityIndicator, SafeAreaView, StatusBar } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackConfig } from '../navigation/RootRouter';
import { useIntelligenceStream } from '../../services/device/useIntelligenceStream';
import { useHomeWidget } from '../../services/device/useHomeWidget';
import { IntelligenceCore } from '../../core/intelligence/IntelligenceCore';

type NavProps = NativeStackScreenProps<RootStackConfig, 'Dashboard'>;

export const DashboardScreen = ({ navigation }: NavProps) => {
  const { stream, fetchStream, isSynthesizing } = useIntelligenceStream();
  const { syncWidgetState, pingWidgetRefresh } = useHomeWidget();
  const [appearFx] = useState(new Animated.Value(0));

  useFocusEffect(
    React.useCallback(() => {
      void fetchStream();
    }, [fetchStream])
  );

  useEffect(() => {
    Animated.timing(appearFx, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [appearFx]);

  const onSelectInsight = (item: any) => {
    navigation.navigate('InsightInspector', { dataPayload: item });
  };

  const dispatchToHome = async () => {
    const records = await fetchStream();
    const primary = records[0];
    await syncWidgetState({
      unreadCount: 3,
      latestMessage: primary ? { sender: primary.title, text: primary.message } : { sender: 'Ira', text: 'Open the app for suggestions' },
      suggestion: primary
    });
    await pingWidgetRefresh();
  };

  const periodLabel = IntelligenceCore.identifyTimePeriod() === 'morning' ? 'Rise & Shine' : 'Hey there,';

  return (
    <SafeAreaView style={ui.wrapper}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <View style={ui.topBar}>
        <View>
          <Text style={ui.preTitle}>{periodLabel}</Text>
          <Text style={ui.mainBrand}>Ira Intelligence</Text>
        </View>
        <TouchableOpacity style={ui.configBtn} onPress={() => navigation.navigate('AccessControls')}>
          <Text style={{ fontSize: 20 }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <Animated.View style={[ui.controlsArea, { opacity: appearFx, transform: [{ translateY: appearFx.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
        <View style={ui.statusJumbotron}>
          <Text style={ui.jumboHeadline}>Your Day at a Glance</Text>
          <Text style={ui.jumboBrief}>Ira is processing {stream.length} contextual insights for you.</Text>
          <TouchableOpacity style={ui.pushBtn} onPress={dispatchToHome}>
            <Text style={ui.pushBtnLbl}>Sync Home Widget</Text>
          </TouchableOpacity>
        </View>

        <View style={ui.btnGrid}>
          <TouchableOpacity style={ui.utilBtn} onPress={() => void fetchStream()}>
            <Text style={ui.utilBtnTxt}>Refresh</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[ui.utilBtn, ui.utilOutline]} onPress={() => navigation.navigate('AccessControls')}>
            <Text style={ui.utilOutlineTxt}>Sources</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {isSynthesizing ? (
        <View style={ui.spinnerZone}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={ui.spinnerText}>Refining insights...</Text>
        </View>
      ) : (
        <FlatList
          data={stream}
          keyExtractor={(it) => it.id}
          contentContainerStyle={ui.feedGroup}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={ui.zeroData}>
              <Text style={{ fontSize: 40, marginBottom: 16 }}>🌤</Text>
              <Text style={ui.zeroDataTxt}>Your intelligence field is clear.{"\n"}Enable sources to see the magic.</Text>
            </View>
          }
          renderItem={({ item, index }) => (
            <Animated.View style={{ opacity: appearFx, transform: [{ translateY: appearFx.interpolate({ inputRange: [0, 1], outputRange: [50 + index * 20, 0] }) }] }}>
              <TouchableOpacity activeOpacity={0.8} style={ui.insightBlock} onPress={() => onSelectInsight(item)}>
                <View style={ui.insightMeta}>
                  <View style={ui.typeDot} />
                  <Text style={ui.originIdent}>{item.source}</Text>
                </View>
                <Text style={ui.insightHeading}>{item.title}</Text>
                <Text style={ui.insightDesc} numberOfLines={2}>{item.message}</Text>
                <View style={ui.scoreArea}>
                  <Text style={ui.scoreTag}>Priority Score</Text>
                  <View style={ui.barTrack}>
                    <View style={[ui.barProgress, { width: `${item.relevanceScore}%` }]} />
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const ui = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: '#F8FAFC' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 20, backgroundColor: '#fff' },
  preTitle: { fontSize: 13, color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 },
  mainBrand: { fontSize: 26, fontWeight: '900', color: '#0F172A', letterSpacing: -1 },
  configBtn: { padding: 8, borderRadius: 12, backgroundColor: '#F1F5F9' },
  controlsArea: { padding: 20, gap: 16 },
  statusJumbotron: { backgroundColor: '#1E293B', borderRadius: 24, padding: 24, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 20, elevation: 8 },
  jumboHeadline: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 8 },
  jumboBrief: { fontSize: 14, color: '#94A3B8', marginBottom: 20, lineHeight: 20 },
  pushBtn: { backgroundColor: '#6366F1', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 14, alignSelf: 'flex-start' },
  pushBtnLbl: { color: '#fff', fontWeight: '800', fontSize: 13 },
  btnGrid: { flexDirection: 'row', gap: 12 },
  utilBtn: { flex: 1, backgroundColor: '#fff', paddingVertical: 14, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  utilOutline: { backgroundColor: 'transparent', borderColor: '#6366F1' },
  utilBtnTxt: { color: '#0F172A', fontWeight: '700', fontSize: 14 },
  utilOutlineTxt: { color: '#6366F1', fontWeight: '700', fontSize: 14 },
  spinnerZone: { marginTop: 40, alignItems: 'center' },
  spinnerText: { marginTop: 16, color: '#64748B', fontWeight: '600' },
  feedGroup: { padding: 20, paddingBottom: 60 },
  zeroData: { alignItems: 'center', paddingVertical: 60 },
  zeroDataTxt: { color: '#94A3B8', textAlign: 'center', fontSize: 15, lineHeight: 24, fontWeight: '500' },
  insightBlock: { backgroundColor: '#fff', padding: 20, borderRadius: 24, marginBottom: 16, borderWidth: 1, borderColor: '#F1F5F9', shadowColor: '#0F172A', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 12, elevation: 2 },
  insightMeta: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  typeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#6366F1', marginRight: 8 },
  originIdent: { fontSize: 11, fontWeight: '800', color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.5 },
  insightHeading: { fontSize: 19, fontWeight: '800', color: '#1E293B', marginBottom: 6 },
  insightDesc: { fontSize: 15, color: '#475569', lineHeight: 22, marginBottom: 16 },
  scoreArea: { borderTopWidth: 1, borderTopColor: '#F8FAFC', paddingTop: 16 },
  scoreTag: { fontSize: 10, fontWeight: '800', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 6 },
  barTrack: { height: 4, backgroundColor: '#F1F5F9', borderRadius: 2, overflow: 'hidden' },
  barProgress: { height: '100%', backgroundColor: '#6366F1' }
});
