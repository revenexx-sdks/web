```javascript
import { Client, AudiencesMembers, AudienceReachRequestChannel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiencesMembers = new AudiencesMembers(client);

const result = await audiencesMembers.audiencesMembersReach({
    audienceIds: [],
    channel: AudienceReachRequestChannel.Email, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
