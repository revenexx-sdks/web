import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysWatches {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?product_id=&state=waiting`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.email - Keep only rows whose `email` equals this.
     * @param {string} params.productId - Keep only rows whose `product_id` equals this.
     * @param {string} params.sku - Keep only rows whose `sku` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.StockWatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysWatchesList(params?: { limit?: number, offset?: number, order?: string, id?: string, contactId?: string, email?: string, productId?: string, sku?: string, market?: string, state?: string, source?: string }): Promise<{ items?: Models.StockWatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Filter `?product_id=&state=waiting`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} email - Keep only rows whose `email` equals this.
     * @param {string} productId - Keep only rows whose `product_id` equals this.
     * @param {string} sku - Keep only rows whose `sku` equals this.
     * @param {string} market - Keep only rows whose `market` equals this.
     * @param {string} state - Keep only rows whose `state` equals this.
     * @param {string} source - Keep only rows whose `source` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.StockWatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysWatchesList(limit?: number, offset?: number, order?: string, id?: string, contactId?: string, email?: string, productId?: string, sku?: string, market?: string, state?: string, source?: string): Promise<{ items?: Models.StockWatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    journeysWatchesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, contactId?: string, email?: string, productId?: string, sku?: string, market?: string, state?: string, source?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.StockWatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, contactId?: string, email?: string, productId?: string, sku?: string, market?: string, state?: string, source?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, contactId?: string, email?: string, productId?: string, sku?: string, market?: string, state?: string, source?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                contactId: rest[3] as string,
                email: rest[4] as string,
                productId: rest[5] as string,
                sku: rest[6] as string,
                market: rest[7] as string,
                state: rest[8] as string,
                source: rest[9] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const contactId = params.contactId;
        const email = params.email;
        const productId = params.productId;
        const sku = params.sku;
        const market = params.market;
        const state = params.state;
        const source = params.source;


        const apiPath = '/v1/journeys/stock-watches';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "sku", sku);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "source", source);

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
     * What the storefront posts from a sold-out product page. A person already waiting for the product gets the existing request back.
     *
     * @param {string} params.contactId - 
     * @param {string} params.email - 
     * @param {string} params.market - 
     * @param {string} params.productId - 
     * @param {string} params.sku - 
     * @param {string} params.source - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StockWatch>}
     */
    journeysWatchesCreate(params?: { contactId?: string, email?: string, market?: string, productId?: string, sku?: string, source?: string, idempotencyKey?: string }): Promise<Models.StockWatch>;
    /**
     * What the storefront posts from a sold-out product page. A person already waiting for the product gets the existing request back.
     *
     * @param {string} contactId - 
     * @param {string} email - 
     * @param {string} market - 
     * @param {string} productId - 
     * @param {string} sku - 
     * @param {string} source - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StockWatch>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysWatchesCreate(contactId?: string, email?: string, market?: string, productId?: string, sku?: string, source?: string, idempotencyKey?: string): Promise<Models.StockWatch>;
    journeysWatchesCreate(
        paramsOrFirst?: { contactId?: string, email?: string, market?: string, productId?: string, sku?: string, source?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.StockWatch> {
        let params: { contactId?: string, email?: string, market?: string, productId?: string, sku?: string, source?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { contactId?: string, email?: string, market?: string, productId?: string, sku?: string, source?: string, idempotencyKey?: string };
        } else {
            params = {
                contactId: paramsOrFirst as string,
                email: rest[0] as string,
                market: rest[1] as string,
                productId: rest[2] as string,
                sku: rest[3] as string,
                source: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const contactId = params.contactId;
        const email = params.email;
        const market = params.market;
        const productId = params.productId;
        const sku = params.sku;
        const source = params.source;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/journeys/stock-watches';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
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
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    journeysWatchesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysWatchesDelete(id: string, idempotencyKey?: string): Promise<Models.DeleteResult>;
    journeysWatchesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.DeleteResult> {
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

        const apiPath = '/v1/journeys/stock-watches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @returns {Promise<Models.StockWatch>}
     */
    journeysWatchesGet(params: { id: string }): Promise<Models.StockWatch>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StockWatch>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysWatchesGet(id: string): Promise<Models.StockWatch>;
    journeysWatchesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.StockWatch> {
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

        const apiPath = '/v1/journeys/stock-watches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
