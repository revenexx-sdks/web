```javascript
import { Client, HelpMy, HelpAnchorsListSurface, Acting } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    acting: Acting._0 // optional
});

console.log(result);
```
