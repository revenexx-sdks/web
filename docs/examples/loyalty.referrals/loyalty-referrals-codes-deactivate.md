```javascript
import { Client, LoyaltyReferrals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyReferrals = new LoyaltyReferrals(client);

const result = await loyaltyReferrals.loyaltyReferralsCodesDeactivate({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
