```javascript
import { Client, Visits, VisitsListOrder, VisitsListState, VisitsListReportState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: VisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: VisitsListReportState.None, // optional
    visitDate: '2026-01-01' // optional
});

console.log(result);
```
