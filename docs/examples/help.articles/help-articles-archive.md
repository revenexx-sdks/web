```javascript
import { Client, HelpArticles } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesArchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
