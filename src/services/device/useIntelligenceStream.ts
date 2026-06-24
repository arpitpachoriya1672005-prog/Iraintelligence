import { useState, useCallback } from 'react';
import { IntelligenceCore } from '../../core/intelligence/IntelligenceCore';
import { InsightItem } from '../../core/types/Models';
import { useDeviceSensors } from './useDeviceSensors';
import { AggregatedContext } from '../../core/intelligence/Context';

const fallbackStream = (): InsightItem[] => [{
  id: 'onboarding_prompt',
  type: 'timely',
  title: 'Enable your data sources',
  message: 'Open Permissions (top right) or “Open permission sources” below, then turn on Calendar and Contacts. Ira only reads data on this device.',
  relevanceScore: 25,
  source: 'app',
  timestamp: Date.now(),
}];

export const useIntelligenceStream = () => {
  const [stream, setStream] = useState<InsightItem[]>([]);
  const [brain] = useState(new IntelligenceCore());
  const { synthesizeContext, isSynthesizing } = useDeviceSensors();

  const fetchStream = useCallback(async () => {
    const rawContext = await synthesizeContext();
    if (!rawContext) {
      const fb = fallbackStream();
      setStream(fb);
      return fb;
    }

    const hydrated: AggregatedContext = {
      ...rawContext,
      installedApps: rawContext.installedApps ?? [],
      timeOfDay: IntelligenceCore.identifyTimePeriod(),
    };

    const results = brain.processContext(hydrated);
    const finalStream = results.length > 0 ? results : fallbackStream();
    setStream(finalStream);
    return finalStream;
  }, [synthesizeContext, brain]);

  return { stream, fetchStream, isSynthesizing };
};
