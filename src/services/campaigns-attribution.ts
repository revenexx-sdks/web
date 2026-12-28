import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsAttribution {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The ledger. Filter `?campaign_id=`, `?order_id=`, `?is_last_touch=true`. Read-only: facts are written from orders, redemptions and touches.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.factKey - Keep only rows whose `fact_key` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @param {string} params.orderNumber - Keep only rows whose `order_number` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.touchKind - Keep only rows whose `touch_kind` equals this.
     * @param {string} params.touchRef - Keep only rows whose `touch_ref` equals this.
     * @param {string} params.variantId - Keep only rows whose `variant_id` equals this.
     * @param {string} params.isFirstTouch - Keep only rows whose `is_first_touch` equals this.
     * @param {string} params.isLastTouch - Keep only rows whose `is_last_touch` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AttributionFact[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsAttributionList(params?: { limit?: number, offset?: number, order?: string, id?: string, factKey?: string, campaignId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, currency?: string, market?: string, touchKind?: string, touchRef?: string, variantId?: string, isFirstTouch?: string, isLastTouch?: string }): Promise<{ items?: Models.AttributionFact[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'factKey', 'campaignId', 'orderId', 'orderNumber', 'contactId', 'organizationId', 'currency', 'market', 'touchKind', 'touchRef', 'variantId', 'isFirstTouch', 'isLastTouch']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const factKey = params?.factKey;
        const campaignId = params?.campaignId;
        const orderId = params?.orderId;
        const orderNumber = params?.orderNumber;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const currency = params?.currency;
        const market = params?.market;
        const touchKind = params?.touchKind;
        const touchRef = params?.touchRef;
        const variantId = params?.variantId;
        const isFirstTouch = params?.isFirstTouch;
        const isLastTouch = params?.isLastTouch;


        const apiPath = '/v1/campaigns/attribution-facts';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "fact_key", factKey);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "order_number", orderNumber);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "touch_kind", touchKind);
        Client.appendQuery(uri, "touch_ref", touchRef);
        Client.appendQuery(uri, "variant_id", variantId);
        Client.appendQuery(uri, "is_first_touch", isFirstTouch);
        Client.appendQuery(uri, "is_last_touch", isLastTouch);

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
     * Returns one attribution fact: the order, the campaign, the touch that links them and the amount credited. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AttributionFact>}
     */
    campaignsAttributionGet(params: { id: string }): Promise<Models.AttributionFact> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/attribution-facts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The hourly schedule, callable by hand: reads committed redemptions of attached promotions and orders placed in the last 48 hours from their apps, and records facts under the same keys the event handlers use. Also moves campaigns whose window opened or closed.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AttributionSweepResult>}
     */
    campaignsAttributionSweep(params: { data: object, idempotencyKey?: string }): Promise<Models.AttributionSweepResult> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/campaigns/attribution/sweep';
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
