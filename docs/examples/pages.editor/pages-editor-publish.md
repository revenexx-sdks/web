```javascript
import { Client, PagesEditor } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pagesEditor = new PagesEditor(client);

const result = await pagesEditor.pagesEditorPublish({
    pageId: '',
    actor: {}, // optional
    force: true, // optional
    label: 'Autumn campaign', // optional
    dryRun: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
