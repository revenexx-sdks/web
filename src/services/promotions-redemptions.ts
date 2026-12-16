import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PromotionsRedemptionsReleaseReason } from '../enums/promotions-redemptions-release-reason';

export class PromotionsRedemptions {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The order is what survives the cart, so this is where a redemption stops pointing at something temporary. Idempotent on the order: a checkout retries a call it did not see answered, and a second commitment would count the budget twice for one sale. A caller with no prior hold may commit directly, which is what a back-office or an imported order needs.
     *
     * @param {string} params.orderId - The order the redemptions are recorded against.
     * @param {string} params.cartId - The cart whose hold is being committed.
     * @param {string} params.contactId - The person buying, for a direct commitment.
     * @param {string} params.currency - The currency, for a direct commitment.
     * @param {string} params.market - The market, carried onto the published fact.
     * @param {string} params.orderNumber - The order number, kept on the ledger rows so a list can search it.
     * @param {number} params.orderValue - The goods value of the order after its discounts, in the order currency. Kept on every redemption committed with it and added to each promotion's `consumed_revenue`, so the list can set the revenue made with a promotion beside the discount it gave. Optional: an order committed without it adds no revenue.
     * @param {string} params.organizationId - The company, for a direct commitment.
     * @param {object[]} params.promotions - What to record, for a commitment with no prior hold.
     * @param {string} params.redeemedBy - The buyer name, kept on the ledger rows so a list can search it.
     * @param {object} params.terms - Per promotion, the effects that produced it — what a re-decided return is settled against, because an order is a snapshot everywhere else in this platform.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCommitResult>}
     */
    promotionsRedemptionsCommit(params: { orderId: string, cartId?: string, contactId?: string, currency?: string, market?: string, orderNumber?: string, orderValue?: number, organizationId?: string, promotions?: object[], redeemedBy?: string, terms?: object, idempotencyKey?: string }): Promise<Models.PromotionCommitResult>;
    /**
     * The order is what survives the cart, so this is where a redemption stops pointing at something temporary. Idempotent on the order: a checkout retries a call it did not see answered, and a second commitment would count the budget twice for one sale. A caller with no prior hold may commit directly, which is what a back-office or an imported order needs.
     *
     * @param {string} orderId - The order the redemptions are recorded against.
     * @param {string} cartId - The cart whose hold is being committed.
     * @param {string} contactId - The person buying, for a direct commitment.
     * @param {string} currency - The currency, for a direct commitment.
     * @param {string} market - The market, carried onto the published fact.
     * @param {string} orderNumber - The order number, kept on the ledger rows so a list can search it.
     * @param {number} orderValue - The goods value of the order after its discounts, in the order currency. Kept on every redemption committed with it and added to each promotion's `consumed_revenue`, so the list can set the revenue made with a promotion beside the discount it gave. Optional: an order committed without it adds no revenue.
     * @param {string} organizationId - The company, for a direct commitment.
     * @param {object[]} promotions - What to record, for a commitment with no prior hold.
     * @param {string} redeemedBy - The buyer name, kept on the ledger rows so a list can search it.
     * @param {object} terms - Per promotion, the effects that produced it — what a re-decided return is settled against, because an order is a snapshot everywhere else in this platform.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCommitResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsCommit(orderId: string, cartId?: string, contactId?: string, currency?: string, market?: string, orderNumber?: string, orderValue?: number, organizationId?: string, promotions?: object[], redeemedBy?: string, terms?: object, idempotencyKey?: string): Promise<Models.PromotionCommitResult>;
    promotionsRedemptionsCommit(
        paramsOrFirst: { orderId: string, cartId?: string, contactId?: string, currency?: string, market?: string, orderNumber?: string, orderValue?: number, organizationId?: string, promotions?: object[], redeemedBy?: string, terms?: object, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (string)?, (object[])?, (string)?, (object)?, (string)?]    
    ): Promise<Models.PromotionCommitResult> {
        let params: { orderId: string, cartId?: string, contactId?: string, currency?: string, market?: string, orderNumber?: string, orderValue?: number, organizationId?: string, promotions?: object[], redeemedBy?: string, terms?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { orderId: string, cartId?: string, contactId?: string, currency?: string, market?: string, orderNumber?: string, orderValue?: number, organizationId?: string, promotions?: object[], redeemedBy?: string, terms?: object, idempotencyKey?: string };
        } else {
            params = {
                orderId: paramsOrFirst as string,
                cartId: rest[0] as string,
                contactId: rest[1] as string,
                currency: rest[2] as string,
                market: rest[3] as string,
                orderNumber: rest[4] as string,
                orderValue: rest[5] as number,
                organizationId: rest[6] as string,
                promotions: rest[7] as object[],
                redeemedBy: rest[8] as string,
                terms: rest[9] as object,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const orderId = params.orderId;
        const cartId = params.cartId;
        const contactId = params.contactId;
        const currency = params.currency;
        const market = params.market;
        const orderNumber = params.orderNumber;
        const orderValue = params.orderValue;
        const organizationId = params.organizationId;
        const promotions = params.promotions;
        const redeemedBy = params.redeemedBy;
        const terms = params.terms;
        const idempotencyKey = params.idempotencyKey;

        if (typeof orderId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "orderId"');
        }

        const apiPath = '/v1/promotions/commit';
        const apiPayload: Payload = {};
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof orderNumber !== 'undefined') {
            apiPayload['order_number'] = orderNumber;
        }
        if (typeof orderValue !== 'undefined') {
            apiPayload['order_value'] = orderValue;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof promotions !== 'undefined') {
            apiPayload['promotions'] = promotions;
        }
        if (typeof redeemedBy !== 'undefined') {
            apiPayload['redeemed_by'] = redeemedBy;
        }
        if (typeof terms !== 'undefined') {
            apiPayload['terms'] = terms;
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
     * Housekeeping, and nothing depends on it: an expired hold stops counting when the promotion is next looked at, whether or not this ever runs. It publishes nothing, because an expiry is not a fact anybody wants mailed. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionSweepResult>}
     */
    promotionsRedemptionsSweep(params?: { idempotencyKey?: string }): Promise<Models.PromotionSweepResult>;
    /**
     * Housekeeping, and nothing depends on it: an expired hold stops counting when the promotion is next looked at, whether or not this ever runs. It publishes nothing, because an expiry is not a fact anybody wants mailed. Also the cron schedule.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionSweepResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsSweep(idempotencyKey?: string): Promise<Models.PromotionSweepResult>;
    promotionsRedemptionsSweep(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.PromotionSweepResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/promotions/holds/sweep';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * The ledger. Every row is the outcome of a hold, a commitment, a release or a return — a hand-written one would be a discount nobody gave, so this is read-only. It is the row that answers why a past order was cheaper, for support, for the margin report and for the export to a buying organisation.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.voucherId - Keep only rows whose `voucher_id` equals this.
     * @param {string} params.voucherCode - Keep only rows whose `voucher_code` equals this.
     * @param {string} params.batchId - Keep only rows whose `batch_id` equals this.
     * @param {string} params.cartId - Keep only rows whose `cart_id` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @param {string} params.orderNumber - Keep only rows whose `order_number` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.redeemedBy - Keep only rows whose `redeemed_by` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Redemption[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsRedemptionsList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, voucherId?: string, voucherCode?: string, batchId?: string, cartId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, redeemedBy?: string, state?: string }): Promise<{ items?: Models.Redemption[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The ledger. Every row is the outcome of a hold, a commitment, a release or a return — a hand-written one would be a discount nobody gave, so this is read-only. It is the row that answers why a past order was cheaper, for support, for the margin report and for the export to a buying organisation.
     *
     * @param {number} limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} voucherId - Keep only rows whose `voucher_id` equals this.
     * @param {string} voucherCode - Keep only rows whose `voucher_code` equals this.
     * @param {string} batchId - Keep only rows whose `batch_id` equals this.
     * @param {string} cartId - Keep only rows whose `cart_id` equals this.
     * @param {string} orderId - Keep only rows whose `order_id` equals this.
     * @param {string} orderNumber - Keep only rows whose `order_number` equals this.
     * @param {string} contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} redeemedBy - Keep only rows whose `redeemed_by` equals this.
     * @param {string} state - Keep only rows whose `state` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Redemption[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsList(limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, voucherId?: string, voucherCode?: string, batchId?: string, cartId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, redeemedBy?: string, state?: string): Promise<{ items?: Models.Redemption[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    promotionsRedemptionsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, voucherId?: string, voucherCode?: string, batchId?: string, cartId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, redeemedBy?: string, state?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.Redemption[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, voucherId?: string, voucherCode?: string, batchId?: string, cartId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, redeemedBy?: string, state?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, voucherId?: string, voucherCode?: string, batchId?: string, cartId?: string, orderId?: string, orderNumber?: string, contactId?: string, organizationId?: string, redeemedBy?: string, state?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                promotionId: rest[3] as string,
                voucherId: rest[4] as string,
                voucherCode: rest[5] as string,
                batchId: rest[6] as string,
                cartId: rest[7] as string,
                orderId: rest[8] as string,
                orderNumber: rest[9] as string,
                contactId: rest[10] as string,
                organizationId: rest[11] as string,
                redeemedBy: rest[12] as string,
                state: rest[13] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const promotionId = params.promotionId;
        const voucherId = params.voucherId;
        const voucherCode = params.voucherCode;
        const batchId = params.batchId;
        const cartId = params.cartId;
        const orderId = params.orderId;
        const orderNumber = params.orderNumber;
        const contactId = params.contactId;
        const organizationId = params.organizationId;
        const redeemedBy = params.redeemedBy;
        const state = params.state;


        const apiPath = '/v1/promotions/redemptions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "voucher_id", voucherId);
        Client.appendQuery(uri, "voucher_code", voucherCode);
        Client.appendQuery(uri, "batch_id", batchId);
        Client.appendQuery(uri, "cart_id", cartId);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "order_number", orderNumber);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "redeemed_by", redeemedBy);
        Client.appendQuery(uri, "state", state);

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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Redemption>}
     */
    promotionsRedemptionsGet(params: { id: string }): Promise<Models.Redemption>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Redemption>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsGet(id: string): Promise<Models.Redemption>;
    promotionsRedemptionsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Redemption> {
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

        const apiPath = '/v1/promotions/redemptions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Abandoned carts are the majority of carts, and a hold that never came back would exhaust every campaign within a day. Releasing is not terminal: a buyer returning to a recovered cart may hold again, which is the journey every recovery mail is sent for.
     *
     * @param {string} params.cartId - Release this cart hold.
     * @param {string} params.orderId - Release this order redemptions — a cancellation.
     * @param {PromotionsRedemptionsReleaseReason} params.reason - Why they came back. Carried onto the published fact.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionReleaseResult>}
     */
    promotionsRedemptionsRelease(params?: { cartId?: string, orderId?: string, reason?: PromotionsRedemptionsReleaseReason, idempotencyKey?: string }): Promise<Models.PromotionReleaseResult>;
    /**
     * Abandoned carts are the majority of carts, and a hold that never came back would exhaust every campaign within a day. Releasing is not terminal: a buyer returning to a recovered cart may hold again, which is the journey every recovery mail is sent for.
     *
     * @param {string} cartId - Release this cart hold.
     * @param {string} orderId - Release this order redemptions — a cancellation.
     * @param {PromotionsRedemptionsReleaseReason} reason - Why they came back. Carried onto the published fact.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionReleaseResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsRelease(cartId?: string, orderId?: string, reason?: PromotionsRedemptionsReleaseReason, idempotencyKey?: string): Promise<Models.PromotionReleaseResult>;
    promotionsRedemptionsRelease(
        paramsOrFirst?: { cartId?: string, orderId?: string, reason?: PromotionsRedemptionsReleaseReason, idempotencyKey?: string } | string,
        ...rest: [(string)?, (PromotionsRedemptionsReleaseReason)?, (string)?]    
    ): Promise<Models.PromotionReleaseResult> {
        let params: { cartId?: string, orderId?: string, reason?: PromotionsRedemptionsReleaseReason, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cartId?: string, orderId?: string, reason?: PromotionsRedemptionsReleaseReason, idempotencyKey?: string };
        } else {
            params = {
                cartId: paramsOrFirst as string,
                orderId: rest[0] as string,
                reason: rest[1] as PromotionsRedemptionsReleaseReason,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const cartId = params.cartId;
        const orderId = params.orderId;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/promotions/release';
        const apiPayload: Payload = {};
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * A budget nobody holds is a budget every concurrent checkout is promised, and the merchant pays the difference. The whole set is replaced rather than added to, because a buyer edits a cart until the last moment. Naming `from_cart_id` moves a hold instead of duplicating it, which is what a merging cart needs.
     *
     * @param {string} params.cartId - The cart the hold is taken on.
     * @param {string} params.contactId - The person buying.
     * @param {string} params.currency - The currency the amounts are stated in.
     * @param {string} params.fromCartId - A cart being merged into this one. Its hold is released in the same call, so the promotion is never scarcer than it really is.
     * @param {string} params.organizationId - The company they buy for.
     * @param {Models.PromotionHold[]} params.promotions - What this cart intends to use, as the evaluation answered it.
     * @param {string} params.redeemedBy - The buyer name as the caller shows it, kept on the ledger rows so a list can search it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionHoldResult>}
     */
    promotionsRedemptionsReserve(params: { cartId: string, contactId?: string, currency?: string, fromCartId?: string, organizationId?: string, promotions?: Models.PromotionHold[], redeemedBy?: string, idempotencyKey?: string }): Promise<Models.PromotionHoldResult>;
    /**
     * A budget nobody holds is a budget every concurrent checkout is promised, and the merchant pays the difference. The whole set is replaced rather than added to, because a buyer edits a cart until the last moment. Naming `from_cart_id` moves a hold instead of duplicating it, which is what a merging cart needs.
     *
     * @param {string} cartId - The cart the hold is taken on.
     * @param {string} contactId - The person buying.
     * @param {string} currency - The currency the amounts are stated in.
     * @param {string} fromCartId - A cart being merged into this one. Its hold is released in the same call, so the promotion is never scarcer than it really is.
     * @param {string} organizationId - The company they buy for.
     * @param {Models.PromotionHold[]} promotions - What this cart intends to use, as the evaluation answered it.
     * @param {string} redeemedBy - The buyer name as the caller shows it, kept on the ledger rows so a list can search it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionHoldResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsReserve(cartId: string, contactId?: string, currency?: string, fromCartId?: string, organizationId?: string, promotions?: Models.PromotionHold[], redeemedBy?: string, idempotencyKey?: string): Promise<Models.PromotionHoldResult>;
    promotionsRedemptionsReserve(
        paramsOrFirst: { cartId: string, contactId?: string, currency?: string, fromCartId?: string, organizationId?: string, promotions?: Models.PromotionHold[], redeemedBy?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (Models.PromotionHold[])?, (string)?, (string)?]    
    ): Promise<Models.PromotionHoldResult> {
        let params: { cartId: string, contactId?: string, currency?: string, fromCartId?: string, organizationId?: string, promotions?: Models.PromotionHold[], redeemedBy?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cartId: string, contactId?: string, currency?: string, fromCartId?: string, organizationId?: string, promotions?: Models.PromotionHold[], redeemedBy?: string, idempotencyKey?: string };
        } else {
            params = {
                cartId: paramsOrFirst as string,
                contactId: rest[0] as string,
                currency: rest[1] as string,
                fromCartId: rest[2] as string,
                organizationId: rest[3] as string,
                promotions: rest[4] as Models.PromotionHold[],
                redeemedBy: rest[5] as string,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const cartId = params.cartId;
        const contactId = params.contactId;
        const currency = params.currency;
        const fromCartId = params.fromCartId;
        const organizationId = params.organizationId;
        const promotions = params.promotions;
        const redeemedBy = params.redeemedBy;
        const idempotencyKey = params.idempotencyKey;

        if (typeof cartId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cartId"');
        }

        const apiPath = '/v1/promotions/reserve';
        const apiPayload: Payload = {};
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof fromCartId !== 'undefined') {
            apiPayload['from_cart_id'] = fromCartId;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof promotions !== 'undefined') {
            apiPayload['promotions'] = Client.toWireKeys(promotions, {"chosenItems":{"wire":"chosen_items","children":null},"promotionId":{"wire":"promotion_id","children":null},"voucherId":{"wire":"voucher_id","children":null}});
        }
        if (typeof redeemedBy !== 'undefined') {
            apiPayload['redeemed_by'] = redeemedBy;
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
     * A returned line gives back the discount recorded against it, and nothing else moves — unless the promotion re-decides, which is a merchant choice and not an algorithm. Idempotent on the return reference: order management retries, and a return credited twice hands a budget back money it never spent.
     *
     * @param {string} params.orderId - The order goods came back from.
     * @param {boolean} params.all - Everything came back. The same result as a cancellation, so a merchant watching campaign figures sees one answer either way.
     * @param {Models.ReturnedLine[]} params.lines - Which lines came back.
     * @param {object} params.remainingAmounts - Per promotion, what the kept goods are owed — for a promotion that re-decides rather than reversing in proportion.
     * @param {Models.RemainingLine[]} params.remainingLines - What the buyer kept. Given these, the answer says which bundles no longer form; without them it says nothing rather than guessing, because this app holds the redemption and order management holds the order.
     * @param {string} params.returnRef - The return identifier, so a repeated report credits nothing further.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionReturnAnswer>}
     */
    promotionsRedemptionsReturns(params: { orderId: string, all?: boolean, lines?: Models.ReturnedLine[], remainingAmounts?: object, remainingLines?: Models.RemainingLine[], returnRef?: string, idempotencyKey?: string }): Promise<Models.PromotionReturnAnswer>;
    /**
     * A returned line gives back the discount recorded against it, and nothing else moves — unless the promotion re-decides, which is a merchant choice and not an algorithm. Idempotent on the return reference: order management retries, and a return credited twice hands a budget back money it never spent.
     *
     * @param {string} orderId - The order goods came back from.
     * @param {boolean} all - Everything came back. The same result as a cancellation, so a merchant watching campaign figures sees one answer either way.
     * @param {Models.ReturnedLine[]} lines - Which lines came back.
     * @param {object} remainingAmounts - Per promotion, what the kept goods are owed — for a promotion that re-decides rather than reversing in proportion.
     * @param {Models.RemainingLine[]} remainingLines - What the buyer kept. Given these, the answer says which bundles no longer form; without them it says nothing rather than guessing, because this app holds the redemption and order management holds the order.
     * @param {string} returnRef - The return identifier, so a repeated report credits nothing further.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionReturnAnswer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsReturns(orderId: string, all?: boolean, lines?: Models.ReturnedLine[], remainingAmounts?: object, remainingLines?: Models.RemainingLine[], returnRef?: string, idempotencyKey?: string): Promise<Models.PromotionReturnAnswer>;
    promotionsRedemptionsReturns(
        paramsOrFirst: { orderId: string, all?: boolean, lines?: Models.ReturnedLine[], remainingAmounts?: object, remainingLines?: Models.RemainingLine[], returnRef?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (Models.ReturnedLine[])?, (object)?, (Models.RemainingLine[])?, (string)?, (string)?]    
    ): Promise<Models.PromotionReturnAnswer> {
        let params: { orderId: string, all?: boolean, lines?: Models.ReturnedLine[], remainingAmounts?: object, remainingLines?: Models.RemainingLine[], returnRef?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { orderId: string, all?: boolean, lines?: Models.ReturnedLine[], remainingAmounts?: object, remainingLines?: Models.RemainingLine[], returnRef?: string, idempotencyKey?: string };
        } else {
            params = {
                orderId: paramsOrFirst as string,
                all: rest[0] as boolean,
                lines: rest[1] as Models.ReturnedLine[],
                remainingAmounts: rest[2] as object,
                remainingLines: rest[3] as Models.RemainingLine[],
                returnRef: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const orderId = params.orderId;
        const all = params.all;
        const lines = params.lines;
        const remainingAmounts = params.remainingAmounts;
        const remainingLines = params.remainingLines;
        const returnRef = params.returnRef;
        const idempotencyKey = params.idempotencyKey;

        if (typeof orderId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "orderId"');
        }

        const apiPath = '/v1/promotions/returns';
        const apiPayload: Payload = {};
        if (typeof all !== 'undefined') {
            apiPayload['all'] = all;
        }
        if (typeof lines !== 'undefined') {
            apiPayload['lines'] = lines;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof remainingAmounts !== 'undefined') {
            apiPayload['remaining_amounts'] = remainingAmounts;
        }
        if (typeof remainingLines !== 'undefined') {
            apiPayload['remaining_lines'] = Client.toWireKeys(remainingLines, {"lineTotal":{"wire":"line_total","children":null},"productId":{"wire":"product_id","children":null}});
        }
        if (typeof returnRef !== 'undefined') {
            apiPayload['return_ref'] = returnRef;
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
     * The goods value (`order_value`) of the orders at least one promotion was redeemed in, each order counted ONCE however many promotions it had — unlike `consumed_revenue`, which counts an order with two promotions for each. Read from the redemptions that stand: an order cancelled, or returned in full for every promotion it had, no longer counts; an order committed without a value adds nothing. Per currency, because two markets' orders do not add up; `revenue` and `currency` are the currency with the most revenue. The Cockpit tile on the promotion list sums the same figure (`order_revenue` on the redemptions).
     *
     * @param {string} params.from - Only orders committed on or after this day (`YYYY-MM-DD`, from its start in UTC) or instant.
     * @param {string} params.to - Only orders committed on or before this day (`YYYY-MM-DD`, to its end in UTC) or instant. A `from` after it is a 400 `invalid_value`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionRevenue>}
     */
    promotionsRedemptionsRevenue(params?: { from?: string, to?: string }): Promise<Models.PromotionRevenue>;
    /**
     * The goods value (`order_value`) of the orders at least one promotion was redeemed in, each order counted ONCE however many promotions it had — unlike `consumed_revenue`, which counts an order with two promotions for each. Read from the redemptions that stand: an order cancelled, or returned in full for every promotion it had, no longer counts; an order committed without a value adds nothing. Per currency, because two markets' orders do not add up; `revenue` and `currency` are the currency with the most revenue. The Cockpit tile on the promotion list sums the same figure (`order_revenue` on the redemptions).
     *
     * @param {string} from - Only orders committed on or after this day (`YYYY-MM-DD`, from its start in UTC) or instant.
     * @param {string} to - Only orders committed on or before this day (`YYYY-MM-DD`, to its end in UTC) or instant. A `from` after it is a 400 `invalid_value`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionRevenue>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    promotionsRedemptionsRevenue(from?: string, to?: string): Promise<Models.PromotionRevenue>;
    promotionsRedemptionsRevenue(
        paramsOrFirst?: { from?: string, to?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PromotionRevenue> {
        let params: { from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { from?: string, to?: string };
        } else {
            params = {
                from: paramsOrFirst as string,
                to: rest[0] as string            
            };
        }
        
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/promotions/revenue';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
