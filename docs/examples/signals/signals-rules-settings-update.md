```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesSettingsUpdate({
    id: '',
    days: 1, // optional
    enabled: true, // optional
    factor: 9.99, // optional
    minOrders: 1, // optional
    minValue: 9.99, // optional
    percent: 9.99, // optional
    priority: 1, // optional
    rule: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
