```javascript
import { Client, QuotesRanges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesRanges = new QuotesRanges(client);

const result = await quotesRanges.quotesRangesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    counter: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    idBody: '', // optional
    labels: {}, // optional
    nextNumber: '', // optional
    padding: 1, // optional
    positionStep: 1, // optional
    prefix: '', // optional
    step: 1, // optional
    suffix: '', // optional
    title: '', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
