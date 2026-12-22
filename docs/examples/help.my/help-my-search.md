```javascript
import { Client, HelpMy, HelpSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMySearch({
    surface: HelpSurface.Shop, // optional
    lang: '', // optional
    q: '' // optional
});

console.log(result);
```
