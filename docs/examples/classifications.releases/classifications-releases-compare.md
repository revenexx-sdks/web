```javascript
import { Client, ClassificationsReleases, ClassificationsReleasesCompareKind, ClassificationsReleasesCompareChange } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesCompare({
    system: 'ETIM',
    from: '9.0', // optional
    to: '10.0', // optional
    kind: ClassificationsReleasesCompareKind.Classes, // optional
    change: ClassificationsReleasesCompareChange.New, // optional
    q: '', // optional
    lang: '', // optional
    page: 1, // optional
    perPage: 1 // optional
});

console.log(result);
```
