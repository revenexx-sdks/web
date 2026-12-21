```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysEnrol({
    id: '',
    contactId: '', // optional
    data: {}, // optional
    email: '', // optional
    key: '', // optional
    market: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
