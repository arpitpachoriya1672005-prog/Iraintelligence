import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackConfig } from '../navigation/RootRouter';

type NavProps = NativeStackScreenProps<RootStackConfig, 'InsightInspector'>;

export const InsightInspectorScreen = ({ route, navigation }: NavProps) => {
  const { dataPayload } = route.params;

  return (
    <SafeAreaView style={draw.backdrop}>
      <View style={draw.infoContainer}>
        <Text style={draw.originSticker}>{dataPayload.source.toUpperCase()}</Text>
        <Text style={draw.heavyTitle}>{dataPayload.title}</Text>
        <Text style={draw.contentBlock}>{dataPayload.message}</Text>
        
        {dataPayload.action && (
          <TouchableOpacity 
            style={draw.ctaBtn}
            onPress={() => {
              Alert.alert('Action', `Executing action: ${dataPayload.action?.url}`);
            }}
          >
            <Text style={draw.ctaLabel}>{dataPayload.action.label}</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity style={draw.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={draw.closeLabel}>Dismiss</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const draw = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: '#F8FAFC' },
  infoContainer: { margin: 20, backgroundColor: '#fff', borderRadius: 32, padding: 32, shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.1, shadowRadius: 32, elevation: 12, borderWidth: 1, borderColor: '#F1F5F9' },
  originSticker: { fontSize: 12, fontWeight: '800', color: '#6366F1', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1.5 },
  heavyTitle: { fontSize: 30, fontWeight: '900', color: '#0F172A', marginBottom: 16, lineHeight: 36, letterSpacing: -0.5 },
  contentBlock: { fontSize: 18, lineHeight: 28, color: '#334155', marginBottom: 40 },
  ctaBtn: { backgroundColor: '#6366F1', paddingVertical: 20, borderRadius: 20, alignItems: 'center', marginBottom: 16, shadowColor: '#6366F1', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 8 },
  ctaLabel: { color: '#fff', fontSize: 17, fontWeight: '800' },
  closeBtn: { paddingVertical: 16, alignItems: 'center', borderRadius: 18, borderWidth: 1.5, borderColor: '#F1F5F9' },
  closeLabel: { color: '#94A3B8', fontSize: 16, fontWeight: '700' }
});
