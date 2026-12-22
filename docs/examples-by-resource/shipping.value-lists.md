# shipping.value-lists

## shipping-service-levels-list

The service levels this tenant keeps

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsList({
    limit: 1, // optional
    offset: 1, // optional
    active: true // optional
});

console.log(result);
```

## shipping-service-levels-create

Add a service level

```javascript
import { Client, ShippingValueLists, ShippingServiceLevelCreateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsCreate({
    code: 'night_courier',
    title: 'Night courier',
    active: true, // optional
    description: 'When to pick this service level.', // optional
    descriptions: {
        "de": "Wann diese Option zu w\u00e4hlen ist.",
        "en": "When to pick this service level."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Night courier",
        "en": "Night courier"
    }, // optional
    position: 1, // optional
    tone: ShippingServiceLevelCreateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-service-levels-delete

Remove a service level no carrier uses

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-service-levels-get

Read one service level

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsGet({
    id: ''
});

console.log(result);
```

## shipping-service-levels-update

Rename a service level or move it in the order

```javascript
import { Client, ShippingValueLists, ShippingServiceLevelUpdateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsUpdate({
    id: '',
    active: true, // optional
    description: 'When to pick this service level.', // optional
    descriptions: {
        "de": "Wann diese Option zu w\u00e4hlen ist.",
        "en": "When to pick this service level."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Night courier",
        "en": "Night courier"
    }, // optional
    position: 1, // optional
    title: 'Night courier', // optional
    tone: ShippingServiceLevelUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-service-levels-make-default

Make this the default service level

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingServiceLevelsMakeDefault({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-vocabularies-list

List vocabularies

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingVocabulariesList();

console.log(result);
```

## shipping-vocabularies-get

Read one vocabulary

```javascript
import { Client, ShippingValueLists, ShippingVocabulariesGetName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingVocabulariesGet({
    name: ShippingVocabulariesGetName.Carrierstatuses
});

console.log(result);
```

## shipping-weight-units-list

The weight units this tenant quotes in

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsList({
    limit: 1, // optional
    offset: 1, // optional
    active: true // optional
});

console.log(result);
```

## shipping-weight-units-create

Add a weight unit

```javascript
import { Client, ShippingValueLists, ShippingWeightUnitCreateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsCreate({
    code: 't',
    factor: 1000,
    title: 'Tonne',
    active: true, // optional
    description: 'When to pick this weight unit.', // optional
    descriptions: {
        "de": "Wann diese Option zu w\u00e4hlen ist.",
        "en": "When to pick this weight unit."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Tonne",
        "en": "Tonne"
    }, // optional
    position: 1, // optional
    tone: ShippingWeightUnitCreateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-weight-units-delete

Remove a weight unit nothing quotes in

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-weight-units-get

Read one weight unit

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsGet({
    id: ''
});

console.log(result);
```

## shipping-weight-units-update

Rename a weight unit or correct its factor

```javascript
import { Client, ShippingValueLists, ShippingWeightUnitUpdateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsUpdate({
    id: '',
    active: true, // optional
    description: 'When to pick this weight unit.', // optional
    descriptions: {
        "de": "Wann diese Option zu w\u00e4hlen ist.",
        "en": "When to pick this weight unit."
    }, // optional
    factor: 1000, // optional
    isDefault: true, // optional
    labels: {
        "de": "Tonne",
        "en": "Tonne"
    }, // optional
    position: 1, // optional
    title: 'Tonne', // optional
    tone: ShippingWeightUnitUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-weight-units-make-base

Make this the base weight unit

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsMakeBase({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## shipping-weight-units-make-default

Make this the default weight unit

```javascript
import { Client, ShippingValueLists } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const shippingValueLists = new ShippingValueLists(client);

const result = await shippingValueLists.shippingWeightUnitsMakeDefault({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
