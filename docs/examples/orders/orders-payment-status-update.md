```javascript
import { Client, Orders, OrderPaymentStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orders = new Orders(client);

const result = await orders.ordersPaymentStatusUpdate({
    id: '',
    status: OrderPaymentStatus.Open,
    paymentId: 'pay_000000000001', // optional
    transactionReference: 'pay_000000000001', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
