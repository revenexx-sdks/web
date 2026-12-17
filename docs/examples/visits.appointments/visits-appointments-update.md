```javascript
import { Client, VisitsAppointments, VisitsAppointmentsListKind, VisitsAppointmentsUpdateState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsAppointments = new VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsUpdate({
    id: '',
    city: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    kind: VisitsAppointmentsListKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    state: VisitsAppointmentsUpdateState.Planned, // optional
    street: '', // optional
    title: '', // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
