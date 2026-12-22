```javascript
import { Client, HelpMy, HelpProgressKind, HelpProgressState, HelpProgressSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: HelpProgressKind.Welcome,
    ref: '',
    state: HelpProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: HelpProgressSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
