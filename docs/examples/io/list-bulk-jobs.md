```javascript
import { Client, Io, ListBulkJobsType, ListBulkJobsStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.listBulkJobs({
    type: ListBulkJobsType.Import, // optional
    status: ListBulkJobsStatus.Pending, // optional
    vendor: '', // optional
    app: '', // optional
    entity: '', // optional
    limit: 1 // optional
});

console.log(result);
```
