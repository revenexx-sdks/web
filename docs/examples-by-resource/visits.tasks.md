# visits.tasks

## visits-tasks-list

List tasks in reach

```javascript
import { Client, VisitsTasks, VisitsTasksListOrder, VisitsTasksListState, VisitsTasksListSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsTasksListOrder.DueAtAsc, // optional
    assignee: '', // optional
    state: VisitsTasksListState.Open, // optional
    organizationId: '', // optional
    contactId: '', // optional
    linkKind: '', // optional
    linkId: '', // optional
    source: VisitsTasksListSource.Manual, // optional
    reassign: true, // optional
    contactEventId: '', // optional
    dueBefore: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## visits-tasks-create

Create a task

```javascript
import { Client, VisitsTasks, VisitsTasksCreateLinkKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksCreate({
    title: '',
    assignee: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    linkId: '', // optional
    linkKind: VisitsTasksCreateLinkKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    remindAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-tasks-get

Read one task

```javascript
import { Client, VisitsTasks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksGet({
    id: ''
});

console.log(result);
```

## visits-tasks-update

Change a task

```javascript
import { Client, VisitsTasks, VisitsTasksCreateLinkKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksUpdate({
    id: '',
    assignee: '', // optional
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    linkId: '', // optional
    linkKind: VisitsTasksCreateLinkKind.Visit, // optional
    note: '', // optional
    organizationId: '', // optional
    remindAt: '2026-01-01T12:00:00Z', // optional
    title: '', // optional
    version: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-tasks-assign

Give a task to a person

```javascript
import { Client, VisitsTasks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksAssign({
    id: '',
    assignee: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-tasks-done

Mark a task done

```javascript
import { Client, VisitsTasks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksDone({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-tasks-reopen

Reopen a done task

```javascript
import { Client, VisitsTasks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTasks = new VisitsTasks(client);

const result = await visitsTasks.visitsTasksReopen({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
