```javascript
import { Client, Forms, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const forms = new Forms(client);

const result = await forms.formsSummary({
    lang: Lang.De, // optional
    from: '2026-11-26', // optional
    to: '2026-12-10' // optional
});

console.log(result);
```
