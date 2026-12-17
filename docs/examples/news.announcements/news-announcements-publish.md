```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsPublish({
    id: '',
    publishAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
