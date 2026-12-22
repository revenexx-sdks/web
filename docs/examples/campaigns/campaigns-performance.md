```javascript
import { Client, Campaigns, CampaignsModel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsPerformance({
    id: '',
    model: CampaignsModel.FirstTouch // optional
});

console.log(result);
```
