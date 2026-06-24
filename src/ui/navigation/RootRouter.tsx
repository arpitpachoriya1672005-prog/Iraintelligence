import React, { useEffect, useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

import { InsightItem } from '../../core/types/Models';
import { DashboardScreen } from '../screens/DashboardScreen';
import { AccessManagerScreen } from '../screens/AccessManagerScreen';
import { InsightInspectorScreen } from '../screens/InsightInspectorScreen';
import { WelcomeFlowScreen } from '../screens/WelcomeFlowScreen';

export type RootStackConfig = {
  Dashboard: undefined;
  AccessControls: undefined;
  InsightInspector: { dataPayload: InsightItem };
};

const SystemStack = createNativeStackNavigator<RootStackConfig>();

const COMPLETED_ONBOARDING_FLAG = 'sys_onboard_v2_done';

export const RootRouter = () => {
  const [hasStarted, setHasStarted] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(COMPLETED_ONBOARDING_FLAG)
      .then((val) => setHasStarted(val === 'TRUE'))
      .catch(() => setHasStarted(false));
  }, []);

  const completeSetup = useCallback(async () => {
    await AsyncStorage.setItem(COMPLETED_ONBOARDING_FLAG, 'TRUE');
    setHasStarted(true);
  }, []);

  if (hasStarted === null) {
    return (
      <View style={layout.loaderBg}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  if (!hasStarted) {
    return <WelcomeFlowScreen onFinish={completeSetup} />;
  }

  return (
    <NavigationContainer>
      <SystemStack.Navigator>
        <SystemStack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Ira' }} />
        <SystemStack.Screen name="AccessControls" component={AccessManagerScreen} options={{ title: 'Permissions' }} />
        <SystemStack.Screen name="InsightInspector" component={InsightInspectorScreen} options={{ title: 'Insight' }} />
      </SystemStack.Navigator>
    </NavigationContainer>
  );
};

const layout = StyleSheet.create({
  loaderBg: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' }
});
