```javascript
import { Client, Orders, OrderStatus, OrderPaymentStatus, OrderFulfillmentStatus, OrderCancellationKind, OrderCheckoutStep } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orders = new Orders(client);

const result = await orders.ordersList({
    id: '', // optional
    number: 'ORD-000123', // optional
    customerOrderNumber: 'PO-2026-0042', // optional
    externalRef: 'ERP-4711', // optional
    acknowledgedAt: '2026-01-01T12:00:00Z', // optional
    cartId: '', // optional
    contactId: '', // optional
    organizationId: '', // optional
    channelId: '', // optional
    currency: 'EUR', // optional
    status: OrderStatus.Pending, // optional
    paymentStatus: OrderPaymentStatus.Open, // optional
    fulfillmentStatus: OrderFulfillmentStatus.Unfulfilled, // optional
    onHold: true, // optional
    holdReason: 'Credit check pending', // optional
    itemCount: 3, // optional
    lineCount: 2, // optional
    subtotal: 149.7, // optional
    discountTotal: 7.85, // optional
    shippingTotal: 5.9, // optional
    shippingTaxRate: 19, // optional
    shippingTaxAmount: 1.12, // optional
    paymentFeeAmount: 2.5, // optional
    paymentFeeTaxRate: 19, // optional
    paymentFeeTaxAmount: 0.48, // optional
    taxTotal: 29.56, // optional
    grandTotal: 185.16, // optional
    placedAt: '2026-01-01T12:00:00Z', // optional
    placedOn: '2026-01-01', // optional
    completedAt: '2026-01-01T12:00:00Z', // optional
    cancelledAt: '2026-01-01T12:00:00Z', // optional
    cancellationKind: OrderCancellationKind.Cancellation, // optional
    cancelledBy: '66666666-6666-4666-8666-666666666666', // optional
    cancellationReason: 'Over the quarterly budget', // optional
    externalId: 'SO-004711', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    requestedDeliveryDate: '2026-01-01', // optional
    utmCampaign: 'herbst-2026', // optional
    campaignRef: '', // optional
    placedByRep: 'VK-04711', // optional
    placedByRepName: 'Anna Berger', // optional
    placedByRepExternalId: '4711', // optional
    importedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    surchargeTotal: 1.5, // optional
    surchargeTaxAmount: 0.285, // optional
    chargeTotal: 0.04, // optional
    chargeTaxAmount: 0.0076, // optional
    chargeShownTotal: 0, // optional
    checkoutKey: 'cart:4d7e0f0a-0000-4000-8000-000000000001:9f2c1b7e', // optional
    checkoutStep: OrderCheckoutStep.Writing, // optional
    checkoutStepAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
