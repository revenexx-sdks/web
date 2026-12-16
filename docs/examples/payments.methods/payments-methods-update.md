```javascript
import { Client, PaymentsMethods, PaymentFeeType, PaymentMethodKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsMethods = new PaymentsMethods(client);

const result = await paymentsMethods.paymentsMethodsUpdate({
    id: '',
    code: 'invoice', // optional
    countries: ["DE","AT"], // optional
    description: 'Pay within 14 days of the invoice date.', // optional
    descriptions: {
        "en": "Pay within 30 days of the invoice date."
    }, // optional
    enabled: true, // optional
    feeAmount: 2.5, // optional
    feeCurrency: 'EUR', // optional
    feeType: PaymentFeeType.None, // optional
    kind: PaymentMethodKind.SelfManaged, // optional
    labels: {
        "en": "Invoice (30 days)"
    }, // optional
    maxOrderValue: 2500, // optional
    metadata: {
        "erp_payment_key": "ZTRM01"
    }, // optional
    minOrderValue: 10, // optional
    name: 'Invoice', // optional
    position: 0, // optional
    provider: 'stripe', // optional
    providerMethod: 'card', // optional
    segments: ["rechnungskauf"], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
