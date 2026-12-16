```javascript
import { Client, MarketingConsentsEvidence } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsEvidence = new MarketingConsentsEvidence(client);

const result = await marketingConsentsEvidence.marketingConsentsContactsErase({
    contactId: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
