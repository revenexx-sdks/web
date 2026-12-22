# products

## products-list

List products

```javascript
import { Client, Products, ProductsTrashed, ProductsKind, ProductsListStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    trashed: ProductsTrashed.Only, // optional
    id: '', // optional
    sku: 'ACME-4711-BLK', // optional
    kind: ProductsKind.Simple, // optional
    parentId: '', // optional
    familyId: '', // optional
    familyVariantId: '', // optional
    manufacturerId: '', // optional
    enabled: true, // optional
    status: ProductsListStatus.Draft, // optional
    statusChangedAt: '2026-01-01T12:00:00Z', // optional
    channelRelease: '{}', // optional
    channels: '{webshop-de,punchout}', // optional
    taxClass: 'standard', // optional
    baseValues: '{}', // optional
    attributeValues: '{}', // optional
    label: 'Akku-Bohrschrauber 18V', // optional
    quantifiedAssociations: '{}', // optional
    completeness: '{}', // optional
    manufacturerGpsrComplete: true, // optional
    thumbnail: 'acme/products/S1230020C1TI25_front.jpg', // optional
    classificationPending: true, // optional
    highlightAttributes: '[]', // optional
    externalId: 'ART-4711', // optional
    externalRefs: '{}', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    sourceData: '{}', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: 'merchant@example.com', // optional
    deletedById: '283746592837465012', // optional
    trashBatch: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '\'S1230020C1TI25\' still has stock at 2 location(s)' // optional
});

console.log(result);
```

## products-create

Create product

```javascript
import { Client, Products, ProductsKind, ProductsStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsCreate({
    sku: 'ACME-4711-BLK',
    attributeValues: {
        "channel_locale_specific": {
            "b2b": {
                "de": {
                    "description": "Staffelpreise auf Anfrage."
                }
            }
        },
        "channel_specific": {
            "b2b": {
                "minimum_order_quantity": 6
            }
        },
        "common": {
            "colour": "black",
            "manufacturer_aid": "4711-BLK",
            "net_weight": 2.4
        },
        "locale_specific": {
            "de": {
                "description": "B\u00fcrstenloser Motor, 2 Akkus im Set.",
                "name": "Akku-Bohrschrauber 18V"
            },
            "en": {
                "name": "18V cordless drill"
            }
        }
    }, // optional
    baseValues: {
        "country_of_origin": "DE",
        "customs_tariff_number": "82055980",
        "gtin": "4012345000009",
        "min_order_quantity": 10,
        "order_interval": 5,
        "unit": "piece"
    }, // optional
    categoryId: '', // optional
    channelRelease: {
        "marketplace": "in_review",
        "webshop-de": "released"
    }, // optional
    channels: ["webshop-de","punchout"], // optional
    copyFrom: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: 'merchant@example.com', // optional
    deletedById: '283746592837465012', // optional
    enabled: true, // optional
    externalId: 'ART-4711', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    familyId: '', // optional
    familyVariantId: '', // optional
    highlightAttributes: [
        "etim_ef000227",
        "etim_ef000008"
    ], // optional
    kind: ProductsKind.Simple, // optional
    manufacturerId: '', // optional
    name: 'Akku-Bohrschrauber 18V', // optional
    parentId: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '\'S1230020C1TI25\' still has stock at 2 location(s)', // optional
    quantifiedAssociations: {
        "PRODUCT_SET": {
            "product_models": [],
            "products": [
                {
                    "identifier": "ACME-4711-CASTER",
                    "quantity": 4
                }
            ]
        }
    }, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "BMECAT_GROUP": "EL-4711"
        },
        "system": "pim"
    }, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    status: ProductsStatus.Draft, // optional
    taxClass: 'standard', // optional
    trashBatch: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-batch

Resolve many products at once

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsBatch({
    badges: true, // optional
    full: true, // optional
    ids: [], // optional
    skus: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-classification-summary

How classified the assortment is

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationSummary({
    below: 1, // optional
    top: 1 // optional
});

console.log(result);
```

## products-classification-values-resolve

