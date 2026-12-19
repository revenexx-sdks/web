```javascript
import { Client, HelpMy, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyTour({
    key: '',
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    preview: '' // optional
});

console.log(result);
```
