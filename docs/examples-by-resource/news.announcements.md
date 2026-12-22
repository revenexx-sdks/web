# news.announcements

## news-announcements-list

List announcements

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

## news-announcements-create

Write an announcement as a draft

```javascript
import { Client, NewsAnnouncements, AnnouncementWritePriority, AnnouncementWritePurpose } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsCreate({
    title: '',
    attachments: [], // optional
    audience: [], // optional
    body: '', // optional
    imageUrl: '', // optional
    locale: '', // optional
    notifyEmail: true, // optional
    notifyPush: true, // optional
    pinnedUntil: '2026-01-01T12:00:00Z', // optional
    priority: AnnouncementWritePriority.Normal, // optional
    productIds: [], // optional
    publishAt: '2026-01-01T12:00:00Z', // optional
    purpose: AnnouncementWritePurpose.Service, // optional
    requiresAck: true, // optional
    translations: {}, // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-announcements-get

Read one announcement

```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsGet({
    id: ''
});

console.log(result);
```

## news-announcements-update

Change an announcement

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

## news-announcements-log

Read the log of an announcement

```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsLog({
    id: ''
});

console.log(result);
```

## news-announcements-publish

Publish an announcement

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

## news-announcements-receipts

Read who opened an announcement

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

## news-announcements-release

Release a waiting announcement

```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsRelease({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-announcements-withdraw

Withdraw an announcement

```javascript
import { Client, NewsAnnouncements } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAnnouncements = new NewsAnnouncements(client);

const result = await newsAnnouncements.newsAnnouncementsWithdraw({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
