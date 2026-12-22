# quotes.trail

## quotes-trail-attach

Attach a file to a quote

```javascript
import { Client, QuotesTrail, AttachRequestDirection, AttachRequestVisibility } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesTrail = new QuotesTrail(client);

const result = await quotesTrail.quotesTrailAttach({
    id: '',
    fileRef: '',
    filename: '',
    byteSize: 1, // optional
    contentType: '', // optional
    direction: AttachRequestDirection.Buyer, // optional
    metadata: {}, // optional
    visibility: AttachRequestVisibility.Internal, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## quotes-trail-note

Write a note on a quote

```javascript
import { Client, QuotesTrail, NoteRequestVisibility } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const quotesTrail = new QuotesTrail(client);

const result = await quotesTrail.quotesTrailNote({
    id: '',
    body: '',
    actor: '', // optional
    visibility: NoteRequestVisibility.Internal, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
