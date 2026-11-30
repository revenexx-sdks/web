# mailings.templates

## mailings-templates-list

List the marketing contents a variant can send

```javascript
import { Client, MailingsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsTemplates = new MailingsTemplates(client);

const result = await mailingsTemplates.mailingsTemplatesList();

console.log(result);
```
