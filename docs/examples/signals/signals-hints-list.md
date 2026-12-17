```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsHintsList({
    unassigned: true, // optional
    limit: 1, // optional
    offset: 1 // optional
});

console.log(result);
```
