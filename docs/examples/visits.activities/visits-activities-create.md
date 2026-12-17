```javascript
import { Client, VisitsActivities, VisitsActivitiesListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsActivities = new VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesCreate({
    kind: VisitsActivitiesListKind.Note,
    organizationId: '',
    text: '',
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    followUp: {}, // optional
    occurredAt: '2026-01-01T12:00:00Z', // optional
    owner: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
