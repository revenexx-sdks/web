```javascript
import { Client, HelpArticles, HelpArticleWriteAudience, HelpArticleWriteSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesCreate({
    key: '',
    title: {},
    audience: HelpArticleWriteAudience.Everyone, // optional
    body: {}, // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: HelpArticleWriteSurface.Shop, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
