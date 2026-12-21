```javascript
import { Client, Campaigns, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01', // optional
    market: '' // optional
});

console.log(result);
```
