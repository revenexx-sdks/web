# pipeline.opportunities

## pipeline-opportunities-list

List opportunities in reach

```javascript
import { Client, PipelineOpportunities, PipelineOpportunitiesListOrder, PipelineOpportunitiesListStatus, PipelineOpportunitiesListQueue } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesList({
    limit: 1, // optional
    offset: 1, // optional
    order: PipelineOpportunitiesListOrder.ExpectedCloseOnAsc, // optional
    pipelineId: '', // optional
    stageId: '', // optional
    status: PipelineOpportunitiesListStatus.Open, // optional
    owner: '', // optional
    organizationId: '', // optional
    contactId: '', // optional
    queue: PipelineOpportunitiesListQueue.Open, // optional
    closeFrom: '2026-01-01', // optional
    closeTo: '2026-01-01' // optional
});

console.log(result);
```

## pipeline-opportunities-create

Create an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesCreate({
    title: '',
    clientId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    estimate: 9.99, // optional
    expectedCloseOn: '2026-01-01', // optional
    nextStep: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    ownerName: '', // optional
    pipelineId: '', // optional
    source: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-delete

Move an opportunity to the trash

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-get

Read one opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesGet({
    id: ''
});

console.log(result);
```

## pipeline-opportunities-update

Change an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesUpdate({
    id: '',
    baseVersion: 1, // optional
    contactId: '', // optional
    currency: '', // optional
    estimate: 9.99, // optional
    expectedCloseOn: '2026-01-01', // optional
    nextStep: '', // optional
    organizationId: '', // optional
    pipelineId: '', // optional
    source: '', // optional
    stageId: '', // optional
    title: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-assign

Give an opportunity to another owner

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesAssign({
    id: '',
    owner: '',
    baseVersion: 1, // optional
    ownerName: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-history

The stage history of an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesHistory({
    id: ''
});

console.log(result);
```

## pipeline-opportunities-interests

The products of interest of an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesInterests({
    id: ''
});

console.log(result);
```

## pipeline-opportunities-interests-save

Save the products of interest as a whole

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesInterestsSave({
    id: '',
    items: [],
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-lose

Lose an opportunity with a reason

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesLose({
    id: '',
    baseVersion: 1, // optional
    lostNote: '', // optional
    lostReason: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-move

Move an opportunity to another open stage

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesMove({
    id: '',
    stageId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-quotes

The quotes linked to an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuotes({
    id: ''
});

console.log(result);
```

## pipeline-opportunities-quote-link

Link a quote to an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuoteLink({
    id: '',
    quoteId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-quote-unlink

Unlink a quote

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuoteUnlink({
    id: '',
    quoteId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-quote-primary

Make a linked quote primary

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesQuotePrimary({
    id: '',
    quoteId: '',
    baseVersion: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-reopen

Reopen a won or lost opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesReopen({
    id: '',
    baseVersion: 1, // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-restore

Restore an opportunity from the trash

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-opportunities-win

Win an opportunity

```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesWin({
    id: '',
    baseVersion: 1, // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
