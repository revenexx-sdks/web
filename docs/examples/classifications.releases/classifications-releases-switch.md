```javascript
import { Client, ClassificationsReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesSwitch({
    system: 'ETIM',
    from: '',
    to: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
