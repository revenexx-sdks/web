# procurement

## procurement-approval-rules-list

List ApprovalRule

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementApprovalRulesList({
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## procurement-approval-rules-create

Create a approval rule

```javascript
import { Client, Procurement, ApprovalRuleCreateRequestCondition, ApprovalRuleCreateRequestEffect, ApprovalRuleCreateRequestApproverType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementApprovalRulesCreate({
    condition: ApprovalRuleCreateRequestCondition.Always,
    effect: ApprovalRuleCreateRequestEffect.PendingOrder,
    name: '',
    active: true, // optional
    approverContactId: '', // optional
    approverRole: '', // optional
    approverType: ApprovalRuleCreateRequestApproverType.Contact, // optional
    conditionParameters: {}, // optional
    costCenterId: '', // optional
    effectParameters: {}, // optional
    metadata: {}, // optional
    sequence: 1, // optional
    showCondition: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-approval-rules-delete

Delete a approval rule

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementApprovalRulesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-approval-rules-get

Read one approval rule

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementApprovalRulesGet({
    id: ''
});

console.log(result);
```

## procurement-approval-rules-update

Update a approval rule

```javascript
import { Client, Procurement, ApprovalRuleUpdateRequestApproverType, ApprovalRuleUpdateRequestCondition, ApprovalRuleUpdateRequestEffect } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementApprovalRulesUpdate({
    id: '',
    active: true, // optional
    approverContactId: '', // optional
    approverRole: '', // optional
    approverType: ApprovalRuleUpdateRequestApproverType.Contact, // optional
    condition: ApprovalRuleUpdateRequestCondition.Always, // optional
    conditionParameters: {}, // optional
    costCenterId: '', // optional
    effect: ApprovalRuleUpdateRequestEffect.PendingOrder, // optional
    effectParameters: {}, // optional
    metadata: {}, // optional
    name: '', // optional
    sequence: 1, // optional
    showCondition: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-budget-releases-list

List BudgetRelease

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementBudgetReleasesList({
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## procurement-budget-releases-get

Read one budget release

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementBudgetReleasesGet({
    id: ''
});

console.log(result);
```

## procurement-budget-releases-retry

Retry giving back a cancelled order's budget — from pending or refused (409 otherwise)

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementBudgetReleasesRetry({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-budget-releases-settle

Settle a refused budget release by hand, with a note — the budget then stays booked for that order (administrator; 409 unless refused)

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementBudgetReleasesSettle({
    id: '',
    note: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-direct-orders-list

List DirectOrder

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementDirectOrdersList({
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## procurement-direct-orders-get

Read one direct order

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementDirectOrdersGet({
    id: ''
});

console.log(result);
```

## procurement-direct-orders-commit

Retry a direct order's budget commit from the movement recorded at submit — from commit_pending or commit_refused (409 otherwise)

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementDirectOrdersCommit({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-direct-orders-settle

Settle a refused budget commit by hand, with a note — the budget is then never booked for that order (administrator; 409 unless commit_refused)

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementDirectOrdersSettle({
    id: '',
    note: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-request-items-open

List the lines of open purchase requests that name a product

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsOpen({
    productId: '',
    status: 'pending,approved', // optional
    limit: 1, // optional
    offset: 1 // optional
});

console.log(result);
```

## procurement-pending-approvals-list

List PendingApproval

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPendingApprovalsList({
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## procurement-pending-approvals-get

Read one pending approval

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPendingApprovalsGet({
    id: ''
});

console.log(result);
```

## procurement-pending-approvals-approve

Approve one pending approval layer; unlocks the next, or approves the PR when all chains clear

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPendingApprovalsApprove({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-pending-approvals-decline

Decline one pending approval — terminates the whole purchase request and withdraws its budget

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPendingApprovalsDecline({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-request-events-list

List PurchaseRequestEvent

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestEventsList({
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## procurement-purchase-request-events-get

Read one purchase request outcome event

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestEventsGet({
    id: ''
});

console.log(result);
```

## procurement-purchase-request-items-list

List PurchaseRequestItem

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsList({
    limit: 1, // optional
    offset: 1, // optional
    order: '', // optional
    externalId: 'BANF-0004711' // optional
});

console.log(result);
```

## procurement-purchase-request-items-create

Create a purchase request item

```javascript
import { Client, Procurement, PurchaseRequestItemCreateRequestType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsCreate({
    name: '',
    purchaseRequestId: '',
    quantity: 9.99,
    configuration: {}, // optional
    costCenter: '', // optional
    externalId: 'BANF-0004711', // optional
    externalRefs: {
        "business-central": "BANF-0004711",
        "coupa": "REQ-88231"
    }, // optional
    lineTotal: 9.99, // optional
    metadata: {}, // optional
    position: 1, // optional
    positionText: '', // optional
    product: {}, // optional
    productId: '', // optional
    sku: '', // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Status": "Released"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-11-20T06:00:00Z', // optional
    taxAmount: 9.99, // optional
    taxRate: 9.99, // optional
    type: PurchaseRequestItemCreateRequestType.Product, // optional
    unit: '', // optional
    unitPrice: 9.99, // optional
    userData: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-request-items-delete

Delete a purchase request item

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-request-items-get

Read one purchase request item

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsGet({
    id: ''
});

console.log(result);
```

## procurement-purchase-request-items-update

Update a purchase request item

```javascript
import { Client, Procurement, PurchaseRequestItemUpdateRequestType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsUpdate({
    id: '',
    configuration: {}, // optional
    costCenter: '', // optional
    externalId: 'BANF-0004711', // optional
    externalRefs: {
        "business-central": "BANF-0004711",
        "coupa": "REQ-88231"
    }, // optional
    lineTotal: 9.99, // optional
    metadata: {}, // optional
    name: '', // optional
    position: 1, // optional
    positionText: '', // optional
    product: {}, // optional
    productId: '', // optional
    purchaseRequestId: '', // optional
    quantity: 9.99, // optional
    sku: '', // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Status": "Released"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-11-20T06:00:00Z', // optional
    taxAmount: 9.99, // optional
    taxRate: 9.99, // optional
    type: PurchaseRequestItemUpdateRequestType.Product, // optional
    unit: '', // optional
    unitPrice: 9.99, // optional
    userData: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-list

List PurchaseRequest

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsList({
    limit: 1, // optional
    offset: 1, // optional
    order: '', // optional
    externalId: 'BANF-0004711' // optional
});

console.log(result);
```

## procurement-purchase-requests-import

Import purchase-request corrections from a file — each row judged as PUT /procurement/purchase-requests/{id} judges it, with a dry run

```javascript
import { Client, Procurement, PurchaseRequestImportRequestUnmatched } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsImport({
    rows: [],
    dryRun: true, // optional
    unmatched: PurchaseRequestImportRequestUnmatched.Reject, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-delete

Delete a purchase request

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-get

Read one purchase request

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsGet({
    id: ''
});

console.log(result);
```

## procurement-purchase-requests-update

Update a purchase request

```javascript
import { Client, Procurement, PurchaseRequestUpdateRequestBudgetBasis } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsUpdate({
    id: '',
    billingAddress: {}, // optional
    budgetBasis: PurchaseRequestUpdateRequestBudgetBasis.Discounted, // optional
    buyer: {}, // optional
    cartId: '', // optional
    channelId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    customerOrderNumber: '', // optional
    discountIncludesZeroRated: true, // optional
    discounts: {}, // optional
    externalId: 'BANF-0004711', // optional
    externalRef: '', // optional
    externalRefs: {
        "business-central": "BANF-0004711",
        "coupa": "REQ-88231"
    }, // optional
    grandTotal: 9.99, // optional
    importedAt: '2026-01-01T12:00:00Z', // optional
    itemCount: 1, // optional
    metadata: {}, // optional
    number: '', // optional
    organizationId: '', // optional
    payment: {}, // optional
    senderCountry: 'DE', // optional
    shipping: {}, // optional
    shippingAddress: {}, // optional
    shippingTotal: 9.99, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Status": "Released"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-11-20T06:00:00Z', // optional
    subtotal: 9.99, // optional
    taxTotal: 9.99, // optional
    userData: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-approve

Super-approve — clear all outstanding approval layers at once and drive the PR to ordered

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsApprove({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-cancel

Cancel a pending purchase request (admin) and withdraw its budget

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsCancel({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-purchase-requests-order

Retry-safe approved→ordered: idempotently place the Order and confirm the budget

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsOrder({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-reconcile

Reconciliation sweep — complete stuck approved→ordered promotions, release orphaned budget reservations, record any outcome whose write failed, finish direct orders whose budget commit is owed, and retry budget releases of cancelled orders

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementReconcile({
    limit: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## procurement-submit

Authoritative checkout submit — evaluate approval rules and create a direct Order, a Purchase Request, or block (409)

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementSubmit({
    cartId: '',
    items: [],
    billingAddress: {}, // optional
    buyer: {}, // optional
    channelId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    customerOrderNumber: '', // optional
    externalRef: '', // optional
    metadata: {}, // optional
    organizationId: '', // optional
    payment: {}, // optional
    senderCountry: 'DE', // optional
    shipping: {}, // optional
    shippingAddress: {}, // optional
    userData: {}, // optional
    idempotencyKey: '', // optional
    charges: [], // optional
    surcharges: [] // optional
});

console.log(result);
```

## procurement-submit-cart

Check out by id — a stored cart, submitted as /procurement/submit does, or the calculation the orders app worked out for a buyer, ordered from that calculation or kept as a request

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementSubmitCart({
    cartId: '', // optional
    costCenterId: '', // optional
    customerOrderNumber: '', // optional
    idempotencyKey: '', // optional
    calculationId: '', // optional
    metadata: {}, // optional
    placedByRep: '', // optional
    userData: {} // optional
});

console.log(result);
```

## procurement-vocabularies-list

List the enums this app publishes, by name and title, without their values

```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementVocabulariesList();

console.log(result);
```

## procurement-vocabularies-get

Read one vocabulary — every permitted value in constraint order, with its title and badge tone; 404 for a name that is not one

```javascript
import { Client, Procurement, ProcurementVocabulariesGetName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementVocabulariesGet({
    name: ProcurementVocabulariesGetName.Approvalstatuses
});

console.log(result);
```
