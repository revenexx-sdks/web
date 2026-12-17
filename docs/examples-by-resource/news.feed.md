# news.feed

## news-feed-list

Read the caller's inbox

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

## news-feed-read-all

Mark everything in the inbox read

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedReadAll({
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-get

Read one entry of the inbox

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedGet({
    id: '',
    locale: '' // optional
});

console.log(result);
```

## news-feed-acknowledge

Acknowledge an announcement

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedAcknowledge({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-archive

Archive an entry

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedArchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-read

Mark an entry read

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedRead({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-unarchive

Take an entry out of the archive

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedUnarchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-unread

Mark an entry unread

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedUnread({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## news-feed-unread-count

Count what the caller has not opened

```javascript
import { Client, NewsFeed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsFeed = new NewsFeed(client);

const result = await newsFeed.newsFeedUnreadCount();

console.log(result);
```
