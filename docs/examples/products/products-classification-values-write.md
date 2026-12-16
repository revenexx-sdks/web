```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationValuesWrite({
    id: '',
    system: 'ETIM',
    classCode: 'EC000062', // optional
    feature: 'EF000007', // optional
    value: '35 mm', // optional
    valueCode: 'EV000080', // optional
    values: {
        "EF000007": "rot",
        "EF000008": "35 mm"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
