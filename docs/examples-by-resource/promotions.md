# promotions

## promotions-bundles-list

List bundles

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsBundlesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    promotionId: '', // optional
    name: '', // optional
    unitsRequired: '', // optional
    maxPerCart: '', // optional
    allocation: '' // optional
});

console.log(result);
```

## promotions-bundles-create

Define a bundle

```javascript
import { Client, Promotions, PromotionBundleWriteAllocation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsBundlesCreate({
    name: '',
    promotionId: '',
    allocation: PromotionBundleWriteAllocation.BestForBuyer, // optional
    maxPerCart: 1, // optional
    selectors: null, // optional
    unitsRequired: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-bundles-delete

Remove a bundle

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsBundlesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-bundles-get

Read one bundle

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsBundlesGet({
    id: ''
});

console.log(result);
```

## promotions-bundles-update

Correct a bundle

```javascript
import { Client, Promotions, PromotionBundlePatchAllocation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsBundlesUpdate({
    id: '',
    allocation: PromotionBundlePatchAllocation.BestForBuyer, // optional
    maxPerCart: 1, // optional
    name: '', // optional
    promotionId: '', // optional
    selectors: null, // optional
    unitsRequired: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-conditions-list

List conditions

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    promotionId: '', // optional
    parentId: '', // optional
    kind: '', // optional
    matchMode: '', // optional
    negate: '', // optional
    subject: '', // optional
    comparison: '', // optional
    rightSubject: '', // optional
    summary: '', // optional
    position: '' // optional
});

console.log(result);
```

## promotions-conditions-create

Add a condition

```javascript
import { Client, Promotions, PromotionConditionWriteKind, PromotionConditionWriteMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsCreate({
    promotionId: '',
    addend: 9.99, // optional
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    factor: 9.99, // optional
    kind: PromotionConditionWriteKind.Group, // optional
    matchMode: PromotionConditionWriteMatchMode.All, // optional
    negate: true, // optional
    parentId: '', // optional
    position: 1, // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-conditions-validate

Check one condition without saving it

```javascript
import { Client, Promotions, ConditionValidateRequestKind, ConditionValidateRequestMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsValidate({
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    depth: 1, // optional
    kind: ConditionValidateRequestKind.Group, // optional
    matchMode: ConditionValidateRequestMatchMode.All, // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-conditions-delete

Remove a condition

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-conditions-get

Read one condition

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsGet({
    id: ''
});

console.log(result);
```

## promotions-conditions-update

Correct a condition

```javascript
import { Client, Promotions, PromotionConditionPatchKind, PromotionConditionPatchMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsUpdate({
    id: '',
    addend: 9.99, // optional
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    factor: 9.99, // optional
    kind: PromotionConditionPatchKind.Group, // optional
    matchMode: PromotionConditionPatchMatchMode.All, // optional
    negate: true, // optional
    parentId: '', // optional
    position: 1, // optional
    promotionId: '', // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-custom-effect-types-list

List registered effect types

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    name: '', // optional
    shapeVersion: '', // optional
    carriesAmount: '', // optional
    active: '' // optional
});

console.log(result);
```

## promotions-custom-effect-types-create

Register an effect type

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesCreate({
    name: '',
    active: true, // optional
    carriesAmount: true, // optional
    description: null, // optional
    metadata: null, // optional
    payloadShape: null, // optional
    title: null, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-custom-effect-types-delete

Delete an effect type nothing uses

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-custom-effect-types-get

Read one effect type

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesGet({
    id: ''
});

console.log(result);
```

## promotions-custom-effect-types-update

Change an effect type

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesUpdate({
    id: '',
    active: true, // optional
    carriesAmount: true, // optional
    description: null, // optional
    metadata: null, // optional
    name: '', // optional
    payloadShape: null, // optional
    title: null, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-effects-list

List effects

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEffectsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    promotionId: '', // optional
    position: '', // optional
    kind: '', // optional
    valueType: '', // optional
    targetScope: '', // optional
    bundleId: '', // optional
    unitChoice: '', // optional
    unitPosition: '', // optional
    spread: '', // optional
    freeItemQuantity: '', // optional
    requiresChoice: '' // optional
});

console.log(result);
```

## promotions-effects-create

Add an effect

```javascript
import { Client, Promotions, PromotionEffectWriteKind, PromotionEffectWriteTargetScope, PromotionEffectWriteUnitChoice, PromotionEffectWriteValueType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEffectsCreate({
    promotionId: '',
    amount: 9.99, // optional
    appliesTo: null, // optional
    bundleId: '', // optional
    customPayload: null, // optional
    customShapeVersion: 1, // optional
    customTypeId: '', // optional
    freeItemQuantity: 1, // optional
    freeItems: null, // optional
    kind: PromotionEffectWriteKind.Discount, // optional
    maxDiscount: 9.99, // optional
    message: null, // optional
    metadata: null, // optional
    position: 1, // optional
    requiresChoice: true, // optional
    spread: true, // optional
    targetScope: PromotionEffectWriteTargetScope.UnitPrice, // optional
    unitChoice: PromotionEffectWriteUnitChoice.Cheapest, // optional
    unitPosition: 1, // optional
    valueType: PromotionEffectWriteValueType.Percentage, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-effects-delete

Remove an effect

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEffectsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-effects-get

Read one effect

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEffectsGet({
    id: ''
});

console.log(result);
```

## promotions-effects-update

Correct an effect

```javascript
import { Client, Promotions, PromotionEffectPatchKind, PromotionEffectPatchTargetScope, PromotionEffectPatchUnitChoice, PromotionEffectPatchValueType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEffectsUpdate({
    id: '',
    amount: 9.99, // optional
    appliesTo: null, // optional
    bundleId: '', // optional
    customPayload: null, // optional
    customShapeVersion: 1, // optional
    customTypeId: '', // optional
    freeItemQuantity: 1, // optional
    freeItems: null, // optional
    kind: PromotionEffectPatchKind.Discount, // optional
    maxDiscount: 9.99, // optional
    message: null, // optional
    metadata: null, // optional
    position: 1, // optional
    promotionId: '', // optional
    requiresChoice: true, // optional
    spread: true, // optional
    targetScope: PromotionEffectPatchTargetScope.UnitPrice, // optional
    unitChoice: PromotionEffectPatchUnitChoice.Cheapest, // optional
    unitPosition: 1, // optional
    valueType: PromotionEffectPatchValueType.Percentage, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-groups-list

List stacking groups

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    code: '', // optional
    name: '', // optional
    mode: '', // optional
    parentId: '', // optional
    position: '', // optional
    active: '' // optional
});

console.log(result);
```

## promotions-groups-create

Create a stacking group

```javascript
import { Client, Promotions, StackingGroupWriteMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsCreate({
    code: '',
    name: '',
    active: true, // optional
    labels: null, // optional
    metadata: null, // optional
    mode: StackingGroupWriteMode.Stack, // optional
    parentId: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-groups-delete

Delete a stacking group

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-groups-get

Read one stacking group

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsGet({
    id: ''
});

console.log(result);
```

## promotions-groups-update

Correct a stacking group

```javascript
import { Client, Promotions, StackingGroupPatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: null, // optional
    metadata: null, // optional
    mode: StackingGroupPatchMode.Stack, // optional
    name: '', // optional
    parentId: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-list

List promotions

```javascript
import { Client, Promotions, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    runningFrom: '2026-11-01', // optional
    runningTo: '2026-11-30', // optional
    id: '', // optional
    code: '', // optional
    name: '', // optional
    description: '', // optional
    reach: '', // optional
    status: '', // optional
    effectiveState: '', // optional
    priority: '', // optional
    exclusive: '', // optional
    groupId: '', // optional
    searchBestCombination: '', // optional
    conditionMatch: '', // optional
    campaignRef: '' // optional
});

console.log(result);
```

## promotions-create

Write a promotion down

```javascript
import { Client, Promotions, PromotionWriteConditionMatch, PromotionWriteReach, PromotionWriteRecurrenceKind, PromotionWriteReturnBehaviour, PromotionWriteStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCreate({
    name: '',
    audienceChannels: null, // optional
    audienceRoles: null, // optional
    audienceSegments: null, // optional
    budgetDiscount: 9.99, // optional
    budgetRedemptions: 1, // optional
    campaignRef: '', // optional
    channelId: '', // optional
    code: '', // optional
    conditionMatch: PromotionWriteConditionMatch.All, // optional
    currency: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: '', // optional
    deletedById: '', // optional
    description: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    exclusive: true, // optional
    groupId: '', // optional
    labelId: '', // optional
    labels: null, // optional
    limitPerContact: 1, // optional
    limitPerOrganization: 1, // optional
    metadata: null, // optional
    priority: 1, // optional
    productIds: null, // optional
    productSkus: null, // optional
    productSync: null, // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '', // optional
    reach: PromotionWriteReach.Automatic, // optional
    recurrenceDays: null, // optional
    recurrenceFrom: '', // optional
    recurrenceKind: PromotionWriteRecurrenceKind.None, // optional
    recurrenceUntil: '', // optional
    recurrenceWeekdays: null, // optional
    returnBehaviour: PromotionWriteReturnBehaviour.ReverseProportionally, // optional
    searchBestCombination: true, // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    status: PromotionWriteStatus.Draft, // optional
    tags: null, // optional
    template: '', // optional
    timezone: '', // optional
    trashBatch: '', // optional
    whileInStock: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-overlap-check

Say whether a promotion is running that a new one would meet

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsOverlapCheck();

console.log(result);
```

## promotions-empty-trash

Empty the promotion trash, deleting each one for good

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-purge

Delete the promotions that outlived the trash retention

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-delete

Move a promotion to the trash, or delete one in the trash for good

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-get

Read one promotion

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGet({
    id: ''
});

console.log(result);
```

## promotions-update

Correct a promotion

```javascript
import { Client, Promotions, PromotionPatchConditionMatch, PromotionPatchReach, PromotionPatchRecurrenceKind, PromotionPatchReturnBehaviour, PromotionPatchStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsUpdate({
    id: '',
    audienceChannels: null, // optional
    audienceRoles: null, // optional
    audienceSegments: null, // optional
    budgetDiscount: 9.99, // optional
    budgetRedemptions: 1, // optional
    campaignRef: '', // optional
    channelId: '', // optional
    code: '', // optional
    conditionMatch: PromotionPatchConditionMatch.All, // optional
    currency: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    deletedBy: '', // optional
    deletedById: '', // optional
    description: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    exclusive: true, // optional
    groupId: '', // optional
    labelId: '', // optional
    labels: null, // optional
    limitPerContact: 1, // optional
    limitPerOrganization: 1, // optional
    metadata: null, // optional
    name: '', // optional
    priority: 1, // optional
    productIds: null, // optional
    productSkus: null, // optional
    productSync: null, // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: '', // optional
    reach: PromotionPatchReach.Automatic, // optional
    recurrenceDays: null, // optional
    recurrenceFrom: '', // optional
    recurrenceKind: PromotionPatchRecurrenceKind.None, // optional
    recurrenceUntil: '', // optional
    recurrenceWeekdays: null, // optional
    returnBehaviour: PromotionPatchReturnBehaviour.ReverseProportionally, // optional
    searchBestCombination: true, // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    status: PromotionPatchStatus.Draft, // optional
    tags: null, // optional
    template: '', // optional
    timezone: '', // optional
    trashBatch: '', // optional
    whileInStock: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-conditions

Read a promotion condition tree, assembled

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditions({
    id: ''
});

console.log(result);
```

## promotions-conditions-check

Check a promotion condition tree before it is relied on

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsCheck({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-copy

Copy a promotion as a draft under a new code

```javascript
import { Client, Promotions, PromotionCopyRequestParts } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCopy({
    id: '',
    code: '',
    parts: [PromotionCopyRequestParts.Conditions], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-end

End a promotion now or at a date

```javascript
import { Client, Promotions, PromotionEndRequestWhen } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsEnd({
    id: '',
    at: '2026-01-01T12:00:00Z', // optional
    honourReservations: true, // optional
    when: PromotionEndRequestWhen.Now, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-overlaps

List the live promotions this one can meet in one cart

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsOverlaps({
    id: ''
});

console.log(result);
```

## promotions-overview

Say what a promotion does and how it stands

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsOverview({
    id: ''
});

console.log(result);
```

## promotions-restore

Bring a promotion back out of the trash

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## promotions-state

Report what a promotion is right now

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsState({
    id: ''
});

console.log(result);
```

## promotions-timeline

Read the redemptions of a promotion per day

```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsTimeline({
    id: ''
});

console.log(result);
```

## promotions-sales-list

List the running and coming promotions, as a sales user reads them

```javascript
import { Client, Promotions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsSalesList({
    state: 'running', // optional
    organizationId: '', // optional
    lang: Lang.De // optional
});

console.log(result);
```

## promotions-sales-customers

List the customers of a sales user's book a promotion fits and who have not used it

```javascript
import { Client, Promotions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsSalesCustomers({
    id: '',
    lang: Lang.De // optional
});

console.log(result);
```

## promotions-summary

Read this app's part of the marketing start page

```javascript
import { Client, Promotions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
