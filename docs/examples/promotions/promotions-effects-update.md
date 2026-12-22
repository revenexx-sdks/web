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
