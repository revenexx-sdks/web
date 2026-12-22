# loyalty.programs

## loyalty-programs-list

List loyalty programmes

```javascript
import { Client, LoyaltyPrograms, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    id: '', // optional
    code: '', // optional
    description: '', // optional
    kind: '', // optional
    holder: '', // optional
    currency: '', // optional
    period: '', // optional
    autoEnroll: '', // optional
    active: '', // optional
    memberCount: '', // optional
    externalId: '', // optional
    deletedBy: '', // optional
    deletedById: '', // optional
    trashBatch: '', // optional
    purgeBlockedReason: '' // optional
});

console.log(result);
```

## loyalty-programs-create

Create a loyalty programme

```javascript
import { Client, LoyaltyPrograms, LoyaltyProgramWriteKind, LoyaltyProgramWriteHolder, LoyaltyProgramWritePeriod } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsCreate({
    kind: LoyaltyProgramWriteKind.Points,
    labels: null,
    active: true, // optional
    autoEnroll: true, // optional
    code: '', // optional
    currency: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    holder: LoyaltyProgramWriteHolder.Contact, // optional
    metadata: null, // optional
    period: LoyaltyProgramWritePeriod.CalendarYear, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-empty-trash

Empty the programme trash, deleting each one for good

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-purge

Delete the programmes that outlived the trash retention

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-delete

Move a programme to the trash, or delete it for good from there

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-get

Read one programme

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsGet({
    id: ''
});

console.log(result);
```

## loyalty-programs-update

Correct a programme

```javascript
import { Client, LoyaltyPrograms, LoyaltyProgramPatchHolder, LoyaltyProgramPatchKind, LoyaltyProgramPatchPeriod } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsUpdate({
    id: '',
    active: true, // optional
    autoEnroll: true, // optional
    code: '', // optional
    currency: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    holder: LoyaltyProgramPatchHolder.Contact, // optional
    kind: LoyaltyProgramPatchKind.Points, // optional
    labels: null, // optional
    metadata: null, // optional
    period: LoyaltyProgramPatchPeriod.CalendarYear, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-checklist

Check whether a programme is ready to start

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsChecklist({
    id: ''
});

console.log(result);
```

## loyalty-programs-figures

Read the active members of a programme per tier

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsFigures({
    id: ''
});

console.log(result);
```

## loyalty-programs-near-next-tier

List the holders just below their next tier

```javascript
import { Client, LoyaltyPrograms, LoyaltyProgramsNearNextTierOrder } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsNearNextTier({
    id: '',
    period: '2026', // optional
    gap: 5000, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: LoyaltyProgramsNearNextTierOrder.GapAsc // optional
});

console.log(result);
```

## loyalty-programs-open-period

Open the yearly bonus agreements for every member of a turnover bonus programme

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsOpenPeriod({
    id: '',
    period: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-preview

Preview who would hold which tier today, and what the programme would cost

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsPreview({
    id: '',
    period: '2026', // optional
    gap: 5000 // optional
});

console.log(result);
```

## loyalty-programs-restore

Bring a programme back out of the trash

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-start

Start a programme

```javascript
import { Client, LoyaltyPrograms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsStart({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## loyalty-programs-summary

Read this app's part of the marketing start page

```javascript
import { Client, LoyaltyPrograms, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const loyaltyPrograms = new LoyaltyPrograms(client);

const result = await loyaltyPrograms.loyaltyProgramsSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
