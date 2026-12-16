```javascript
import { Client, CustomersSegments, SegmentMemberSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersSegments = new CustomersSegments(client);

const result = await customersSegments.customersSegmentMembersUpdate({
    id: '',
    organizationId: '', // optional
    segmentId: '', // optional
    source: SegmentMemberSource.Manual, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
