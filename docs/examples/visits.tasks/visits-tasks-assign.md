```javascript
import { Client, VisitsTasks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksAssign({
    id: '',
    assignee: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
