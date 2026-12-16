import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class AdsJobs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Records conversions of orders placed in the last three hours, requests audience uploads that are due, books spend that waited for campaigns, recounts the totals of each account — the same as the hourly schedule.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ accounts_recounted?: number; conversions_recorded?: number; sources?: object; spend?: object; syncs_requested?: number }>}
     */
    adsJobsRun(params: { data: object, idempotencyKey?: string }): Promise<{ accounts_recounted?: number; conversions_recorded?: number; sources?: object; spend?: object; syncs_requested?: number }>;
    /**
     * Records conversions of orders placed in the last three hours, requests audience uploads that are due, books spend that waited for campaigns, recounts the totals of each account — the same as the hourly schedule.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ accounts_recounted?: number; conversions_recorded?: number; sources?: object; spend?: object; syncs_requested?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsJobsRun(data: object, idempotencyKey?: string): Promise<{ accounts_recounted?: number; conversions_recorded?: number; sources?: object; spend?: object; syncs_requested?: number }>;
    adsJobsRun(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<{ accounts_recounted?: number; conversions_recorded?: number; sources?: object; spend?: object; syncs_requested?: number }> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/ads/run';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
