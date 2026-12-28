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
    campaignsTouchesList(params?: { limit?: number, offset?: number, order?: string, id?: string, touchKey?: string, campaignId?: string, kind?: string, ref?: string, variantId?: string, contactId?: string, sessionKey?: string, orderId?: string, market?: string }): Promise<{ items?: Models.CampaignTouch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'touchKey', 'campaignId', 'kind', 'ref', 'variantId', 'contactId', 'sessionKey', 'orderId', 'market']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const touchKey = params?.touchKey;
        const campaignId = params?.campaignId;
        const kind = params?.kind;
        const ref = params?.ref;
        const variantId = params?.variantId;
        const contactId = params?.contactId;
        const sessionKey = params?.sessionKey;
        const orderId = params?.orderId;
        const market = params?.market;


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
    campaignsTouchesIngest(params: { touches: ({ at?: string; campaign_id: string; contact_id?: string; key?: string; kind: 'onsite_impression' | 'onsite_click' | 'ad_click'; market?: string; ref?: string; session_key?: string })[], idempotencyKey?: string }): Promise<{ duplicates?: number; recorded?: number; rejected?: { index?: number; reason?: string }[] }> {
        Client.onlyParams(arguments, ['touches', 'idempotencyKey']);
        const touches = params?.touches;
        const idempotencyKey = params?.idempotencyKey;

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
     * Returns one recorded touch: the campaign, the kind of reaction, such as an on-site impression or a click, and when it happened. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignTouch>}
     */
    campaignsTouchesGet(params: { id: string }): Promise<Models.CampaignTouch> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
