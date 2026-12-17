import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class VisitsVoice {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The visit's owner sends their own spoken summary (base64 audio). The platform's AI service turns it into text, which fills the report draft; fields a model filled are marked. The audio is never stored; the text is gone once the report is submitted. Off unless the tenant switched voice notes on.
     *
     * @param {string} params.audio - The recording, base64.
     * @param {string} params.mimeType - e.g. audio/m4a.
     * @param {string} params.visitId - The visit.
     * @param {string} params.language - e.g. de.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     */
    visitsVoiceTranscribe(params: { audio: string, mimeType: string, visitId: string, language?: string, idempotencyKey?: string }): Promise<Models.VisitReport>;
    /**
     * The visit's owner sends their own spoken summary (base64 audio). The platform's AI service turns it into text, which fills the report draft; fields a model filled are marked. The audio is never stored; the text is gone once the report is submitted. Off unless the tenant switched voice notes on.
     *
     * @param {string} audio - The recording, base64.
     * @param {string} mimeType - e.g. audio/m4a.
     * @param {string} visitId - The visit.
     * @param {string} language - e.g. de.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVoiceTranscribe(audio: string, mimeType: string, visitId: string, language?: string, idempotencyKey?: string): Promise<Models.VisitReport>;
    visitsVoiceTranscribe(
        paramsOrFirst: { audio: string, mimeType: string, visitId: string, language?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.VisitReport> {
        let params: { audio: string, mimeType: string, visitId: string, language?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { audio: string, mimeType: string, visitId: string, language?: string, idempotencyKey?: string };
        } else {
            params = {
                audio: paramsOrFirst as string,
                mimeType: rest[0] as string,
                visitId: rest[1] as string,
                language: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const audio = params.audio;
        const mimeType = params.mimeType;
        const visitId = params.visitId;
        const language = params.language;
        const idempotencyKey = params.idempotencyKey;

        if (typeof audio === 'undefined') {
            throw new RevenexxException('Missing required parameter: "audio"');
        }
        if (typeof mimeType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "mimeType"');
        }
        if (typeof visitId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "visitId"');
        }

        const apiPath = '/v1/visits/voice-notes';
        const apiPayload: Payload = {};
        if (typeof audio !== 'undefined') {
            apiPayload['audio'] = audio;
        }
        if (typeof language !== 'undefined') {
            apiPayload['language'] = language;
        }
        if (typeof mimeType !== 'undefined') {
            apiPayload['mime_type'] = mimeType;
        }
        if (typeof visitId !== 'undefined') {
            apiPayload['visit_id'] = visitId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
