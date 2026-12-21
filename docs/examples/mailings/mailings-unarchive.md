```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsUnarchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
