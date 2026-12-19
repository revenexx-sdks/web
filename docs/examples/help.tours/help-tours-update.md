```javascript
import { Client, HelpTours, HelpArticlesListAudience, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursUpdate({
    id: '',
    audience: HelpArticlesListAudience.Everyone, // optional
    durationSeconds: 1, // optional
    key: '', // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: HelpAnchorsListSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
