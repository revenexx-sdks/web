# news.messages

## news-messages-send

Send a message to one recipient

```javascript
import { Client, NewsMessages, MessageWritePriority, MessageWritePurpose } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsMessages = new NewsMessages(client);

const result = await newsMessages.newsMessagesSend({
    audience: [],
    title: '',
    attachments: [], // optional
    body: '', // optional
    imageUrl: '', // optional
    locale: '', // optional
    notifyEmail: true, // optional
    notifyPush: true, // optional
    pinnedUntil: '2026-01-01T12:00:00Z', // optional
    priority: MessageWritePriority.Normal, // optional
    productIds: [], // optional
    publishAt: '2026-01-01T12:00:00Z', // optional
    purpose: MessageWritePurpose.Service, // optional
    requiresAck: true, // optional
    translations: {}, // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
