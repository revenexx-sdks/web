```javascript
import { Client, VisitsRecording, CheckIn, OnSwitchOff } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsRecording = new VisitsRecording(client);

const result = await visitsRecording.visitsRecordingUpdate({
    id: '',
    changedBy: '', // optional
    checkIn: CheckIn.Off, // optional
    onSwitchOff: OnSwitchOff.Keep, // optional
    recordTimes: true, // optional
    retentionDays: 1, // optional
    storeCoordinates: true, // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
