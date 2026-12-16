```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsUpdate({
    id: '',
    feature: 'EF000007', // optional
    locale: 'de', // optional
    system: 'ETIM', // optional
    text: 'Anthrazit', // optional
    valueCode: 'EV000154', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
