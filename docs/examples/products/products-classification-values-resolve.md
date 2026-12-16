```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationValuesResolve({
    items: [],
    correlationId: 'job-7f3c:4', // optional
    createAttributes: true, // optional
    createOwnFeatures: true, // optional
    language: 'deu', // optional
    languages: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
