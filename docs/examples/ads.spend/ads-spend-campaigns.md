```javascript
import { Client, AdsSpend } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsSpend = new AdsSpend(client);

const result = await adsSpend.adsSpendCampaigns({
    campaignIds: '',
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
