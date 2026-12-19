```javascript
import { Client, HelpArticles, HelpAnchorsListSurface, HelpArticlesListStatus, HelpArticlesListAudience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesList({
    surface: HelpAnchorsListSurface.Shop, // optional
    status: HelpArticlesListStatus.Draft, // optional
    audience: HelpArticlesListAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
