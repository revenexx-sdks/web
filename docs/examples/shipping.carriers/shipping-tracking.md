```javascript
import { Client, ShippingCarriers } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingCarriers = new ShippingCarriers(client);

const result = await shippingCarriers.shippingTracking({
    carrier: 'acme-parcel',
    country: 'DE', // optional
    postalCode: '12345', // optional
    trackingCode: 'ACME000000001DE', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
