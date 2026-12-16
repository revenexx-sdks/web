# journeys.templates

## journeys-templates-list

List the shipped flows

```javascript
import { Client, JourneysTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysTemplates = new JourneysTemplates(client);

const result = await journeysTemplates.journeysTemplatesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    code: '', // optional
    tier: '', // optional
    availability: '', // optional
    triggerKind: '', // optional
    position: '', // optional
    active: '' // optional
});

console.log(result);
```

## journeys-templates-defaults

Write the shipped templates if they are missing (deprecated, use ensure)

```javascript
import { Client, JourneysTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysTemplates = new JourneysTemplates(client);

const result = await journeysTemplates.journeysTemplatesDefaults({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-templates-ensure

Write the shipped templates if they are missing

```javascript
import { Client, JourneysTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysTemplates = new JourneysTemplates(client);

const result = await journeysTemplates.journeysTemplatesEnsure({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-templates-copy

Copy a template into a new draft journey

```javascript
import { Client, JourneysTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysTemplates = new JourneysTemplates(client);

const result = await journeysTemplates.journeysTemplatesCopy({
    code: '',
    campaignRef: '', // optional
    name: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## journeys-templates-get

Read one template

```javascript
import { Client, JourneysTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysTemplates = new JourneysTemplates(client);

const result = await journeysTemplates.journeysTemplatesGet({
    id: ''
});

console.log(result);
```
