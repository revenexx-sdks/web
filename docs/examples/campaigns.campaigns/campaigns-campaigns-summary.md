```javascript
import { Client, CampaignsCampaigns, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaignsCampaigns = new CampaignsCampaigns(client);

const result = await campaignsCampaigns.campaignsCampaignsSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01', // optional
    market: '' // optional
});

console.log(result);
```
