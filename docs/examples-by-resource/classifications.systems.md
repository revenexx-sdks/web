# classifications.systems

## classifications-systems-classes

Search the classes of a standard, adapted for this tenant

```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsClasses({
    system: 'ETIM',
    q: 'leuchte', // optional
    parent: 'EG000017', // optional
    kind: 'class', // optional
    release: '10.0', // optional
    lang: 'de,en', // optional
    page: 1, // optional
    perPage: 1, // optional
    includeHidden: true // optional
});

console.log(result);
```

## classifications-systems-classes-batch

Read many classes of a standard at once, adapted, for an import

```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsClassesBatch({
    system: 'ETIM',
    codes: [], // optional
    includeHidden: true, // optional
    languages: [], // optional
    release: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-systems-class

Read one class with its features and allowed values, adapted

```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsClass({
    system: 'ETIM',
    classCode: 'EC000062',
    release: '10.0', // optional
    lang: 'de,en', // optional
    includeHidden: true // optional
});

console.log(result);
```

## classifications-systems-values

Search the values a class allows for one feature

```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsValues({
    system: 'ETIM',
    classCode: 'EC000062',
    featureCode: 'EF000007',
    q: 'rot', // optional
    limit: 1, // optional
    offset: 1, // optional
    release: '10.0', // optional
    lang: 'de,en', // optional
    includeHidden: true // optional
});

console.log(result);
```

## classifications-systems-options

Offer the codes of a standard as choices, searched by code or name

```javascript
import { Client, ClassificationsSystems, ClassificationsSystemsOptionsKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsOptions({
    system: 'ETIM',
    kind: ClassificationsSystemsOptionsKind.Class, // optional
    q: 'leuchte', // optional
    class: 'EC000062', // optional
    feature: 'EF000007', // optional
    limit: 1, // optional
    lang: 'de,en' // optional
});

console.log(result);
```

## classifications-systems-resolve

Resolve many codes of a standard at once, and record them in the lookup table

```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsResolve({
    system: 'ETIM',
    classes: [], // optional
    features: [], // optional
    languages: [], // optional
    release: '', // optional
    units: [], // optional
    values: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
