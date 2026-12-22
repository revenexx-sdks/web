# help.my

## help-my-get

Read the help of the caller on one surface

```javascript
import { Client, HelpMy, HelpSurface, HelpMyGetActing } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyGet({
    surface: HelpSurface.Shop, // optional
    lang: '', // optional
    acting: HelpMyGetActing._0 // optional
});

console.log(result);
```

## help-my-article

Read one article

```javascript
import { Client, HelpMy, HelpSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyArticle({
    key: '',
    surface: HelpSurface.Shop, // optional
    lang: '' // optional
});

console.log(result);
```

## help-my-progress

Record what the caller did

```javascript
import { Client, HelpMy, HelpProgressKind, HelpProgressState, HelpProgressSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyProgress({
    kind: HelpProgressKind.Welcome,
    ref: '',
    state: HelpProgressState.Started,
    acting: true, // optional
    counts: true, // optional
    step: 1, // optional
    surface: HelpProgressSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-my-tour

Read one tour with its steps

```javascript
import { Client, HelpMy, HelpSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMyTour({
    key: '',
    surface: HelpSurface.Shop, // optional
    lang: '', // optional
    preview: '' // optional
});

console.log(result);
```

## help-my-search

Search articles and tours

```javascript
import { Client, HelpMy, HelpSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpMy = new HelpMy(client);

const result = await helpMy.helpMySearch({
    surface: HelpSurface.Shop, // optional
    lang: '', // optional
    q: '' // optional
});

console.log(result);
```
