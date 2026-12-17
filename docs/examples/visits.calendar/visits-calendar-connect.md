```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarConnect({
    groupId: '',
    insideMailbox: '',
    outsideMailbox: '',
    connectionId: '', // optional
    groupName: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
