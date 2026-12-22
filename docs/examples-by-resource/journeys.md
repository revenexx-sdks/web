# journeys

## journeys-list

List journeys

```javascript
import { Client, Journeys, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    runningFrom: '2026-11-01', // optional
    runningTo: '2026-11-01', // optional
    createdFrom: '2026-11-01', // optional
    createdTo: '2026-11-01', // optional
    audienceId: '', // optional
    audienceCode: '', // optional
    id: '', // optional
    name: '', // optional
    description: '', // optional
    status: '', // optional
    triggerKind: '', // optional
    reenrol: '', // optional
    reenrolGapDays: '', // optional
    campaignRef: '', // optional
    templateCode: '', // optional
    currentVersion: '', // optional
    draftVersion: '', // optional
    triggerRanOn: '', // optional
    enrolledCount: '', // optional
    activeCount: '' // optional
});

console.log(result);
```

## journeys-create

Create a draft journey

```javascript
import { Client, Journeys, JourneyWriteTriggerKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysCreate({
    name: '',
    campaignRef: '', // optional
    currency: '', // optional
    description: '', // optional
    entry: '', // optional
    goalConfig: null, // optional
    metadata: null, // optional
    reenrol: true, // optional
    reenrolGapDays: 1, // optional
    steps: [], // optional
    triggerConfig: null, // optional
    triggerKind: JourneyWriteTriggerKind.Event, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-empty-trash

Empty the journey trash, deleting each one for good

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-purge

Delete the journeys that outlived the trash retention

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-delete

Move a journey to the trash, or delete it for good from there

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-get

Read one journey

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysGet({
    id: ''
});

console.log(result);
```

## journeys-update

Correct a journey

```javascript
import { Client, Journeys, JourneyPatchTriggerKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysUpdate({
    id: '',
    campaignRef: '', // optional
    currency: '', // optional
    description: '', // optional
    goalConfig: null, // optional
    metadata: null, // optional
    name: '', // optional
    reenrol: true, // optional
    reenrolGapDays: 1, // optional
    triggerConfig: null, // optional
    triggerKind: JourneyPatchTriggerKind.Event, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-archive

Archive a journey

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysArchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-enrol

Put one person into a live journey by hand

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysEnrol({
    id: '',
    contactId: '', // optional
    data: {}, // optional
    email: '', // optional
    key: '', // optional
    market: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-graph

Read the steps of a journey version

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysGraph({
    id: '',
    version: '' // optional
});

console.log(result);
```

## journeys-save-graph

Save the canvas as the draft

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysSaveGraph({
    id: '',
    steps: [],
    entry: '', // optional
    notes: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-pause

Pause a live journey

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysPause({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-publish

Publish the draft

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysPublish({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-report

Read per-step counts of a journey

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysReport({
    id: '',
    version: '' // optional
});

console.log(result);
```

## journeys-restore

Bring a journey back out of the trash

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-resume

Resume a paused journey

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysResume({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-run

Process the due steps of one journey now

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysRun({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-story

Read a journey as sentences with its gaps and Startklar list

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysStory({
    id: '',
    version: '' // optional
});

console.log(result);
```

## journeys-timeline

Read entries and reached goals of a journey per day

```javascript
import { Client, Journeys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysTimeline({
    id: ''
});

console.log(result);
```

## journeys-summary

Read this app's part of the marketing start page

```javascript
import { Client, Journeys, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
