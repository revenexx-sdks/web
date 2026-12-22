```javascript
import { Client, NewsAnnouncements, NewsAnnouncementsListState, NewsAnnouncementsListKind, NewsAnnouncementsListPurpose } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsList({
    limit: 1, // optional
    offset: 1, // optional
    state: NewsAnnouncementsListState.Draft, // optional
    kind: NewsAnnouncementsListKind.Announcement, // optional
    purpose: NewsAnnouncementsListPurpose.Service, // optional
    author: '' // optional
});

console.log(result);
```
