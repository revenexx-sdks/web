```javascript
import { Client, ConsentManagerRegistry, PurposeUpdateRequestGoogleSignals, PurposeUpdateRequestLegalBasis } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerRegistry = new ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerPurposesUpdate({
    id: '',
    code: 'statistics', // optional
    createdAt: '', // optional
    description: null, // optional
    googleSignals: [PurposeUpdateRequestGoogleSignals.AnalyticsStorage], // optional
    idBody: '', // optional
    isActive: true, // optional
    legalBasis: PurposeUpdateRequestLegalBasis.Consent, // optional
    name: {
        "de": "Statistik",
        "en": "Statistics"
    }, // optional
    position: 1, // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
