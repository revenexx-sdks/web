# products.badges

## products-badge-assignments-list

List label assignments

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    badgeId: '', // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: true, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-badge-assignments-create

Create label assignment

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsCreate({
    badgeId: '',
    productId: '',
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: false, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badge-assignments-delete

Delete label assignment

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badge-assignments-get

Get label assignment

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsGet({
    id: ''
});

console.log(result);
```

## products-badge-assignments-update

Update label assignment

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgeAssignmentsUpdate({
    id: '',
    badgeId: '', // optional
    productId: '', // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: false, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-list

List labels

```javascript
import { Client, ProductsBadges, ProductsBadgesListTone, RuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    code: 'sale', // optional
    labels: '{}', // optional
    tone: ProductsBadgesListTone.Sale, // optional
    icon: 'tag-price-linear', // optional
    priority: 1, // optional
    rules: '{}', // optional
    ruleMatch: RuleMatch.All, // optional
    active: true, // optional
    externalId: 'SALE', // optional
    externalRefs: '{}', // optional
    metadata: '{}', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-badges-create

Create label

```javascript
import { Client, ProductsBadges, BadgesRuleMatch, BadgesTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesCreate({
    code: 'sale',
    active: true, // optional
    externalId: 'SALE', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    icon: 'tag-price-linear', // optional
    labels: {
        "de": "Aktion",
        "en": "Promotion"
    }, // optional
    metadata: {
        "do_not_export": true,
        "sync_owner": "erp-nightly"
    }, // optional
    priority: 10, // optional
    ruleMatch: BadgesRuleMatch.All, // optional
    rules: {
        "conditions": [
            {
                "field": "attribute:sale_flag",
                "operator": "eq",
                "value": true
            },
            {
                "field": "in_stock",
                "operator": "eq",
                "value": true
            }
        ]
    }, // optional
    tone: BadgesTone.Sale, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-recompute

Work out every label again

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesRecompute({
    cursor: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-resolve

Read the labels of many products

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesResolve({
    locale: 'de', // optional
    productIds: [], // optional
    skus: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-delete

Delete label

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-get

Get label

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesGet({
    id: ''
});

console.log(result);
```

## products-badges-update

Update label

```javascript
import { Client, ProductsBadges, BadgesRuleMatch, BadgesTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesUpdate({
    id: '',
    active: true, // optional
    code: 'sale', // optional
    externalId: 'SALE', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    icon: 'tag-price-linear', // optional
    labels: {
        "de": "Aktion",
        "en": "Promotion"
    }, // optional
    metadata: {
        "do_not_export": true,
        "sync_owner": "erp-nightly"
    }, // optional
    priority: 10, // optional
    ruleMatch: BadgesRuleMatch.All, // optional
    rules: {
        "conditions": [
            {
                "field": "attribute:sale_flag",
                "operator": "eq",
                "value": true
            },
            {
                "field": "in_stock",
                "operator": "eq",
                "value": true
            }
        ]
    }, // optional
    tone: BadgesTone.Sale, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-assign

Put a label on products

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesAssign({
    id: '',
    productIds: [], // optional
    replace: true, // optional
    skus: [], // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    whileInStock: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-rules-preview

Preview a label rule

```javascript
import { Client, ProductsBadges, BadgeRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesRulesPreview({
    id: '',
    conditions: [],
    ruleMatch: BadgeRuleMatch.All, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-badges-unassign

Take a label back from products

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesUnassign({
    id: '',
    productIds: [], // optional
    skus: [], // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-badges-list

List product labels

```javascript
import { Client, ProductsBadges, ProductsProductBadgesListSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsProductBadgesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    badgeId: '', // optional
    position: 1, // optional
    source: ProductsProductBadgesListSource.Rule, // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-product-badges-get

Get product label

```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsProductBadgesGet({
    id: ''
});

console.log(result);
```
