```javascript
import { Client, MarketingConsentsTypes, SetupConsentTextsRequestLocales } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsTypes = new MarketingConsentsTypes(client);

const result = await marketingConsentsTypes.marketingConsentsSetupConsentTexts({
    locales: [SetupConsentTextsRequestLocales.De], // optional
    subscriptionTypeId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
