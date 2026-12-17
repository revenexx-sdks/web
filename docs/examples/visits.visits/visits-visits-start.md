```javascript
import { Client, VisitsVisits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsVisits = new VisitsVisits(client);

const result = await visitsVisits.visitsVisitsStart({
    contacts: [],
    purpose: '',
    appointmentId: '', // optional
    clientId: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    startedAt: '2026-01-01T12:00:00Z', // optional
    visitDate: '2026-01-01', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
