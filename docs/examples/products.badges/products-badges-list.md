```javascript
import { Client, ProductsBadges, ProductsBadgesListTone, RuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    code: 'sale', // optional
    labels: '{}', // optional
    tone: ProductsBadgesListTone.Sale, // optional
    icon: 'tag-price-linear', // optional
    priority: 1, // optional
    rules: '{}', // optional
    ruleMatch: RuleMatch.All, // optional
    active: true, // optional
    externalId: 'SALE', // optional
    externalRefs: '{}', // optional
    metadata: '{}', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
