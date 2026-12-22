```javascript
import { Client, Storage, CreateUploadRequestVisibility } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const storage = new Storage(client);

const result = await storage.uploadStore({
    fileName: '',
    sizeBytes: 1,
    altText: '', // optional
    description: '', // optional
    displayName: '', // optional
    folderId: '', // optional
    tags: [], // optional
    visibility: CreateUploadRequestVisibility.Public // optional
});

console.log(result);
```
