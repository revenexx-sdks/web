```javascript
import { Client, VisitsReports } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsSave({
    id: '',
    answers: {}, // optional
    clientId: '', // optional
    photos: [], // optional
    summary: '', // optional
    templateId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
