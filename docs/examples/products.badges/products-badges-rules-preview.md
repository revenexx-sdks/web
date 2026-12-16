```javascript
import { Client, ProductsBadges, BadgeRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesRulesPreview({
    id: '',
    conditions: [],
    ruleMatch: BadgeRuleMatch.All, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
