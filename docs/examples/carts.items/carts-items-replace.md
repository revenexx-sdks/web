```javascript
import { Client, CartsItems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const cartsItems = new CartsItems(client);

const result = await cartsItems.cartsItemsReplace({
    cartId: '',
    items: [],
    sessionKey: 'a1b2c3d4e5f6', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
