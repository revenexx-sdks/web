```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedList({
    limit: 1, // optional
    offset: 1, // optional
    archived: true, // optional
    locale: '' // optional
});

console.log(result);
```
