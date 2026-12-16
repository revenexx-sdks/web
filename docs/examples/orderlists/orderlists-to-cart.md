```javascript
import { Client, Orderlists, OrderListCartMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orderlists = new Orderlists(client);

const result = await orderlists.orderlistsToCart({
    id: '',
    cartId: '', // optional
    currency: '', // optional
    market: 'de', // optional
    mode: OrderListCartMode.Append, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
