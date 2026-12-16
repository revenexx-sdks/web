# reviews.moderation

## reviews-moderation-publish-pending

Publish every waiting review of one star rating

```javascript
import { Client, ReviewsModeration } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsModeration = new ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationPublishPending({
    rating: 1,
    idempotencyKey: '' // optional
});

console.log(result);
```

## reviews-moderation-publish

Publish a review

```javascript
import { Client, ReviewsModeration } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsModeration = new ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationPublish({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## reviews-moderation-reject

Reject a review, or take a published one down

```javascript
import { Client, ReviewsModeration } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsModeration = new ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationReject({
    id: '',
    reason: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## reviews-moderation-reply

Answer a review publicly, or remove the answer

```javascript
import { Client, ReviewsModeration } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsModeration = new ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationReply({
    id: '',
    reply: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## reviews-moderation-summary

Read this app's part of the marketing start page

```javascript
import { Client, ReviewsModeration, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsModeration = new ReviewsModeration(client);

const result = await reviewsModeration.reviewsModerationSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
