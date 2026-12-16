# quotes.releases

## quotes-releases-request

Ask for a discount above the own limit to be released

```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesRequest({
    id: '',
    note: 'Competitor offered 18 %; three-year frame agreement in view.', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-releases-list

List discount release requests

```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesList({
    status: 'requested', // optional
    quoteId: '', // optional
    organizationId: '', // optional
    requestedBy: 'rep:VK-04711', // optional
    decidedBy: 'rep:VL-0001', // optional
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## quotes-releases-get

Read one discount release request

```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesGet({
    id: ''
});

console.log(result);
```

## quotes-releases-decline

Decline a discount release, with a reason

```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesDecline({
    id: '',
    reason: 'Above 15 % only with a frame agreement.',
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-releases-release

Release a discount

```javascript
import { Client, QuotesReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesReleases = new QuotesReleases(client);

const result = await quotesReleases.quotesReleasesRelease({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
