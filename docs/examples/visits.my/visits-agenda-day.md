```javascript
import { Client, VisitsMy } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsMy = new VisitsMy(client);

const result = await visitsMy.visitsAgendaDay({
    date: '2026-01-01' // optional
});

console.log(result);
```
