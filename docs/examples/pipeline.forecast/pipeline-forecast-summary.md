```javascript
import { Client, PipelineForecast } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineForecast = new PipelineForecast(client);

const result = await pipelineForecast.pipelineForecastSummary({
    pipelineId: '' // optional
});

console.log(result);
```
