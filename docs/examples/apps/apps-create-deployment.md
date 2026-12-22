```javascript
import { Client, Apps, AppsCreateDeploymentReleaseMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const apps = new Apps(client);

const result = await apps.appsCreateDeployment({
    functionId: '',
    activate: true,
    code: document.getElementById('uploader').files[0],
    commands: '', // optional
    entrypoint: '', // optional
    releaseMode: AppsCreateDeploymentReleaseMode.Deploy // optional
});

console.log(result);
```
