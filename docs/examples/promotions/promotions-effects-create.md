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
