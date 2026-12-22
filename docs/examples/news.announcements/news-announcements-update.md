```javascript
import { Client, NewsAnnouncements, AnnouncementChangePriority, AnnouncementChangePurpose } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsUpdate({
    id: '',
    attachments: [], // optional
    audience: [], // optional
    body: '', // optional
    imageUrl: '', // optional
    locale: '', // optional
    notifyEmail: true, // optional
    notifyPush: true, // optional
    pinnedUntil: '2026-01-01T12:00:00Z', // optional
    priority: AnnouncementChangePriority.Normal, // optional
    productIds: [], // optional
    publishAt: '2026-01-01T12:00:00Z', // optional
    purpose: AnnouncementChangePurpose.Service, // optional
    requiresAck: true, // optional
    title: '', // optional
    translations: {}, // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
