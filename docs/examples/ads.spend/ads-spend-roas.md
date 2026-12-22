```javascript
import { Client, AdsSpend, AdsSpendRoasModel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsSpend = new AdsSpend(client);

const result = await adsSpend.adsSpendRoas({
    campaignId: '',
    model: AdsSpendRoasModel.FirstTouch // optional
});

console.log(result);
```
