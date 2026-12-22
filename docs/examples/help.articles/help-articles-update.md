```javascript
import { Client, HelpArticles, HelpArticleChangeAudience, HelpArticleChangeSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesUpdate({
    id: '',
    audience: HelpArticleChangeAudience.Everyone, // optional
    body: {}, // optional
    key: '', // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: HelpArticleChangeSurface.Shop, // optional
    title: {}, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
