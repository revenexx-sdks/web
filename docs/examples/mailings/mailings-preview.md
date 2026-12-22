```javascript
import { Client, Mailings, MailingPreviewRequestDevice } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsPreview({
    id: '',
    contactId: '', // optional
    device: MailingPreviewRequestDevice.Desktop, // optional
    email: '', // optional
    firstName: '', // optional
    lastName: '', // optional
    locale: '', // optional
    market: '', // optional
    variantId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
