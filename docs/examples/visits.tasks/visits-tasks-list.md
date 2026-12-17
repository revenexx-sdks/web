```javascript
import { Client, VisitsTasks, VisitsTasksListOrder, VisitsTasksListState, VisitsTasksListSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsTasksListOrder.DueAtAsc, // optional
    assignee: '', // optional
    state: VisitsTasksListState.Open, // optional
    organizationId: '', // optional
    contactId: '', // optional
    linkKind: '', // optional
    linkId: '', // optional
    source: VisitsTasksListSource.Manual, // optional
    reassign: true, // optional
    contactEventId: '', // optional
    dueBefore: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
