# loyalty.jobs

## loyalty-jobs-recalculate

Run the hourly loyalty job by hand

```javascript
import { Client, LoyaltyJobs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyJobs = new LoyaltyJobs(client);

const result = await loyaltyJobs.loyaltyJobsRecalculate({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
