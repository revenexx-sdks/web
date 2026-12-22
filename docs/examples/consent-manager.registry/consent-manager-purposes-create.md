```javascript
import { Client, ConsentManagerRegistry, PurposeCreateRequestLegalBasis, PurposeCreateRequestGoogleSignals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerRegistry = new ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerPurposesCreate({
    code: 'statistics',
    legalBasis: PurposeCreateRequestLegalBasis.Consent,
    name: {
        "de": "Statistik",
        "en": "Statistics"
    },
    createdAt: '', // optional
    description: null, // optional
    googleSignals: [PurposeCreateRequestGoogleSignals.AnalyticsStorage], // optional
    id: '', // optional
    isActive: true, // optional
    position: 1, // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
