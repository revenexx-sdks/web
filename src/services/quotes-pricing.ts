import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PriceReason } from '../enums/price-reason';

export class QuotesPricing {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Moves every quote past its validity to expired. Runs on a schedule and on demand, and is idempotent — a quote already expired is not touched twice. Switching the sweep off does NOT soften the deadline: acceptance past `valid_until` is refused either way.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExpireResult>}
     */
    quotesPricingExpire(params: { data: object, idempotencyKey?: string }): Promise<Models.ExpireResult>;
    /**
     * Moves every quote past its validity to expired. Runs on a schedule and on demand, and is idempotent — a quote already expired is not touched twice. Switching the sweep off does NOT soften the deadline: acceptance past `valid_until` is refused either way.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExpireResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingExpire(data: object, idempotencyKey?: string): Promise<Models.ExpireResult>;
    quotesPricingExpire(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.ExpireResult> {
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

        const apiPath = '/v1/quotes/expire';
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

    /**
     * The follow-up backfill. Closes the open task of every decided or expired quote that still names one, and logs a task on the contact for every open quote whose follow-up customers does not know yet — one set before 1.2.0, or one whose task customers could not take at the time. An open task of the quote for that day is reused. Bounded (`limit`, default 25, at most 100 quotes of each kind per call) and idempotent: a settled quote is not selected again, so repeated calls work through the rest. It also closes the task an open quote still holds as a pending close — a follow-up cleared while customers could not close its task. One quote whose task keeps failing holds up no other; a customers app that does not answer, or a run past its time budget (8 s), stops it (`stopped`). The hourly expiry sweep runs it too.
     *
     * @param {number} params.limit - How many quotes of each kind this call settles at most. Default 25.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FollowUpSyncResult>}
     */
    quotesPricingSyncFollowUps(params?: { limit?: number, idempotencyKey?: string }): Promise<Models.FollowUpSyncResult>;
    /**
     * The follow-up backfill. Closes the open task of every decided or expired quote that still names one, and logs a task on the contact for every open quote whose follow-up customers does not know yet — one set before 1.2.0, or one whose task customers could not take at the time. An open task of the quote for that day is reused. Bounded (`limit`, default 25, at most 100 quotes of each kind per call) and idempotent: a settled quote is not selected again, so repeated calls work through the rest. It also closes the task an open quote still holds as a pending close — a follow-up cleared while customers could not close its task. One quote whose task keeps failing holds up no other; a customers app that does not answer, or a run past its time budget (8 s), stops it (`stopped`). The hourly expiry sweep runs it too.
     *
     * @param {number} limit - How many quotes of each kind this call settles at most. Default 25.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FollowUpSyncResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingSyncFollowUps(limit?: number, idempotencyKey?: string): Promise<Models.FollowUpSyncResult>;
    quotesPricingSyncFollowUps(
        paramsOrFirst?: { limit?: number, idempotencyKey?: string } | number,
        ...rest: [(string)?]    
    ): Promise<Models.FollowUpSyncResult> {
        let params: { limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, idempotencyKey?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/quotes/follow-ups/sync';
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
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
     * Removes one position while its quote is `requested` or `in_review`, and re-totals the quote. The last position stays: a quote with nothing on it is declined or rejected instead. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The position.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RemovedItem>}
     */
    quotesPricingRemoveItem(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.RemovedItem>;
    /**
     * Removes one position while its quote is `requested` or `in_review`, and re-totals the quote. The last position stays: a quote with nothing on it is declined or rejected instead. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The position.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RemovedItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingRemoveItem(id: string, data: object, idempotencyKey?: string): Promise<Models.RemovedItem>;
    quotesPricingRemoveItem(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.RemovedItem> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/quotes/items/{id}/remove'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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

    /**
     * Sets or clears `follow_up_at` on an open quote and writes it to the internal trail. The buyer is not told; nothing happens on the day by itself. Where the quote names a contact, the follow-up is also a task with that due date on the contact in customers (`follow_up_event_id`), so the desk works one list of follow-ups and marks each done there. A task of this quote still open for the same day (and the same assignee, when one is named) is reused, so a retry logs nothing new; every other open task of the quote is closed, and a close that fails is named in the trail (`close_failed_event_ids`). Moving the day without an assignee keeps the one the task had. A new task is logged first: when customers refuses or cannot be reached, the quote is left as it was. A contact customers no longer knows keeps the day on the quote alone. Accepting the whole quote, declining, rejecting or expiring it closes the task. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.assignee - Who does the follow-up — a name or a sales-rep code. Carried onto the task in customers.
     * @param {string} params.followUpAt - The day, YYYY-MM-DD. `null` clears it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Quote>}
     */
    quotesPricingFollowUp(params: { id: string, assignee?: string, followUpAt?: string, idempotencyKey?: string }): Promise<Models.Quote>;
    /**
     * Sets or clears `follow_up_at` on an open quote and writes it to the internal trail. The buyer is not told; nothing happens on the day by itself. Where the quote names a contact, the follow-up is also a task with that due date on the contact in customers (`follow_up_event_id`), so the desk works one list of follow-ups and marks each done there. A task of this quote still open for the same day (and the same assignee, when one is named) is reused, so a retry logs nothing new; every other open task of the quote is closed, and a close that fails is named in the trail (`close_failed_event_ids`). Moving the day without an assignee keeps the one the task had. A new task is logged first: when customers refuses or cannot be reached, the quote is left as it was. A contact customers no longer knows keeps the day on the quote alone. Accepting the whole quote, declining, rejecting or expiring it closes the task. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The quote.
     * @param {string} assignee - Who does the follow-up — a name or a sales-rep code. Carried onto the task in customers.
     * @param {string} followUpAt - The day, YYYY-MM-DD. `null` clears it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Quote>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingFollowUp(id: string, assignee?: string, followUpAt?: string, idempotencyKey?: string): Promise<Models.Quote>;
    quotesPricingFollowUp(
        paramsOrFirst: { id: string, assignee?: string, followUpAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.Quote> {
        let params: { id: string, assignee?: string, followUpAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, assignee?: string, followUpAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                assignee: rest[0] as string,
                followUpAt: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const assignee = params.assignee;
        const followUpAt = params.followUpAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/follow-up'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof followUpAt !== 'undefined') {
            apiPayload['follow_up_at'] = followUpAt;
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
     * Adds one position while the quote is `requested` or `in_review`. The line is the shape a quote's lines always take — the caller names the article (`name`, else `sku`, is required); this app does not read the catalogue. It goes in after the last position and the quote re-totals. A sent quote takes no new position: it changes by pricing it again, which leaves a revision. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The quote.
     * @param {object} params.configuration - What was configured on this line, in the configurator's vocabulary.
     * @param {number} params.discountPercent - A discount on the list price instead of a quoted price.
     * @param {string} params.externalId - The key this position has in the system that owns it. Left out on anything this shop raised itself.
     * @param {object} params.externalRefs - Every other system that knows this position, keyed by system name.
     * @param {number} params.leadTimeDays - Quoted delivery time in days.
     * @param {number} params.listPrice - The catalogue price per unit. Leave it out for a position that has none — that is what "price on request" is.
     * @param {object} params.metadata - Free-form data carried with the line.
     * @param {string} params.name - What the position is called. Falls back to the SKU.
     * @param {number} params.position - Sort order. Left out, positions are numbered in steps of ten.
     * @param {PriceReason} params.priceReason - Why the price is what it is.
     * @param {string} params.productId - The catalogue product, when the line names one.
     * @param {number} params.quantity - How many units. 1 when left out.
     * @param {number} params.quotedPrice - A negotiated price, when the caller already knows one. Normally set later, by pricing.
     * @param {string} params.sku - The article number. Free text.
     * @param {object} params.sourceData - What the source said, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to hand back in `If-Match`.
     * @param {string} params.sourceSyncedAt - When this position was last confirmed against its source.
     * @param {number} params.taxRate - The rate in percent.
     * @param {string} params.unit - The unit the quantity is counted in.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteItem>}
     */
    quotesPricingAddItem(params: { id: string, configuration?: object, discountPercent?: number, externalId?: string, externalRefs?: object, leadTimeDays?: number, listPrice?: number, metadata?: object, name?: string, position?: number, priceReason?: PriceReason, productId?: string, quantity?: number, quotedPrice?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxRate?: number, unit?: string, idempotencyKey?: string }): Promise<Models.QuoteItem>;
    /**
     * Adds one position while the quote is `requested` or `in_review`. The line is the shape a quote's lines always take — the caller names the article (`name`, else `sku`, is required); this app does not read the catalogue. It goes in after the last position and the quote re-totals. A sent quote takes no new position: it changes by pricing it again, which leaves a revision. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The quote.
     * @param {object} configuration - What was configured on this line, in the configurator's vocabulary.
     * @param {number} discountPercent - A discount on the list price instead of a quoted price.
     * @param {string} externalId - The key this position has in the system that owns it. Left out on anything this shop raised itself.
     * @param {object} externalRefs - Every other system that knows this position, keyed by system name.
     * @param {number} leadTimeDays - Quoted delivery time in days.
     * @param {number} listPrice - The catalogue price per unit. Leave it out for a position that has none — that is what "price on request" is.
     * @param {object} metadata - Free-form data carried with the line.
     * @param {string} name - What the position is called. Falls back to the SKU.
     * @param {number} position - Sort order. Left out, positions are numbered in steps of ten.
     * @param {PriceReason} priceReason - Why the price is what it is.
     * @param {string} productId - The catalogue product, when the line names one.
     * @param {number} quantity - How many units. 1 when left out.
     * @param {number} quotedPrice - A negotiated price, when the caller already knows one. Normally set later, by pricing.
     * @param {string} sku - The article number. Free text.
     * @param {object} sourceData - What the source said, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to hand back in `If-Match`.
     * @param {string} sourceSyncedAt - When this position was last confirmed against its source.
     * @param {number} taxRate - The rate in percent.
     * @param {string} unit - The unit the quantity is counted in.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingAddItem(id: string, configuration?: object, discountPercent?: number, externalId?: string, externalRefs?: object, leadTimeDays?: number, listPrice?: number, metadata?: object, name?: string, position?: number, priceReason?: PriceReason, productId?: string, quantity?: number, quotedPrice?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxRate?: number, unit?: string, idempotencyKey?: string): Promise<Models.QuoteItem>;
    quotesPricingAddItem(
        paramsOrFirst: { id: string, configuration?: object, discountPercent?: number, externalId?: string, externalRefs?: object, leadTimeDays?: number, listPrice?: number, metadata?: object, name?: string, position?: number, priceReason?: PriceReason, productId?: string, quantity?: number, quotedPrice?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxRate?: number, unit?: string, idempotencyKey?: string } | string,
        ...rest: [(object)?, (number)?, (string)?, (object)?, (number)?, (number)?, (object)?, (string)?, (number)?, (PriceReason)?, (string)?, (number)?, (number)?, (string)?, (object)?, (string)?, (number)?, (string)?, (string)?]    
    ): Promise<Models.QuoteItem> {
        let params: { id: string, configuration?: object, discountPercent?: number, externalId?: string, externalRefs?: object, leadTimeDays?: number, listPrice?: number, metadata?: object, name?: string, position?: number, priceReason?: PriceReason, productId?: string, quantity?: number, quotedPrice?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxRate?: number, unit?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, configuration?: object, discountPercent?: number, externalId?: string, externalRefs?: object, leadTimeDays?: number, listPrice?: number, metadata?: object, name?: string, position?: number, priceReason?: PriceReason, productId?: string, quantity?: number, quotedPrice?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxRate?: number, unit?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                configuration: rest[0] as object,
                discountPercent: rest[1] as number,
                externalId: rest[2] as string,
                externalRefs: rest[3] as object,
                leadTimeDays: rest[4] as number,
                listPrice: rest[5] as number,
                metadata: rest[6] as object,
                name: rest[7] as string,
                position: rest[8] as number,
                priceReason: rest[9] as PriceReason,
                productId: rest[10] as string,
                quantity: rest[11] as number,
                quotedPrice: rest[12] as number,
                sku: rest[13] as string,
                sourceData: rest[14] as object,
                sourceSyncedAt: rest[15] as string,
                taxRate: rest[16] as number,
                unit: rest[17] as string,
                idempotencyKey: rest[18] as string            
            };
        }
        
        const id = params.id;
        const configuration = params.configuration;
        const discountPercent = params.discountPercent;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const leadTimeDays = params.leadTimeDays;
        const listPrice = params.listPrice;
        const metadata = params.metadata;
        const name = params.name;
        const position = params.position;
        const priceReason = params.priceReason;
        const productId = params.productId;
        const quantity = params.quantity;
        const quotedPrice = params.quotedPrice;
        const sku = params.sku;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const taxRate = params.taxRate;
        const unit = params.unit;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/items'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof leadTimeDays !== 'undefined') {
            apiPayload['lead_time_days'] = leadTimeDays;
        }
        if (typeof listPrice !== 'undefined') {
            apiPayload['list_price'] = listPrice;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof priceReason !== 'undefined') {
            apiPayload['price_reason'] = priceReason;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof quotedPrice !== 'undefined') {
            apiPayload['quoted_price'] = quotedPrice;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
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
     * The desk calculating line by line. Sets the quantity, the negotiated price (or the discount on the list price, which moves it), its reason and the lead time of one position, re-totals the line and the quote, and tells nobody: no event, no trail entry, no status change. Allowed while the quote is `requested` or `in_review`; the buyer learns of it when the quote is sent through `POST /quotes/quotes/{id}/price`. A sent quote keeps the figures the buyer holds: it is priced again through that route, which leaves a revision. A key left out keeps what it has; `null` clears it, and a position without a negotiated price counts at its list price. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.itemId - The position.
     * @param {number} params.discountPercent - The discount on the list price, in percent. Sets the negotiated price to the list price less this share; ignored when `quoted_price` is sent too. `null` clears both.
     * @param {number} params.effectiveDiscountPercent - The same as `discount_percent`, under the name of the discount the position counts at; ignored when `discount_percent` is sent too.
     * @param {number} params.leadTimeDays - Quoted delivery time in days.
     * @param {PriceReason} params.priceReason - Why that price.
     * @param {number} params.quantity - How many units the position is for.
     * @param {number} params.quotedPrice - The negotiated price per unit, net. `null` falls back to the list price.
     * @param {number} params.unitPrice - The same as `quoted_price`, under the name of the price the position counts at; ignored when `quoted_price` is sent too.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteItem>}
     */
    quotesPricingItem(params: { id: string, itemId: string, discountPercent?: number, effectiveDiscountPercent?: number, leadTimeDays?: number, priceReason?: PriceReason, quantity?: number, quotedPrice?: number, unitPrice?: number, idempotencyKey?: string }): Promise<Models.QuoteItem>;
    /**
     * The desk calculating line by line. Sets the quantity, the negotiated price (or the discount on the list price, which moves it), its reason and the lead time of one position, re-totals the line and the quote, and tells nobody: no event, no trail entry, no status change. Allowed while the quote is `requested` or `in_review`; the buyer learns of it when the quote is sent through `POST /quotes/quotes/{id}/price`. A sent quote keeps the figures the buyer holds: it is priced again through that route, which leaves a revision. A key left out keeps what it has; `null` clears it, and a position without a negotiated price counts at its list price. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} id - The quote.
     * @param {string} itemId - The position.
     * @param {number} discountPercent - The discount on the list price, in percent. Sets the negotiated price to the list price less this share; ignored when `quoted_price` is sent too. `null` clears both.
     * @param {number} effectiveDiscountPercent - The same as `discount_percent`, under the name of the discount the position counts at; ignored when `discount_percent` is sent too.
     * @param {number} leadTimeDays - Quoted delivery time in days.
     * @param {PriceReason} priceReason - Why that price.
     * @param {number} quantity - How many units the position is for.
     * @param {number} quotedPrice - The negotiated price per unit, net. `null` falls back to the list price.
     * @param {number} unitPrice - The same as `quoted_price`, under the name of the price the position counts at; ignored when `quoted_price` is sent too.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingItem(id: string, itemId: string, discountPercent?: number, effectiveDiscountPercent?: number, leadTimeDays?: number, priceReason?: PriceReason, quantity?: number, quotedPrice?: number, unitPrice?: number, idempotencyKey?: string): Promise<Models.QuoteItem>;
    quotesPricingItem(
        paramsOrFirst: { id: string, itemId: string, discountPercent?: number, effectiveDiscountPercent?: number, leadTimeDays?: number, priceReason?: PriceReason, quantity?: number, quotedPrice?: number, unitPrice?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (number)?, (number)?, (PriceReason)?, (number)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.QuoteItem> {
        let params: { id: string, itemId: string, discountPercent?: number, effectiveDiscountPercent?: number, leadTimeDays?: number, priceReason?: PriceReason, quantity?: number, quotedPrice?: number, unitPrice?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, itemId: string, discountPercent?: number, effectiveDiscountPercent?: number, leadTimeDays?: number, priceReason?: PriceReason, quantity?: number, quotedPrice?: number, unitPrice?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                itemId: rest[0] as string,
                discountPercent: rest[1] as number,
                effectiveDiscountPercent: rest[2] as number,
                leadTimeDays: rest[3] as number,
                priceReason: rest[4] as PriceReason,
                quantity: rest[5] as number,
                quotedPrice: rest[6] as number,
                unitPrice: rest[7] as number,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const itemId = params.itemId;
        const discountPercent = params.discountPercent;
        const effectiveDiscountPercent = params.effectiveDiscountPercent;
        const leadTimeDays = params.leadTimeDays;
        const priceReason = params.priceReason;
        const quantity = params.quantity;
        const quotedPrice = params.quotedPrice;
        const unitPrice = params.unitPrice;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof itemId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "itemId"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/items/{item_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{item_id}', encodeURIComponent(Client.simpleValue(itemId)));
        const apiPayload: Payload = {};
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof effectiveDiscountPercent !== 'undefined') {
            apiPayload['effective_discount_percent'] = effectiveDiscountPercent;
        }
        if (typeof leadTimeDays !== 'undefined') {
            apiPayload['lead_time_days'] = leadTimeDays;
        }
        if (typeof priceReason !== 'undefined') {
            apiPayload['price_reason'] = priceReason;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof quotedPrice !== 'undefined') {
            apiPayload['quoted_price'] = quotedPrice;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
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
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The merchant's side of the desk, and THE designated override point of this app: a tenant whose prices come out of an ERP replaces this one capability at the gateway and keeps everything else. Sets a negotiated price per position, a validity, and the note the customer reads. Re-pricing a quote the buyer has already seen writes a new revision by default, so every round of a negotiation stays readable. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404. Sending binds the discount limits: no position may be discounted above the tenant's central limit (setting `max_discount_percent`, 422 `discount_above_limit`), whoever sends it. A sales user is held to their own limit from their roles (`discount_percent`, never above the central one; the central one when they have none); above it they need `revenexx.quotes.release`, or a release granted for exactly the positions they send (`POST /quotes/quotes/{id}/release-request`), else 403 `discount_release_required` with the open release in `details.release`. A refused round writes nothing. Sending closes the quote's open releases: the one it went out under is `used`, any other `lapsed`.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.externalId - The key this quote has in the system that owns it. Left out on anything this shop raised itself.
     * @param {object} params.externalRefs - Every other system that knows this quote, keyed by system name.
     * @param {Models.PriceLine[]} params.items - The positions to price. A position left out keeps what it has.
     * @param {string} params.sellerNote - What the customer reads with the quote.
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the address lines frozen on this send print in capitals: a destination's capitalised fields when the quote goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Anything that is not a country's code is a 400.
     * @param {number} params.shippingAmount - Carriage quoted alongside the goods, net. It enters `grand_total` and the first order out of the quote.
     * @param {number} params.shippingTaxRate - The rate carriage is taxed at, in percent (0–100).
     * @param {object} params.sourceData - What the source said, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to hand back in `If-Match`.
     * @param {string} params.sourceSyncedAt - When this quote was last confirmed against its source.
     * @param {string} params.validUntil - When the offer stops standing. Left out, the configured default validity is used.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteDetail>}
     */
    quotesPricingPrice(params: { id: string, externalId?: string, externalRefs?: object, items?: Models.PriceLine[], sellerNote?: string, senderCountry?: string, shippingAmount?: number, shippingTaxRate?: number, sourceData?: object, sourceSyncedAt?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.QuoteDetail>;
    /**
     * The merchant's side of the desk, and THE designated override point of this app: a tenant whose prices come out of an ERP replaces this one capability at the gateway and keeps everything else. Sets a negotiated price per position, a validity, and the note the customer reads. Re-pricing a quote the buyer has already seen writes a new revision by default, so every round of a negotiation stays readable. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404. Sending binds the discount limits: no position may be discounted above the tenant's central limit (setting `max_discount_percent`, 422 `discount_above_limit`), whoever sends it. A sales user is held to their own limit from their roles (`discount_percent`, never above the central one; the central one when they have none); above it they need `revenexx.quotes.release`, or a release granted for exactly the positions they send (`POST /quotes/quotes/{id}/release-request`), else 403 `discount_release_required` with the open release in `details.release`. A refused round writes nothing. Sending closes the quote's open releases: the one it went out under is `used`, any other `lapsed`.
     *
     * @param {string} id - The quote.
     * @param {string} externalId - The key this quote has in the system that owns it. Left out on anything this shop raised itself.
     * @param {object} externalRefs - Every other system that knows this quote, keyed by system name.
     * @param {Models.PriceLine[]} items - The positions to price. A position left out keeps what it has.
     * @param {string} sellerNote - What the customer reads with the quote.
     * @param {string} senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the address lines frozen on this send print in capitals: a destination's capitalised fields when the quote goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Anything that is not a country's code is a 400.
     * @param {number} shippingAmount - Carriage quoted alongside the goods, net. It enters `grand_total` and the first order out of the quote.
     * @param {number} shippingTaxRate - The rate carriage is taxed at, in percent (0–100).
     * @param {object} sourceData - What the source said, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to hand back in `If-Match`.
     * @param {string} sourceSyncedAt - When this quote was last confirmed against its source.
     * @param {string} validUntil - When the offer stops standing. Left out, the configured default validity is used.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteDetail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingPrice(id: string, externalId?: string, externalRefs?: object, items?: Models.PriceLine[], sellerNote?: string, senderCountry?: string, shippingAmount?: number, shippingTaxRate?: number, sourceData?: object, sourceSyncedAt?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.QuoteDetail>;
    quotesPricingPrice(
        paramsOrFirst: { id: string, externalId?: string, externalRefs?: object, items?: Models.PriceLine[], sellerNote?: string, senderCountry?: string, shippingAmount?: number, shippingTaxRate?: number, sourceData?: object, sourceSyncedAt?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (Models.PriceLine[])?, (string)?, (string)?, (number)?, (number)?, (object)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.QuoteDetail> {
        let params: { id: string, externalId?: string, externalRefs?: object, items?: Models.PriceLine[], sellerNote?: string, senderCountry?: string, shippingAmount?: number, shippingTaxRate?: number, sourceData?: object, sourceSyncedAt?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, externalId?: string, externalRefs?: object, items?: Models.PriceLine[], sellerNote?: string, senderCountry?: string, shippingAmount?: number, shippingTaxRate?: number, sourceData?: object, sourceSyncedAt?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                externalId: rest[0] as string,
                externalRefs: rest[1] as object,
                items: rest[2] as Models.PriceLine[],
                sellerNote: rest[3] as string,
                senderCountry: rest[4] as string,
                shippingAmount: rest[5] as number,
                shippingTaxRate: rest[6] as number,
                sourceData: rest[7] as object,
                sourceSyncedAt: rest[8] as string,
                validUntil: rest[9] as string,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const id = params.id;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const items = params.items;
        const sellerNote = params.sellerNote;
        const senderCountry = params.senderCountry;
        const shippingAmount = params.shippingAmount;
        const shippingTaxRate = params.shippingTaxRate;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/price'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"externalId":{"wire":"external_id","children":null},"externalRefs":{"wire":"external_refs","children":null},"leadTimeDays":{"wire":"lead_time_days","children":null},"priceReason":{"wire":"price_reason","children":null},"quotedPrice":{"wire":"quoted_price","children":null},"sourceData":{"wire":"source_data","children":null},"sourceSyncedAt":{"wire":"source_synced_at","children":null}});
        }
        if (typeof sellerNote !== 'undefined') {
            apiPayload['seller_note'] = sellerNote;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shippingAmount !== 'undefined') {
            apiPayload['shipping_amount'] = shippingAmount;
        }
        if (typeof shippingTaxRate !== 'undefined') {
            apiPayload['shipping_tax_rate'] = shippingTaxRate;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * Claims a request: it moves out of the unattended queue and gets an owner, which is what a sales worklist filters by. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.ownerId - Who takes it. The caller when left out.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Quote>}
     */
    quotesPricingReview(params: { id: string, ownerId?: string, idempotencyKey?: string }): Promise<Models.Quote>;
    /**
     * Claims a request: it moves out of the unattended queue and gets an owner, which is what a sales worklist filters by. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} id - The quote.
     * @param {string} ownerId - Who takes it. The caller when left out.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Quote>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingReview(id: string, ownerId?: string, idempotencyKey?: string): Promise<Models.Quote>;
    quotesPricingReview(
        paramsOrFirst: { id: string, ownerId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Quote> {
        let params: { id: string, ownerId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, ownerId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                ownerId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const ownerId = params.ownerId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/review'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof ownerId !== 'undefined') {
            apiPayload['owner_id'] = ownerId;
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
     * Announces `quote.expiring` now, with `manual: true`, instead of waiting for the sweep — so whatever mails the expiry warning mails this too — and writes it to the trail the buyer reads. Only for a quote the buyer holds (`quoted`, `partially_accepted`). A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The quote.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Reminder>}
     */
    quotesPricingRemind(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Reminder>;
    /**
     * Announces `quote.expiring` now, with `manual: true`, instead of waiting for the sweep — so whatever mails the expiry warning mails this too — and writes it to the trail the buyer reads. Only for a quote the buyer holds (`quoted`, `partially_accepted`). A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The quote.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Reminder>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesPricingRemind(id: string, data: object, idempotencyKey?: string): Promise<Models.Reminder>;
    quotesPricingRemind(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.Reminder> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/send-reminder'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
