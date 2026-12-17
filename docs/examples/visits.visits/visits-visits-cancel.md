```javascript
import { Client, VisitsVisits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsVisits = new VisitsVisits(client);

const result = await visitsVisits.visitsVisitsCancel({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
