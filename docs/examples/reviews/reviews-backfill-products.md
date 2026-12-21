```javascript
import { Client, Reviews } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviews = new Reviews(client);

const result = await reviews.reviewsBackfillProducts({
    after: '', // optional
    limit: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
