```javascript
import { Client, ClassificationsLabelOverrides, ClassificationsLabelOverridesListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsLabelOverrides = new ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesList({
    id: '', // optional
    system: '', // optional
    kind: ClassificationsLabelOverridesListKind.Class, // optional
    code: '', // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
