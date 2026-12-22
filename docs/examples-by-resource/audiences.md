# audiences

## audiences-list

List audiences

```javascript
import { Client, Audiences, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    id: '', // optional
    code: '', // optional
    description: '', // optional
    kind: '', // optional
    ruleMatch: '', // optional
    active: '', // optional
    memberCount: '', // optional
    eligibleCount: '', // optional
    rulesSummary: '', // optional
    recomputeState: '', // optional
    recomputeError: '', // optional
    frozenFromId: '' // optional
});

console.log(result);
```

## audiences-create

Create an audience

```javascript
import { Client, Audiences, AudienceWriteKind, AudienceWriteRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesCreate({
    active: true, // optional
    code: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    kind: AudienceWriteKind.Active, // optional
    labels: null, // optional
    metadata: null, // optional
    ruleMatch: AudienceWriteRuleMatch.All, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-recompute-all

Recompute every active audience under one budget

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesRecomputeAll({
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-empty-trash

Empty the audience trash, deleting each one for good

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-purge

Delete the audiences that outlived the trash retention

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-delete

Move a audience to the trash, or delete it for good from there

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-get

Read one audience

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesGet({
    id: ''
});

console.log(result);
```

## audiences-update

Correct an audience

```javascript
import { Client, Audiences, AudiencePatchKind, AudiencePatchRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    kind: AudiencePatchKind.Active, // optional
    labels: null, // optional
    metadata: null, // optional
    ruleMatch: AudiencePatchRuleMatch.All, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-freeze

Freeze an active audience into a new static one

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesFreeze({
    id: '',
    code: '', // optional
    description: '', // optional
    labels: {}, // optional
    targetId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-preview

Count who would be in an audience, writing nothing

```javascript
import { Client, Audiences, AudiencePreviewRequestRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesPreview({
    id: '',
    ruleMatch: AudiencePreviewRequestRuleMatch.All, // optional
    rules: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-reach

Read whom an audience reaches by email, why nobody when nobody, and its rule as a sentence

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesReach({
    id: ''
});

console.log(result);
```

## audiences-recompute

Recompute an active audience — chunked, continues where it stopped

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesRecompute({
    id: '',
    restart: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-restore

Bring a audience back out of the trash

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## audiences-usage

Read the campaigns, mails and journeys that use an audience

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesUsage({
    id: ''
});

console.log(result);
```

## audiences-summary

Read this app's part of the marketing start page

```javascript
import { Client, Audiences, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```

## audiences-vocabularies-list

List the closed lists this app enforces

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesVocabulariesList();

console.log(result);
```

## audiences-vocabularies-get

Read one closed list with its values and labels

```javascript
import { Client, Audiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesVocabulariesGet({
    name: ''
});

console.log(result);
```
