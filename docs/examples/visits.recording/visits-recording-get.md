```javascript
import { Client, VisitsRecording } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsRecording = new VisitsRecording(client);

const result = await visitsRecording.visitsRecordingGet({
    id: ''
});

console.log(result);
```
