```javascript
import { Client, VisitsTasks, VisitsTasksCreateLinkKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksUpdate({
    id: '',
    assignee: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    linkId: '', // optional
    linkKind: VisitsTasksCreateLinkKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    remindAt: '2026-01-01T12:00:00Z', // optional
    title: '', // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
