import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class NewsPreferences {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The person's settings per category and channel, quiet hours and digest, as the messaging service keeps them for the person the gateway named.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.NotificationSettings>}
     */
    newsPreferencesGet(): Promise<Models.NotificationSettings> {

        const apiPath = '/v1/news/my/preferences';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Only what the body names changes: `choices[]` (`{app, category, channel, enabled}`, `enabled: null` back to the default), `quiet_hours` (`{start, end}` or null), `digest` (`{enabled}` or null). Any other field — a person above all — is refused with 422.
     *
     * @param {({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[]} params.choices - 
     * @param {{ enabled?: boolean }} params.digest - 
     * @param {{ end?: string; start?: string }} params.quietHours - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NewsNotificationSettings>}
     */
    newsPreferencesSet(params?: { choices?: ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[], digest?: { enabled?: boolean }, quietHours?: { end?: string; start?: string }, idempotencyKey?: string }): Promise<Models.NewsNotificationSettings>;
    /**
     * Only what the body names changes: `choices[]` (`{app, category, channel, enabled}`, `enabled: null` back to the default), `quiet_hours` (`{start, end}` or null), `digest` (`{enabled}` or null). Any other field — a person above all — is refused with 422.
     *
     * @param {({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[]} choices - 
     * @param {{ enabled?: boolean }} digest - 
     * @param {{ end?: string; start?: string }} quietHours - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NewsNotificationSettings>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsPreferencesSet(choices?: ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[], digest?: { enabled?: boolean }, quietHours?: { end?: string; start?: string }, idempotencyKey?: string): Promise<Models.NewsNotificationSettings>;
    newsPreferencesSet(
        paramsOrFirst?: { choices?: ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[], digest?: { enabled?: boolean }, quietHours?: { end?: string; start?: string }, idempotencyKey?: string } | ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[],
        ...rest: [({ enabled?: boolean })?, ({ end?: string; start?: string })?, (string)?]    
    ): Promise<Models.NewsNotificationSettings> {
        let params: { choices?: ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[], digest?: { enabled?: boolean }, quietHours?: { end?: string; start?: string }, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('choices' in paramsOrFirst || 'digest' in paramsOrFirst || 'quietHours' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { choices?: ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[], digest?: { enabled?: boolean }, quietHours?: { end?: string; start?: string }, idempotencyKey?: string };
        } else {
            params = {
                choices: paramsOrFirst as ({ app?: string; category?: string | null; channel?: string; enabled?: boolean | null })[],
                digest: rest[0] as { enabled?: boolean },
                quietHours: rest[1] as { end?: string; start?: string },
                idempotencyKey: rest[2] as string            
            };
        }
        
        const choices = params.choices;
        const digest = params.digest;
        const quietHours = params.quietHours;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/news/my/preferences';
        const apiPayload: Payload = {};
        if (typeof choices !== 'undefined') {
            apiPayload['choices'] = choices;
        }
        if (typeof digest !== 'undefined') {
            apiPayload['digest'] = digest;
        }
        if (typeof quietHours !== 'undefined') {
            apiPayload['quiet_hours'] = quietHours;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
