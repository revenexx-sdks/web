# classifications.mappings

## classifications-mappings-list

List own mappings

```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsListKind, ClassificationsMappingsListRelation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsList({
    id: '', // optional
    kind: ClassificationsMappingsListKind.Class, // optional
    fromSystem: '', // optional
    fromCode: '', // optional
    toSystem: '', // optional
    toCode: '', // optional
    relation: ClassificationsMappingsListRelation.Exact, // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## classifications-mappings-create

Map a code of one system to a code of another

```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsCreateKind, ClassificationsMappingsCreateRelation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsCreate({
    fromCode: 'EC000062',
    fromSystem: 'ETIM',
    toCode: '39111800',
    toSystem: 'UNSPSC',
    kind: ClassificationsMappingsCreateKind.Class, // optional
    note: '', // optional
    relation: ClassificationsMappingsCreateRelation.Exact, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-mappings-delete

Remove one of the own mappings

```javascript
import { Client, ClassificationsMappings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-mappings-get

Read one of the own mappings

```javascript
import { Client, ClassificationsMappings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsGet({
    id: ''
});

console.log(result);
```

## classifications-mappings-update

Change how a mapping relates

```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsUpdateRelation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsUpdate({
    id: '',
    note: '', // optional
    relation: ClassificationsMappingsUpdateRelation.Exact, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
