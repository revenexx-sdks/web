# quotes

## quotes-open-items

List the open quote positions that name a product

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesOpenItems({
    productId: '',
    status: 'requested,in_review,quoted,partially_accepted', // optional
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## quotes-list

List quotes

```javascript
import { Client, Quotes, QuotesListOrigin } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    status: '', // optional
    origin: QuotesListOrigin.Buyer, // optional
    organizationId: '', // optional
    contactId: '', // optional
    ownerId: '', // optional
    cartId: '', // optional
    number: '', // optional
    externalId: 'ANG-20481' // optional
});

console.log(result);
```

## quotes-create

Open a quote at a desk

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesCreate({
    currency: 'EUR',
    items: [],
    billingAddress: {}, // optional
    buyer: {}, // optional
    contactId: '', // optional
    externalId: 'ANG-20481', // optional
    externalRefs: {
        "cpq": "Q-88120",
        "entitys": "4711"
    }, // optional
    metadata: {}, // optional
    organizationId: '', // optional
    ownerId: '', // optional
    reason: '', // optional
    sellerNote: '', // optional
    shippingAddress: {}, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Salesperson_Code": "VK07"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-get

Read one quote

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesGet({
    id: ''
});

console.log(result);
```

## quotes-copy

Copy a quote as a new one

```javascript
import { Client, Quotes, CopyQuoteRequestParts } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesCopy({
    id: '',
    parts: [CopyQuoteRequestParts.Items], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-detail

Read a quote with everything on it

```javascript
import { Client, Quotes, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesDetail({
    id: '',
    audience: Audience.Customer // optional
});

console.log(result);
```

## quotes-items

List the positions of a quote

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesItems({
    id: ''
});

console.log(result);
```

## quotes-request

Ask for a quote

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesRequest({
    currency: 'EUR',
    items: [],
    billingAddress: {}, // optional
    buyer: {}, // optional
    buyerNote: '', // optional
    cartId: '', // optional
    contactId: '', // optional
    externalId: 'ANG-20481', // optional
    externalRefs: {
        "cpq": "Q-88120",
        "entitys": "4711"
    }, // optional
    metadata: {}, // optional
    organizationId: '', // optional
    reason: '', // optional
    shippingAddress: {}, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Salesperson_Code": "VK07"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-vocabularies

Read the closed lists this app enforces

```javascript
import { Client, Quotes } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesVocabularies();

console.log(result);
```

## quotes-vocabulary

Read one list with the words and colours a screen shows

```javascript
import { Client, Quotes, QuotesVocabularyName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotes = new Quotes(client);

const result = await quotes.quotesVocabulary({
    name: QuotesVocabularyName.Actor
});

console.log(result);
```
