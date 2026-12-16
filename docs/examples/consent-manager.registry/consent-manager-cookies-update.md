```javascript
import { Client, ConsentManagerRegistry, ConsentManagerCookiesListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerRegistry = new ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerCookiesUpdate({
    id: '',
    createdAt: '', // optional
    description: null, // optional
    duration: {
        "de": "2 Jahre",
        "en": "2 years"
    }, // optional
    host: 'first-party', // optional
    idBody: '', // optional
    kind: ConsentManagerCookiesListKind.Cookie, // optional
    name: '_ga', // optional
    position: 1, // optional
    updatedAt: '', // optional
    vendorId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
