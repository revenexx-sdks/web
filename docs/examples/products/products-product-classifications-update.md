```javascript
import { Client, Products, ProductClassificationsSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsUpdate({
    id: '',
    classCode: 'EC000062', // optional
    position: 1, // optional
    productId: '', // optional
    release: '10.0', // optional
    source: ProductClassificationsSource.Import, // optional
    system: 'ETIM', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
