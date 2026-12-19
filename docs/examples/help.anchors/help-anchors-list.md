```javascript
import { Client, HelpAnchors, HelpAnchorsListSurface, HelpAnchorsListState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsList({
    surface: HelpAnchorsListSurface.Shop, // optional
    state: HelpAnchorsListState.Unknown, // optional
    name: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
