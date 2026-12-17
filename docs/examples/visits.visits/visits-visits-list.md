```javascript
import { Client, VisitsVisits, VisitsVisitsListOrder, VisitsVisitsListState, ReportState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsVisits = new VisitsVisits(client);

const result = await visitsVisits.visitsVisitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsVisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: VisitsVisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: ReportState.None, // optional
    visitDate: '2026-01-01' // optional
});

console.log(result);
```
