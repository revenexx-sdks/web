```javascript
import { Client, VisitsActivities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsActivities = new VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesGet({
    id: ''
});

console.log(result);
```
