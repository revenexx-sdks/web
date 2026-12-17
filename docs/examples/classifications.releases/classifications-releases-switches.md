```javascript
import { Client, ClassificationsReleases, ClassificationsReleasesSwitchesStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesSwitches({
    id: '', // optional
    system: '', // optional
    fromRelease: '', // optional
    toRelease: '', // optional
    status: ClassificationsReleasesSwitchesStatus.Running, // optional
    total: 1, // optional
    cursor: 1, // optional
    written: 1, // optional
    already: 1, // optional
    skipped: 1, // optional
    failed: 1, // optional
    lastError: '', // optional
    startedBy: '', // optional
    finishedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
