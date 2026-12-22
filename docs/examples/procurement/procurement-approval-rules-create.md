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