Resolve classification values for an import

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationValuesResolve({
    items: [],
    correlationId: 'job-7f3c:4', // optional
    createAttributes: true, // optional
    createOwnFeatures: true, // optional
    language: 'deu', // optional
    languages: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-classification-values-settle

Settle classification values stored unverified

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationValuesSettle({
    cursor: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-grid

Browse the product grid

```javascript
import { Client, Products, ProductsKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsGrid({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    q: 'cordless drill', // optional
    kind: ProductsKind.Simple, // optional
    enabled: true, // optional
    familyId: '' // optional
});

console.log(result);
```

## products-highlights-assign

Set the highlights of many products from feature labels

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsHighlightsAssign({
    rows: [],
    clearEmpty: true, // optional
    dryRun: true, // optional
    prefer: {
        "farbe": "etim_ef000007"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-labels

Resolve product display names

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsLabels({
    channel: 'shop', // optional
    ids: [], // optional
    skus: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-associations-list

List product associations

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductAssociationsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    associationTypeId: '', // optional
    targetProductId: '', // optional
    quantity: 9.99, // optional
    position: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-product-associations-create

Create product association

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductAssociationsCreate({
    associationTypeId: '',
    productId: '',
    targetProductId: '',
    position: 1, // optional
    quantity: 4, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-associations-delete

Delete product association

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductAssociationsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-associations-get

Get product association

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductAssociationsGet({
    id: ''
});

console.log(result);
```

## products-product-associations-update

Update product association

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductAssociationsUpdate({
    id: '',
    associationTypeId: '', // optional
    position: 1, // optional
    productId: '', // optional
    quantity: 4, // optional
    targetProductId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-classifications-list

List product classifications

```javascript
import { Client, Products, ProductsProductClassificationsListSource, ProductsProductClassificationsListCheckState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    productId: '', // optional
    system: 'ETIM', // optional
    release: '10.0', // optional
    classCode: 'EC000062', // optional
    source: ProductsProductClassificationsListSource.Import, // optional
    checkState: ProductsProductClassificationsListCheckState.Verified, // optional
    completeness: '{}', // optional
    position: 1, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-product-classifications-create

Create product classification

```javascript
import { Client, Products, ProductClassificationsSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsCreate({
    classCode: 'EC000062',
    productId: '',
    system: 'ETIM',
    position: 1, // optional
    release: '10.0', // optional
    source: ProductClassificationsSource.Import, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-classifications-delete

Delete product classification

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-product-classifications-get

Get product classification

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsGet({
    id: ''
});

console.log(result);
```

## products-product-classifications-update

Update product classification

```javascript
import { Client, Products, ProductClassificationsSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsProductClassificationsUpdate({
    id: '',
    classCode: 'EC000062', // optional
    position: 1, // optional
    productId: '', // optional
    release: '10.0', // optional
    source: ProductClassificationsSource.Import, // optional
    system: 'ETIM', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-release-migration

Release the enabled drafts from before the release status, once

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsReleaseMigration({
    cursor: '', // optional
    dryRun: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-setup

Read the setup checklist

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsSetup();

console.log(result);
```

## products-setup-unmark

Remove the hand mark from a setup step

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsSetupUnmark({
    key: 'release',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-setup-mark

Mark a setup step done by hand

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsSetupMark({
    key: 'release',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-tax-classes-usage

Count the products using a tax class

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTaxClassesUsage({
    code: 'reduced'
});

console.log(result);
```

## products-text-mappings-list

List text mappings

```javascript
import { Client, Products, ProductsTextMappingsListApplyState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    system: 'ETIM', // optional
    feature: 'EF000007', // optional
    attributeCode: 'etim_ef000007', // optional
    locale: 'de', // optional
    text: 'Anthrazit', // optional
    textKey: 'anthrazit', // optional
    valueCode: 'EV000154', // optional
    featureLabel: '{}', // optional
    valueLabel: '{}', // optional
    applyState: ProductsTextMappingsListApplyState.Pending, // optional
    applyCursor: '', // optional
    appliedProducts: 1, // optional
    appliedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## products-text-mappings-create

Create text mapping

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsCreate({
    feature: 'EF000007',
    system: 'ETIM',
    text: 'Anthrazit',
    valueCode: 'EV000154',
    locale: 'de', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-text-mappings-delete

Delete text mapping

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-text-mappings-get

Get text mapping

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsGet({
    id: ''
});

console.log(result);
```

## products-text-mappings-update

Update text mapping

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsUpdate({
    id: '',
    feature: 'EF000007', // optional
    locale: 'de', // optional
    system: 'ETIM', // optional
    text: 'Anthrazit', // optional
    valueCode: 'EV000154', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-text-mappings-apply

Go on applying a text mapping

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsApply({
    id: '',
    restart: false, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-thumbnails-refresh

Store the thumbnail of every product again

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsThumbnailsRefresh({
    cursor: '', // optional
    dryRun: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-empty-trash

Empty the trash of products

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-vocabularies-list

List vocabularies

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsVocabulariesList();

console.log(result);
```

## products-vocabularies-get

Get vocabulary

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsVocabulariesGet({
    name: 'product-kinds'
});

console.log(result);
```

## products-delete

Move product to the trash, or delete it for good

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-get

Get product

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsGet({
    id: ''
});

console.log(result);
```

## products-update

Update product

```javascript
import { Client, Products, ProductsKind, ProductsStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsUpdate({
    id: '',
    attributeValues: {
        "channel_locale_specific": {
            "b2b": {
                "de": {
                    "description": "Staffelpreise auf Anfrage."
                }
            }
        },
        "channel_specific": {
            "b2b": {
                "minimum_order_quantity": 6
            }
        },
        "common": {
            "colour": "black",
            "manufacturer_aid": "4711-BLK",
            "net_weight": 2.4
        },
        "locale_specific": {
            "de": {
                "description": "B\u00fcrstenloser Motor, 2 Akkus im Set.",
                "name": "Akku-Bohrschrauber 18V"
            },
            "en": {
                "name": "18V cordless drill"
            }
        }
    }, // optional
    baseValues: {
        "country_of_origin": "DE",
        "customs_tariff_number": "82055980",
        "gtin": "4012345000009",
        "min_order_quantity": 10,
        "order_interval": 5,
        "unit": "piece"
    }, // optional
    channelRelease: {
        "marketplace": "in_review",
        "webshop-de": "released"
    }, // optional
    channels: ["webshop-de","punchout"], // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: 'merchant@example.com', // optional
    deletedById: '283746592837465012', // optional
    enabled: true, // optional
    externalId: 'ART-4711', // optional
    externalRefs: {
        "entitys": "4711",
        "gtin": "4012345000009"
    }, // optional
    familyId: '', // optional
    familyVariantId: '', // optional
    highlightAttributes: [
        "etim_ef000227",
        "etim_ef000008"
    ], // optional
    kind: ProductsKind.Simple, // optional
    manufacturerId: '', // optional
    parentId: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '\'S1230020C1TI25\' still has stock at 2 location(s)', // optional
    quantifiedAssociations: {
        "PRODUCT_SET": {
            "product_models": [],
            "products": [
                {
                    "identifier": "ACME-4711-CASTER",
                    "quantity": 4
                }
            ]
        }
    }, // optional
    sku: 'ACME-4711-BLK', // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "BMECAT_GROUP": "EL-4711"
        },
        "system": "pim"
    }, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    status: ProductsStatus.Draft, // optional
    taxClass: 'standard', // optional
    trashBatch: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-attribute-set

Set one attribute value on a product

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsAttributeSet({
    id: '',
    attribute: 'material',
    value: 'Edelstahl',
    locale: 'de', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-channels-assign

Assign sales channels to a product

```javascript
import { Client, Products, ProductChannelsAssignRequestMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsChannelsAssign({
    id: '',
    channels: ["webshop-de","punchout"],
    mode: ProductChannelsAssignRequestMode.Add, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-classification-change

Change a product's class

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationChange({
    id: '',
    classCode: 'EC000062',
    system: 'ETIM',
    release: '10.0', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-classification-form

A product's class as a form

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationForm({
    id: '',
    system: 'ETIM'
});

console.log(result);
```

## products-classification-suggestions

Suggest classes for a product

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationSuggestions({
    id: '',
    system: 'ETIM',
    limit: 1, // optional
    lang: 'de,en' // optional
});

console.log(result);
```

## products-classification-values-write

Save feature values of a product

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsClassificationValuesWrite({
    id: '',
    system: 'ETIM',
    classCode: 'EC000062', // optional
    feature: 'EF000007', // optional
    value: '35 mm', // optional
    valueCode: 'EV000080', // optional
    values: {
        "EF000007": "rot",
        "EF000008": "35 mm"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-completeness

Compute product completeness

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsCompleteness({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-copy

Copy a product

```javascript
import { Client, Products, ProductCopyRequestParts } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsCopy({
    id: '',
    sku: 'ACME-4712-BLK',
    parts: [ProductCopyRequestParts.Attributes, ProductCopyRequestParts.Images], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-family-assign

Assign a family to a product

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsFamilyAssign({
    id: '',
    familyCode: '', // optional
    familyId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-highlight-options

What a product's own highlights can be picked from

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsHighlightOptions({
    id: ''
});

console.log(result);
```

## products-image-alt-set

Set one product image's alt text in one language

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsImageAltSet({
    id: '',
    alt: 'Karteikarten A6, Vorderseite',
    image: 'S1_front',
    locale: 'de',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-manufacturer-assign

Link a product to a manufacturer

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsManufacturerAssign({
    id: '',
    manufacturerId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## products-restore

Restore product from the trash

```javascript
import { Client, Products } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
