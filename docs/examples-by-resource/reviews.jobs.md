# reviews.jobs

## reviews-jobs-maintain

Run the hourly reviews job by hand

```javascript
import { Client, ReviewsJobs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsJobs = new ReviewsJobs(client);

const result = await reviewsJobs.reviewsJobsMaintain({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
