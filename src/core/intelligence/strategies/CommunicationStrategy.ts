import { ContextResolver, AggregatedContext } from '../Context';
import { InsightItem } from '../../types/Models';

export class CommunicationStrategy implements ContextResolver {
  readonly identifier = 'resolver_communication';

  analyze(context: AggregatedContext): InsightItem[] {
    const results: InsightItem[] = [];
    const now = Date.now();
    
    for (const contact of context.contacts) {
      const daysElapsed = (now - contact.lastContacted) / 86400000;
      if (contact.interactionFrequency > 10 && daysElapsed > 3) {
        results.push({
          id: `comm_${contact.id}`,
          type: 'conversation',
          title: `Catch up with ${contact.name}`,
          message: `You usually talk to ${contact.name} often. Send a quick hi?`,
          relevanceScore: Math.min(contact.interactionFrequency * 2, 80),
          source: 'contacts',
          action: { type: 'deeplink', url: `iraintelligence://chat?contactId=${contact.id}`, label: 'Message' },
          timestamp: now
        });
      }
    }
    return results;
  }
}
