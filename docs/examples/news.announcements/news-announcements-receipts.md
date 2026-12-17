```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsReceipts({
    id: '',
    limit: 1, // optional
    offset: 1 // optional
});

console.log(result);
```
