```javascript
import { Client, HelpMy, HelpSurface, HelpMyGetActing } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: HelpSurface.Shop, // optional
    lang: '', // optional
    acting: HelpMyGetActing._0 // optional
});

console.log(result);
```
