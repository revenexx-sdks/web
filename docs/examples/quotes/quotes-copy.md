```javascript
import { Client, Quotes, CopyQuoteRequestParts } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesCopy({
    id: '',
    parts: [CopyQuoteRequestParts.Items], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
