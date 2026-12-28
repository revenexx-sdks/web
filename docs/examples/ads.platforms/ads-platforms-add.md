```javascript
import { Client, AdsPlatforms, PlatformAccountAddPlatform } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsPlatforms = new AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsAdd({
    externalAccountId: '',
    platform: PlatformAccountAddPlatform.GoogleAds,
    idempotencyKey: '' // optional
});

console.log(result);
```
