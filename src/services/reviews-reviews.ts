import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { ReviewsReviewsCreateSource } from '../enums/reviews-reviews-create-source';
import { ReviewsReviewsCreateState } from '../enums/reviews-reviews-create-state';

export class ReviewsReviews {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every review of this tenant in every state, without the trash unless `trashed` asks for it. Filter `?state=pending` for the moderation queue, `?product_id=`, `?contact_id=` (what the audiences rule reads), `?rating=`, `?verified_purchase=true`; every filter is an exact match. Free text and personal data are not filters (author_first_name, author_last_name, title, body, merchant_reply, rejection_reason, moderated_by, replied_by, deleted_by, deleted_by_id, purge_blocked_reason; refused with 400 `unknown_filter`): search the text with `?q=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.q - Search the title and the text of the reviews: case-insensitive, as a substring, 2 to 200 characters. Without `order` the matches come newest first; a search pages up to offset 1000.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.productId - Keep only rows whose `product_id` equals this.
     * @param {string} params.sku - Keep only rows whose `sku` equals this.
     * @param {string} params.productName - Keep only rows whose `product_name` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @param {string} params.orderNumber - Keep only rows whose `order_number` equals this.
     * @param {string} params.requestId - Keep only rows whose `request_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.rating - Keep only rows whose `rating` equals this.
     * @param {string} params.locale - Keep only rows whose `locale` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.verifiedPurchase - Keep only rows whose `verified_purchase` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @param {string} params.trashBatch - Keep only rows whose `trash_batch` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Review[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    reviewsReviewsList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, q?: string, id?: string, productId?: string, sku?: string, productName?: string, orderId?: string, orderNumber?: string, requestId?: string, contactId?: string, organizationId?: string, rating?: string, locale?: string, market?: string, verifiedPurchase?: string, source?: string, state?: string, externalId?: string, trashBatch?: string }): Promise<{ items?: Models.Review[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every review of this tenant in every state, without the trash unless `trashed` asks for it. Filter `?state=pending` for the moderation queue, `?product_id=`, `?contact_id=` (what the audiences rule reads), `?rating=`, `?verified_purchase=true`; every filter is an exact match. Free text and personal data are not filters (author_first_name, author_last_name, title, body, merchant_reply, rejection_reason, moderated_by, replied_by, deleted_by, deleted_by_id, purge_blocked_reason; refused with 400 `unknown_filter`): search the text with `?q=`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} q - Search the title and the text of the reviews: case-insensitive, as a substring, 2 to 200 characters. Without `order` the matches come newest first; a search pages up to offset 1000.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} productId - Keep only rows whose `product_id` equals this.
     * @param {string} sku - Keep only rows whose `sku` equals this.
     * @param {string} productName - Keep only rows whose `product_name` equals this.
     * @param {string} orderId - Keep only rows whose `order_id` equals this.
     * @param {string} orderNumber - Keep only rows whose `order_number` equals this.
     * @param {string} requestId - Keep only rows whose `request_id` equals this.
     * @param {string} contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} rating - Keep only rows whose `rating` equals this.
     * @param {string} locale - Keep only rows whose `locale` equals this.
     * @param {string} market - Keep only rows whose `market` equals this.
     * @param {string} verifiedPurchase - Keep only rows whose `verified_purchase` equals this.
     * @param {string} source - Keep only rows whose `source` equals this.
     * @param {string} state - Keep only rows whose `state` equals this.
     * @param {string} externalId - Keep only rows whose `external_id` equals this.
     * @param {string} trashBatch - Keep only rows whose `trash_batch` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Review[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsList(limit?: number, offset?: number, order?: string, trashed?: Trashed, q?: string, id?: string, productId?: string, sku?: string, productName?: string, orderId?: string, orderNumber?: string, requestId?: string, contactId?: string, organizationId?: string, rating?: string, locale?: string, market?: string, verifiedPurchase?: string, source?: string, state?: string, externalId?: string, trashBatch?: string): Promise<{ items?: Models.Review[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    reviewsReviewsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, q?: string, id?: string, productId?: string, sku?: string, productName?: string, orderId?: string, orderNumber?: string, requestId?: string, contactId?: string, organizationId?: string, rating?: string, locale?: string, market?: string, verifiedPurchase?: string, source?: string, state?: string, externalId?: string, trashBatch?: string } | number,
        ...rest: [(number)?, (string)?, (Trashed)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.Review[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, trashed?: Trashed, q?: string, id?: string, productId?: string, sku?: string, productName?: string, orderId?: string, orderNumber?: string, requestId?: string, contactId?: string, organizationId?: string, rating?: string, locale?: string, market?: string, verifiedPurchase?: string, source?: string, state?: string, externalId?: string, trashBatch?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, trashed?: Trashed, q?: string, id?: string, productId?: string, sku?: string, productName?: string, orderId?: string, orderNumber?: string, requestId?: string, contactId?: string, organizationId?: string, rating?: string, locale?: string, market?: string, verifiedPurchase?: string, source?: string, state?: string, externalId?: string, trashBatch?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                trashed: rest[2] as Trashed,
                q: rest[3] as string,
                id: rest[4] as string,
                productId: rest[5] as string,
                sku: rest[6] as string,
                productName: rest[7] as string,
                orderId: rest[8] as string,
                orderNumber: rest[9] as string,
                requestId: rest[10] as string,
                contactId: rest[11] as string,
                organizationId: rest[12] as string,
                rating: rest[13] as string,
                locale: rest[14] as string,
                market: rest[15] as string,
                verifiedPurchase: rest[16] as string,
                source: rest[17] as string,
                state: rest[18] as string,
                externalId: rest[19] as string,
                trashBatch: rest[20] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const trashed = params.trashed;
        const q = params.q;
        const id = params.id;
        const productId = params.productId;
        const sku = params.sku;
        const productName = params.productName;
        const orderId = params.orderId;
        const orderNumber = params.orderNumber;
        const requestId = params.requestId;
        const contactId = params.contactId;
        const organizationId = params.organizationId;
        const rating = params.rating;
        const locale = params.locale;
        const market = params.market;
        const verifiedPurchase = params.verifiedPurchase;
        const source = params.source;
        const state = params.state;
        const externalId = params.externalId;
        const trashBatch = params.trashBatch;


        const apiPath = '/v1/reviews/reviews';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "sku", sku);
        Client.appendQuery(uri, "product_name", productName);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "order_number", orderNumber);
        Client.appendQuery(uri, "request_id", requestId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "rating", rating);
        Client.appendQuery(uri, "locale", locale);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "verified_purchase", verifiedPurchase);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "trash_batch", trashBatch);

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
     * For reviews collected elsewhere. The purchase is verified only when `order_id` and `contact_id` name a completed order of that contact holding the product — never because a caller says so.
     *
     * @param {string} params.productId - 
     * @param {number | string} params.rating - Stars, a whole number from 1 to 5. A form may send it as text ("4").
     * @param {string} params.authorFirstName - 
     * @param {string} params.authorLastName - 
     * @param {string} params.body - 
     * @param {string} params.contactId - 
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {object} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} params.locale - 
     * @param {string} params.market - 
     * @param {string} params.orderId - 
     * @param {string} params.productName - 
     * @param {string} params.publishedAt - 
     * @param {string} params.sku - 
     * @param {ReviewsReviewsCreateSource} params.source - Empty is `admin`.
     * @param {object} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {ReviewsReviewsCreateState} params.state - Empty is `pending`.
     * @param {string} params.title - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     */
    reviewsReviewsCreate(params: { productId: string, rating: number | string, authorFirstName?: string, authorLastName?: string, body?: string, contactId?: string, externalId?: string, externalRefs?: object, locale?: string, market?: string, orderId?: string, productName?: string, publishedAt?: string, sku?: string, source?: ReviewsReviewsCreateSource, sourceData?: object, sourceSyncedAt?: string, state?: ReviewsReviewsCreateState, title?: string, idempotencyKey?: string }): Promise<Models.Review>;
    /**
     * For reviews collected elsewhere. The purchase is verified only when `order_id` and `contact_id` name a completed order of that contact holding the product — never because a caller says so.
     *
     * @param {string} productId - 
     * @param {number | string} rating - Stars, a whole number from 1 to 5. A form may send it as text ("4").
     * @param {string} authorFirstName - 
     * @param {string} authorLastName - 
     * @param {string} body - 
     * @param {string} contactId - 
     * @param {string} externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {object} externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} locale - 
     * @param {string} market - 
     * @param {string} orderId - 
     * @param {string} productName - 
     * @param {string} publishedAt - 
     * @param {string} sku - 
     * @param {ReviewsReviewsCreateSource} source - Empty is `admin`.
     * @param {object} sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {ReviewsReviewsCreateState} state - Empty is `pending`.
     * @param {string} title - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsCreate(productId: string, rating: number | string, authorFirstName?: string, authorLastName?: string, body?: string, contactId?: string, externalId?: string, externalRefs?: object, locale?: string, market?: string, orderId?: string, productName?: string, publishedAt?: string, sku?: string, source?: ReviewsReviewsCreateSource, sourceData?: object, sourceSyncedAt?: string, state?: ReviewsReviewsCreateState, title?: string, idempotencyKey?: string): Promise<Models.Review>;
    reviewsReviewsCreate(
        paramsOrFirst: { productId: string, rating: number | string, authorFirstName?: string, authorLastName?: string, body?: string, contactId?: string, externalId?: string, externalRefs?: object, locale?: string, market?: string, orderId?: string, productName?: string, publishedAt?: string, sku?: string, source?: ReviewsReviewsCreateSource, sourceData?: object, sourceSyncedAt?: string, state?: ReviewsReviewsCreateState, title?: string, idempotencyKey?: string } | string,
        ...rest: [(number | string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (ReviewsReviewsCreateSource)?, (object)?, (string)?, (ReviewsReviewsCreateState)?, (string)?, (string)?]    
    ): Promise<Models.Review> {
        let params: { productId: string, rating: number | string, authorFirstName?: string, authorLastName?: string, body?: string, contactId?: string, externalId?: string, externalRefs?: object, locale?: string, market?: string, orderId?: string, productName?: string, publishedAt?: string, sku?: string, source?: ReviewsReviewsCreateSource, sourceData?: object, sourceSyncedAt?: string, state?: ReviewsReviewsCreateState, title?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { productId: string, rating: number | string, authorFirstName?: string, authorLastName?: string, body?: string, contactId?: string, externalId?: string, externalRefs?: object, locale?: string, market?: string, orderId?: string, productName?: string, publishedAt?: string, sku?: string, source?: ReviewsReviewsCreateSource, sourceData?: object, sourceSyncedAt?: string, state?: ReviewsReviewsCreateState, title?: string, idempotencyKey?: string };
        } else {
            params = {
                productId: paramsOrFirst as string,
                rating: rest[0] as number | string,
                authorFirstName: rest[1] as string,
                authorLastName: rest[2] as string,
                body: rest[3] as string,
                contactId: rest[4] as string,
                externalId: rest[5] as string,
                externalRefs: rest[6] as object,
                locale: rest[7] as string,
                market: rest[8] as string,
                orderId: rest[9] as string,
                productName: rest[10] as string,
                publishedAt: rest[11] as string,
                sku: rest[12] as string,
                source: rest[13] as ReviewsReviewsCreateSource,
                sourceData: rest[14] as object,
                sourceSyncedAt: rest[15] as string,
                state: rest[16] as ReviewsReviewsCreateState,
                title: rest[17] as string,
                idempotencyKey: rest[18] as string            
            };
        }
        
        const productId = params.productId;
        const rating = params.rating;
        const authorFirstName = params.authorFirstName;
        const authorLastName = params.authorLastName;
        const body = params.body;
        const contactId = params.contactId;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const locale = params.locale;
        const market = params.market;
        const orderId = params.orderId;
        const productName = params.productName;
        const publishedAt = params.publishedAt;
        const sku = params.sku;
        const source = params.source;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const state = params.state;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof productId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "productId"');
        }
        if (typeof rating === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rating"');
        }

        const apiPath = '/v1/reviews/reviews';
        const apiPayload: Payload = {};
        if (typeof authorFirstName !== 'undefined') {
            apiPayload['author_first_name'] = authorFirstName;
        }
        if (typeof authorLastName !== 'undefined') {
            apiPayload['author_last_name'] = authorLastName;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof productName !== 'undefined') {
            apiPayload['product_name'] = productName;
        }
        if (typeof publishedAt !== 'undefined') {
            apiPayload['published_at'] = publishedAt;
        }
        if (typeof rating !== 'undefined') {
            apiPayload['rating'] = rating;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof state !== 'undefined') {
            apiPayload['state'] = state;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * Deprecated: the hourly job and `POST /reviews/maintenance/run` do the same; this route stays until 2.0. Looks at the next `limit` reviews (default 500, by id after `after`) that miss `sku` or `product_name`, looks their products up from products in batches of 500 (`POST /v1/products/labels`) and fills what is missing; a value already there is kept, and a product the catalogue holds no name for leaves `product_name` empty rather than storing its SKU as one. Idempotent; only a filled review is written, and its `updated_at` moves. Continue with `after: next_after` until `done` is true: a review that cannot be named never holds back the ones behind it. Counts: `updated` reviews filled, `unresolved` reviews of a product the catalogue does not know, `unnamed` reviews whose product has no name to add, `unanswered` reviews whose lookup got no answer (not passed by `next_after`, so a retry asks again). The hourly job and `POST /reviews/maintenance/run` do the same for up to 2000 reviews per run.
     *
     * @param {string} params.after - The `next_after` of the previous call; leave out to start at the beginning.
     * @param {number} params.limit - Reviews to look at in this call (default 500).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ done?: boolean; next_after?: string | null; products?: number; scanned?: number; unanswered?: number; unnamed?: number; unresolved?: number; updated?: number }>}
     */
    reviewsReviewsBackfillProducts(params?: { after?: string, limit?: number, idempotencyKey?: string }): Promise<{ done?: boolean; next_after?: string | null; products?: number; scanned?: number; unanswered?: number; unnamed?: number; unresolved?: number; updated?: number }>;
    /**
     * Deprecated: the hourly job and `POST /reviews/maintenance/run` do the same; this route stays until 2.0. Looks at the next `limit` reviews (default 500, by id after `after`) that miss `sku` or `product_name`, looks their products up from products in batches of 500 (`POST /v1/products/labels`) and fills what is missing; a value already there is kept, and a product the catalogue holds no name for leaves `product_name` empty rather than storing its SKU as one. Idempotent; only a filled review is written, and its `updated_at` moves. Continue with `after: next_after` until `done` is true: a review that cannot be named never holds back the ones behind it. Counts: `updated` reviews filled, `unresolved` reviews of a product the catalogue does not know, `unnamed` reviews whose product has no name to add, `unanswered` reviews whose lookup got no answer (not passed by `next_after`, so a retry asks again). The hourly job and `POST /reviews/maintenance/run` do the same for up to 2000 reviews per run.
     *
     * @param {string} after - The `next_after` of the previous call; leave out to start at the beginning.
     * @param {number} limit - Reviews to look at in this call (default 500).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ done?: boolean; next_after?: string | null; products?: number; scanned?: number; unanswered?: number; unnamed?: number; unresolved?: number; updated?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsBackfillProducts(after?: string, limit?: number, idempotencyKey?: string): Promise<{ done?: boolean; next_after?: string | null; products?: number; scanned?: number; unanswered?: number; unnamed?: number; unresolved?: number; updated?: number }>;
    reviewsReviewsBackfillProducts(
        paramsOrFirst?: { after?: string, limit?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ done?: boolean; next_after?: string | null; products?: number; scanned?: number; unanswered?: number; unnamed?: number; unresolved?: number; updated?: number }> {
        let params: { after?: string, limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { after?: string, limit?: number, idempotencyKey?: string };
        } else {
            params = {
                after: paramsOrFirst as string,
                limit: rest[0] as number,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const after = params.after;
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/reviews/reviews/backfill-products';
        const apiPayload: Payload = {};
        if (typeof after !== 'undefined') {
            apiPayload['after'] = after;
        }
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
     * Every review in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    reviewsReviewsEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult>;
    /**
     * Every review in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsEmptyTrash(idempotencyKey?: string): Promise<Models.TrashEmptyResult>;
    reviewsReviewsEmptyTrash(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashEmptyResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/reviews/reviews/trash/empty';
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
     * What the nightly purge does, callable by hand: every review in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    reviewsReviewsPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult>;
    /**
     * What the nightly purge does, callable by hand: every review in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsPurge(idempotencyKey?: string): Promise<Models.TrashPurgeResult>;
    reviewsReviewsPurge(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashPurgeResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/reviews/reviews/trash/purge';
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
     * The first DELETE moves the review into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. Any review may go in, published or not; while it is in the trash it leaves the product page and the figures, which are recomputed. A DELETE on a review already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    reviewsReviewsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult>;
    /**
     * The first DELETE moves the review into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. Any review may go in, published or not; while it is in the trash it leaves the product page and the figures, which are recomputed. A DELETE on a review already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsDelete(id: string, idempotencyKey?: string): Promise<Models.TrashDeleteResult>;
    reviewsReviewsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashDeleteResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/reviews/reviews/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     */
    reviewsReviewsGet(params: { id: string }): Promise<Models.Review>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsGet(id: string): Promise<Models.Review>;
    reviewsReviewsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Review> {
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

        const apiPath = '/v1/reviews/reviews/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Clears the trash marks on the review. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    reviewsReviewsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult>;
    /**
     * Clears the trash marks on the review. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsReviewsRestore(id: string, idempotencyKey?: string): Promise<Models.TrashRestoreResult>;
    reviewsReviewsRestore(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashRestoreResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/reviews/reviews/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
