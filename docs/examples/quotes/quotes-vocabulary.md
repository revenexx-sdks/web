```javascript
import { Client, Quotes, QuotesVocabularyName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesVocabulary({
    name: QuotesVocabularyName.Actor
});

console.log(result);
```
