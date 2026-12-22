# classifications.custom-features

## classifications-custom-features-list

List own features

```javascript
import { Client, ClassificationsCustomFeatures, ClassificationsCustomFeaturesListDataType, ClassificationsCustomFeaturesListOrigin } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesList({
    id: '', // optional
    system: '', // optional
    classCode: '', // optional
    code: '', // optional
    dataType: ClassificationsCustomFeaturesListDataType.Select, // optional
    unit: '', // optional
    unitSymbol: '', // optional
    origin: ClassificationsCustomFeaturesListOrigin.Own, // optional
    sort: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## classifications-custom-features-create

Add an own feature to a class

```javascript
import { Client, ClassificationsCustomFeatures, ClassificationsCustomFeaturesCreateDataType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesCreate({
    classCode: 'EC000062',
    code: 'X-FINISH',
    system: 'ETIM',
    allowedValues: [], // optional
    dataType: ClassificationsCustomFeaturesCreateDataType.Select, // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    sort: 1, // optional
    unit: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-custom-features-batch

Add many own features at once

```javascript
import { Client, ClassificationsCustomFeatures } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesBatch({
    items: [],
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-custom-features-delete

Remove one of the own features

```javascript
import { Client, ClassificationsCustomFeatures } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-custom-features-get

Read one of the own features

```javascript
import { Client, ClassificationsCustomFeatures } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesGet({
    id: ''
});

console.log(result);
```

## classifications-custom-features-update

Change an own feature

```javascript
import { Client, ClassificationsCustomFeatures, ClassificationsCustomFeaturesUpdateDataType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomFeatures = new ClassificationsCustomFeatures(client);

const result = await classificationsCustomFeatures.classificationsCustomFeaturesUpdate({
    id: '',
    allowedValues: [], // optional
    dataType: ClassificationsCustomFeaturesUpdateDataType.Select, // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    sort: 1, // optional
    unit: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
