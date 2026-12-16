import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsTouches {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?campaign_id=`, `?kind=`, `?contact_id=`. Read-only.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.touchKey - Keep only rows whose `touch_key` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.ref - Keep only rows whose `ref` equals this.
     * @param {string} params.variantId - Keep only rows whose `variant_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.sessionKey - Keep only rows whose `session_key` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsTouchesList(params?: { limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string }): Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Filter `?campaign_id=`, `?kind=`, `?contact_id=`. Read-only.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} touchKey - Keep only rows whose `touch_key` equals this.
     * @param {string} campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} kind - Keep only rows whose `kind` equals this.
     * @param {string} ref - Keep only rows whose `ref` equals this.
     * @param {string} variantId - Keep only rows whose `variant_id` equals this.
     * @param {string} contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} sessionKey - Keep only rows whose `session_key` equals this.
     * @param {string} orderId - Keep only rows whose `order_id` equals this.
     * @param {string} market - Keep only rows whose `market` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsTouchesList(limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string): Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    campaignsTouchesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                touchKey: rest[3] as string,
                campaignId: rest[4] as string,
                kind: rest[5] as string,
                ref: rest[6] as string,
                variantId: rest[7] as string,
                contactId: rest[8] as string,
                sessionKey: rest[9] as string,
                orderId: rest[10] as string,
                market: rest[11] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const touchKey = params.touchKey;
        const campaignId = params.campaignId;
        const kind = params.kind;
        const ref = params.ref;
        const variantId = params.variantId;
        const contactId = params.contactId;
        const sessionKey = params.sessionKey;
        const orderId = params.orderId;
        const market = params.market;


        const apiPath = '/v1/campaigns/touches';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "touch_key", touchKey);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "ref", ref);
        Client.appendQuery(uri, "variant_id", variantId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "session_key", sessionKey);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "market", market);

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
     * A batch of at most 500 on-site impressions, on-site clicks and ad clicks. Each item is judged on its own; an item with a key already recorded is counted as a duplicate.
     *
     * @param {({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[]} params.touches - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }>}
     */
    campaignsTouchesIngest(params: { touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string }): Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }>;
    /**
     * A batch of at most 500 on-site impressions, on-site clicks and ad clicks. Each item is judged on its own; an item with a key already recorded is counted as a duplicate.
     *
     * @param {({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[]} touches - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsTouchesIngest(touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string): Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }>;
    campaignsTouchesIngest(
        paramsOrFirst: { touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string } | ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[],
        ...rest: [(string)?]    
    ): Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }> {
        let params: { touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('touches' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string };
        } else {
            params = {
                touches: paramsOrFirst as ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[],
                idempotencyKey: rest[0] as string            
            };
        }
        
        const touches = params.touches;
        const idempotencyKey = params.idempotencyKey;

        if (typeof touches === 'undefined') {
            throw new RevenexxException('Missing required parameter: "touches"');
        }

        const apiPath = '/v1/campaigns/touches';
        const apiPayload: Payload = {};
        if (typeof touches !== 'undefined') {
            apiPayload['touches'] = Client.toWireKeys(touches, {"campaignId":{"wire":"campaign_id","children":null},"contactId":{"wire":"contact_id","children":null},"sessionKey":{"wire":"session_key","children":null}});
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

    /**
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignTouch>}
     */
    campaignsTouchesGet(params: { id: string }): Promise<Models.CampaignTouch>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignTouch>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsTouchesGet(id: string): Promise<Models.CampaignTouch>;
    campaignsTouchesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CampaignTouch> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/touches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
