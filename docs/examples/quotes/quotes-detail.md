```javascript
import { Client, Quotes, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesDetail({
    id: '',
    audience: Audience.Customer // optional
});

console.log(result);
```
