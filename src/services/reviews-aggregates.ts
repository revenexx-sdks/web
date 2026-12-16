import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ReviewsAggregates {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * With `product_ids` (comma-separated, at most 200): one entry per product, zero for a product nobody reviewed. Without: the stored figures, paged, most reviewed first.
     *
     * @param {string} params.productIds - Comma-separated product ids.
     * @param {string} params.market - A market code; default `*`, all markets together.
     * @param {string} params.productId - Without product_ids: one product.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ReviewFigures[]; market?: string; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    reviewsAggregatesList(params?: { productIds?: string, market?: string, productId?: string, limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.ReviewFigures[]; market?: string; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * With `product_ids` (comma-separated, at most 200): one entry per product, zero for a product nobody reviewed. Without: the stored figures, paged, most reviewed first.
     *
     * @param {string} productIds - Comma-separated product ids.
     * @param {string} market - A market code; default `*`, all markets together.
     * @param {string} productId - Without product_ids: one product.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ReviewFigures[]; market?: string; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsAggregatesList(productIds?: string, market?: string, productId?: string, limit?: number, offset?: number, order?: string): Promise<{ items?: Models.ReviewFigures[]; market?: string; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    reviewsAggregatesList(
        paramsOrFirst?: { productIds?: string, market?: string, productId?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ items?: Models.ReviewFigures[]; market?: string; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { productIds?: string, market?: string, productId?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { productIds?: string, market?: string, productId?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                productIds: paramsOrFirst as string,
                market: rest[0] as string,
                productId: rest[1] as string,
                limit: rest[2] as number,
                offset: rest[3] as number,
                order: rest[4] as string            
            };
        }
        
        const productIds = params.productIds;
        const market = params.market;
        const productId = params.productId;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/reviews/aggregates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "product_ids", productIds);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * For the named products, or for every product with reviews or figures (up to 1000 per call).
     *
     * @param {string[]} params.productIds - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ changed?: number; products?: number }>}
     */
    reviewsAggregatesRebuild(params?: { productIds?: string[], idempotencyKey?: string }): Promise<{ changed?: number; products?: number }>;
    /**
     * For the named products, or for every product with reviews or figures (up to 1000 per call).
     *
     * @param {string[]} productIds - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ changed?: number; products?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsAggregatesRebuild(productIds?: string[], idempotencyKey?: string): Promise<{ changed?: number; products?: number }>;
    reviewsAggregatesRebuild(
        paramsOrFirst?: { productIds?: string[], idempotencyKey?: string } | string[],
        ...rest: [(string)?]    
    ): Promise<{ changed?: number; products?: number }> {
        let params: { productIds?: string[], idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { productIds?: string[], idempotencyKey?: string };
        } else {
            params = {
                productIds: paramsOrFirst as string[],
                idempotencyKey: rest[0] as string            
            };
        }
        
        const productIds = params.productIds;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/reviews/aggregates/rebuild';
        const apiPayload: Payload = {};
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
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
     * The figures of the review's product across all markets as plain numbers: the count of published reviews, their average, how many come from a confirmed purchase, and their spread over the stars, five down to one, each with its count and share; the entry of the review's own stars is marked `mine`. A product with no published review answers zero figures and an empty `distribution`. The answer carries no wording or styling: a screen words and draws it.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewStarFigures>}
     */
    reviewsAggregatesReviewStars(params: { id: string }): Promise<Models.ReviewStarFigures>;
    /**
     * The figures of the review's product across all markets as plain numbers: the count of published reviews, their average, how many come from a confirmed purchase, and their spread over the stars, five down to one, each with its count and share; the entry of the review's own stars is marked `mine`. A product with no published review answers zero figures and an empty `distribution`. The answer carries no wording or styling: a screen words and draws it.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewStarFigures>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsAggregatesReviewStars(id: string): Promise<Models.ReviewStarFigures>;
    reviewsAggregatesReviewStars(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ReviewStarFigures> {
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

        const apiPath = '/v1/reviews/reviews/{id}/stars'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
