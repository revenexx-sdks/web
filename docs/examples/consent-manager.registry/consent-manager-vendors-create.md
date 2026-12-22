```javascript
import { Client, ConsentManagerRegistry, VendorCreateRequestLegalBasisOverride } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerRegistry = new ConsentManagerRegistry(client);

const result = await consentManagerRegistry.consentManagerVendorsCreate({
    code: 'google-analytics',
    name: 'Google Analytics 4',
    address: 'Gordon House, Barrow Street, Dublin 4, Ireland', // optional
    catalogKey: '', // optional
    catalogVersion: '', // optional
    category: 'analytics', // optional
    chains: ["google-analytics"], // optional
    company: 'Google Ireland Limited', // optional
    country: 'IE', // optional
    createdAt: '', // optional
    description: null, // optional
    dpaUrl: 'https://business.safety.google/adsprocessorterms/', // optional
    hosts: ["www.google-analytics.com"], // optional
    id: '', // optional
    isActive: true, // optional
    legalBasisOverride: VendorCreateRequestLegalBasisOverride.LegitimateInterest, // optional
    logo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=', // optional
    position: 1, // optional
    privacyPolicyUrl: 'https://policies.google.com/privacy', // optional
    purposes: ["statistics"], // optional
    registryKey: 'googleAnalytics', // optional
    retentionNote: null, // optional
    thirdCountryTransfer: true, // optional
    transferBasis: 'EU-US Data Privacy Framework; standard contractual clauses', // optional
    updatedAt: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
