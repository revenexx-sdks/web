```javascript
import { Client, VisitsReports, VisitsReportsListOrder, VisitsReportsListState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsReportsListOrder.CreatedAtAsc, // optional
    visitId: '', // optional
    state: VisitsReportsListState.Draft, // optional
    owner: '', // optional
    organizationId: '', // optional
    templateCode: '', // optional
    overdue: true // optional
});

console.log(result);
```
