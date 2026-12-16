```javascript
import { Client, ProductsBadges, BadgesRuleMatch, BadgesTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesUpdate({
    id: '',
    active: true, // optional
    code: 'sale', // optional
    externalId: 'SALE', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    icon: 'tag-price-linear', // optional
    labels: {
        "de": "Aktion",
        "en": "Promotion"
    }, // optional
    metadata: {
        "do_not_export": true,
        "sync_owner": "erp-nightly"
    }, // optional
    priority: 10, // optional
    ruleMatch: BadgesRuleMatch.All, // optional
    rules: {
        "conditions": [
            {
                "field": "attribute:sale_flag",
                "operator": "eq",
                "value": true
            },
            {
                "field": "in_stock",
                "operator": "eq",
                "value": true
            }
        ]
    }, // optional
    tone: BadgesTone.Sale, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
