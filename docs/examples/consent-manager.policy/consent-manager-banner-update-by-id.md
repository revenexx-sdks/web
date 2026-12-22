```javascript
import { Client, ConsentManagerPolicy, BannerDraftUpdateByIdRequestLayout } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerPolicy = new ConsentManagerPolicy(client);

const result = await consentManagerPolicy.consentManagerBannerUpdateById({
    id: '',
    createdAt: '', // optional
    idBody: '', // optional
    imprintUrl: '/impressum', // optional
    layout: BannerDraftUpdateByIdRequestLayout.Box, // optional
    market: 'de', // optional
    privacyUrl: '/datenschutz', // optional
    texts: {}, // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
