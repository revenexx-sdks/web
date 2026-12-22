# help.anchors

## help-anchors-list

List anchors

```javascript
import { Client, HelpAnchors, HelpSurface, HelpAnchorsListState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsList({
    surface: HelpSurface.Shop, // optional
    state: HelpAnchorsListState.Unknown, // optional
    name: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-anchors-create

Create an anchor

```javascript
import { Client, HelpAnchors, HelpAnchorWriteSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsCreate({
    name: '',
    surface: HelpAnchorWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-anchors-expected

List the anchors the live tours need

```javascript
import { Client, HelpAnchors, HelpSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsExpected({
    surface: HelpSurface.Shop // optional
});

console.log(result);
```

## help-anchors-report

Report what a check of the pages found

```javascript
import { Client, HelpAnchors, AnchorReportSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsReport({
    found: [], // optional
    missing: [], // optional
    surface: AnchorReportSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-anchors-delete

Delete an anchor

```javascript
import { Client, HelpAnchors } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-anchors-get

Read one anchor

```javascript
import { Client, HelpAnchors } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsGet({
    id: ''
});

console.log(result);
```

## help-anchors-update

Change an anchor

```javascript
import { Client, HelpAnchors, HelpAnchorChangeSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpAnchors = new HelpAnchors(client);

const result = await helpAnchors.helpAnchorsUpdate({
    id: '',
    name: '', // optional
    surface: HelpAnchorChangeSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
