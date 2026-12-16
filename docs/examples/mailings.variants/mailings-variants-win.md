```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsWin({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
