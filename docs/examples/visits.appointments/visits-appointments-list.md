```javascript
import { Client, VisitsAppointments, VisitsAppointmentsListOrder, VisitsAppointmentsListState, VisitsAppointmentsListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsAppointments = new VisitsAppointments(client);

const result = await visitsAppointments.visitsAppointmentsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsAppointmentsListOrder.StartsAtAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: VisitsAppointmentsListState.Planned, // optional
    kind: VisitsAppointmentsListKind.Visit, // optional
    reassign: true, // optional
    visitId: '', // optional
    calendarState: '', // optional
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
