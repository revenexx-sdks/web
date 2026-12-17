# classifications.custom-classes

## classifications-custom-classes-list

List own classes

```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesList({
    id: '', // optional
    system: '', // optional
    code: '', // optional
    parentCode: '', // optional
    kind: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## classifications-custom-classes-create

Add an own class inside a standard

```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesCreate({
    code: 'X-LAMP-01',
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    parentCode: 'EG000017',
    system: 'ETIM',
    definitions: {}, // optional
    kind: 'class', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-custom-classes-delete

Remove one of the own classes

```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-custom-classes-get

Read one of the own classes

```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesGet({
    id: ''
});

console.log(result);
```

## classifications-custom-classes-update

Change an own class

```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesUpdate({
    id: '',
    definitions: {}, // optional
    kind: '', // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    parentCode: '', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
