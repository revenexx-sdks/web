```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesRequest({
    id: '',
    note: 'Competitor offered 18 %; three-year frame agreement in view.', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
