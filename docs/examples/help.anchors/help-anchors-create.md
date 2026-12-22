```javascript
import { Client, HelpAnchors, HelpAnchorWriteSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsCreate({
    name: '',
    surface: HelpAnchorWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
