# help.my

## help-my-get

Read the help of the caller on one surface

```javascript
import { Client, HelpMy, HelpAnchorsListSurface, Acting } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    acting: Acting._0 // optional
});

console.log(result);
```

## help-my-article

Read one article

```javascript
import { Client, HelpMy, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyArticle({
    key: '',
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '' // optional
});

console.log(result);
```

## help-my-progress

Record what the caller did

```javascript
import { Client, HelpMy, HelpMyProgressKind, HelpMyProgressState, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: HelpMyProgressKind.Welcome,
    ref: '',
    state: HelpMyProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: HelpAnchorsListSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-my-tour

Read one tour with its steps

```javascript
import { Client, HelpMy, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyTour({
    key: '',
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    preview: '' // optional
});

console.log(result);
```

## help-my-search

Search articles and tours

```javascript
import { Client, HelpMy, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMySearch({
    surface: HelpAnchorsListSurface.Shop, // optional
    lang: '', // optional
    q: '' // optional
});

console.log(result);
```
