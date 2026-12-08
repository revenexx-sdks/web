# connect

## connect-create-token

Get a provider token for one of the app's connections

```javascript
import { Client, Connect } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const connect = new Connect(client);

const result = await connect.connectCreateToken({
    key: 'm365_calendar',
    scopes: [] // optional
});

console.log(result);
```
