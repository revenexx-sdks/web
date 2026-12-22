# help.checklists

## help-checklists-items-list

List items

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsList({
    checklistId: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-checklists-items-create

Create an item

```javascript
import { Client, HelpChecklists, HelpItemWriteDoneWhen } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsCreate({
    checklistId: '',
    title: {},
    doneWhen: HelpItemWriteDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-items-delete

Delete an item

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-items-get

Read one item

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsGet({
    id: ''
});

console.log(result);
```

## help-checklists-items-update

Change an item

```javascript
import { Client, HelpChecklists, HelpItemChangeDoneWhen } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsUpdate({
    id: '',
    checklistId: '', // optional
    doneWhen: HelpItemChangeDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-list

List checklists

```javascript
import { Client, HelpChecklists, HelpSurface, HelpStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsList({
    surface: HelpSurface.Shop, // optional
    status: HelpStatus.Draft, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-checklists-create

Create a checklist

```javascript
import { Client, HelpChecklists, HelpChecklistWriteSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsCreate({
    key: '',
    title: {},
    surface: HelpChecklistWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-delete

Delete a checklist

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-get

Read one checklist

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsGet({
    id: ''
});

console.log(result);
```

## help-checklists-update

Change a checklist

```javascript
import { Client, HelpChecklists, HelpChecklistChangeSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsUpdate({
    id: '',
    key: '', // optional
    surface: HelpChecklistChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-archive

Archive a checklist

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsArchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-checklists-publish

Publish a checklist

```javascript
import { Client, HelpChecklists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsPublish({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
