```javascript
import { Client, PaymentsLedger } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsLedger = new PaymentsLedger(client);

const result = await paymentsLedger.paymentsConfirm({
    id: '',
    returnParams: {
        "checksum": "\u2026",
        "rx_payment": "\u2026",
        "status": "SUCCESS",
        "tid": "14500000000000001",
        "txn_secret": "\u2026"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
