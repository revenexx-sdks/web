# visits.voice

## visits-voice-transcribe

Turn a dictated summary into a report draft

```javascript
import { Client, VisitsVoice } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsVoice = new VisitsVoice(client);

const result = await visitsVoice.visitsVoiceTranscribe({
    audio: '',
    mimeType: '',
    visitId: '',
    language: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
