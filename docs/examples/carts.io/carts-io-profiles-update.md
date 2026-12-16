```javascript
import { Client, CartsIo, CartIoApplyMode, CartIoDirection, CartIoEntity, CartIoFormat } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const cartsIo = new CartsIo(client);

const result = await cartsIo.cartsIoProfilesUpdate({
    id: '',
    active: true, // optional
    applyMode: CartIoApplyMode.Insert, // optional
    direction: CartIoDirection.Import, // optional
    entity: CartIoEntity.Carts, // optional
    format: CartIoFormat.Json, // optional
    isTemplate: true, // optional
    mapping: {}, // optional
    name: 'cart-export-csv', // optional
    options: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
