```javascript
import { Client, HelpMy, HelpMyProgressKind, HelpMyProgressState, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: HelpMyProgressKind.Welcome,
    ref: '',
    state: HelpMyProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
