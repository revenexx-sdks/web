# help.articles

## help-articles-list

List articles

```javascript
import { Client, HelpArticles, HelpAnchorsListSurface, HelpArticlesListStatus, HelpArticlesListAudience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesList({
    surface: HelpAnchorsListSurface.Shop, // optional
    status: HelpArticlesListStatus.Draft, // optional
    audience: HelpArticlesListAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-articles-create

Create an article

```javascript
import { Client, HelpArticles, HelpArticlesListAudience, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesCreate({
    key: '',
    title: {},
    audience: HelpArticlesListAudience.Everyone, // optional
    body: {}, // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: HelpAnchorsListSurface.Shop, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-articles-delete

Delete an article

```javascript
import { Client, HelpArticles } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-articles-get

Read one article

```javascript
import { Client, HelpArticles } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesGet({
    id: ''
});

console.log(result);
```

## help-articles-update

Change an article

```javascript
import { Client, HelpArticles, HelpArticlesListAudience, HelpAnchorsListSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesUpdate({
    id: '',
    audience: HelpArticlesListAudience.Everyone, // optional
    body: {}, // optional
    key: '', // optional
    keywords: [], // optional
    pages: [], // optional
    position: 1, // optional
    surface: HelpAnchorsListSurface.Shop, // optional
    title: {}, // optional
    tourKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-articles-archive

Archive an article

```javascript
import { Client, HelpArticles } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesArchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-articles-publish

Publish an article

```javascript
import { Client, HelpArticles } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpArticles = new HelpArticles(client);

const result = await helpArticles.helpArticlesPublish({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
