import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class QuotesReleases {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * A sales user whose quote on the desk (`requested`, `in_review`) has a position discounted above their own limit, within the central one, and who does not hold `revenexx.quotes.release`, asks for it to be released. The request is recorded with the quote's revision and a fingerprint of its prices and positions, the quote shows `release_status: requested`, and everyone who holds `revenexx.quotes.release` with a scope covering the quote's customer is told by push and in their inbox (occasion `quotes.release_requested`), the requester left out. The request stands whether or not anyone could be told; `notified` says how many were, `approvers` how many there are (null when they could not be asked). Asked again for the same positions, the open request is answered (200, `repeated: true`) and nobody is told twice; asked for changed positions, the earlier request lapses and a new one is made. Only a sales user asks; the back office sends within the central limit itself. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.note - What the requester tells whoever decides, e.g. why the discount is worth it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseRequested>}
     */
    quotesReleasesRequest(params: { id: string, note?: string, idempotencyKey?: string }): Promise<Models.QuoteReleaseRequested>;
    /**
     * A sales user whose quote on the desk (`requested`, `in_review`) has a position discounted above their own limit, within the central one, and who does not hold `revenexx.quotes.release`, asks for it to be released. The request is recorded with the quote's revision and a fingerprint of its prices and positions, the quote shows `release_status: requested`, and everyone who holds `revenexx.quotes.release` with a scope covering the quote's customer is told by push and in their inbox (occasion `quotes.release_requested`), the requester left out. The request stands whether or not anyone could be told; `notified` says how many were, `approvers` how many there are (null when they could not be asked). Asked again for the same positions, the open request is answered (200, `repeated: true`) and nobody is told twice; asked for changed positions, the earlier request lapses and a new one is made. Only a sales user asks; the back office sends within the central limit itself. A SALES USER needs `revenexx.quotes.price` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404.
     *
     * @param {string} id - The quote.
     * @param {string} note - What the requester tells whoever decides, e.g. why the discount is worth it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseRequested>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesReleasesRequest(id: string, note?: string, idempotencyKey?: string): Promise<Models.QuoteReleaseRequested>;
    quotesReleasesRequest(
        paramsOrFirst: { id: string, note?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.QuoteReleaseRequested> {
        let params: { id: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                note: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/release-request'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     * The release requests, newest first. `status=requested` is an approver's worklist. A buyer is refused (403 `caller_not_accepted`). A SALES USER needs `revenexx.quotes.read` (403 `permission_missing` without it) and reads only the releases of the organizations in the data scope the gateway states for that key.
     *
     * @param {string} params.status - One state or several, separated by commas: requested, released, declined, lapsed, used.
     * @param {string} params.quoteId - The releases of one quote.
     * @param {string} params.organizationId - The releases of one customer.
     * @param {string} params.requestedBy - The releases one person asked for.
     * @param {string} params.decidedBy - The releases one person decided.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseList>}
     */
    quotesReleasesList(params?: { status?: string, quoteId?: string, organizationId?: string, requestedBy?: string, decidedBy?: string, limit?: number, offset?: number }): Promise<Models.QuoteReleaseList>;
    /**
     * The release requests, newest first. `status=requested` is an approver's worklist. A buyer is refused (403 `caller_not_accepted`). A SALES USER needs `revenexx.quotes.read` (403 `permission_missing` without it) and reads only the releases of the organizations in the data scope the gateway states for that key.
     *
     * @param {string} status - One state or several, separated by commas: requested, released, declined, lapsed, used.
     * @param {string} quoteId - The releases of one quote.
     * @param {string} organizationId - The releases of one customer.
     * @param {string} requestedBy - The releases one person asked for.
     * @param {string} decidedBy - The releases one person decided.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesReleasesList(status?: string, quoteId?: string, organizationId?: string, requestedBy?: string, decidedBy?: string, limit?: number, offset?: number): Promise<Models.QuoteReleaseList>;
    quotesReleasesList(
        paramsOrFirst?: { status?: string, quoteId?: string, organizationId?: string, requestedBy?: string, decidedBy?: string, limit?: number, offset?: number } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (number)?, (number)?]    
    ): Promise<Models.QuoteReleaseList> {
        let params: { status?: string, quoteId?: string, organizationId?: string, requestedBy?: string, decidedBy?: string, limit?: number, offset?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { status?: string, quoteId?: string, organizationId?: string, requestedBy?: string, decidedBy?: string, limit?: number, offset?: number };
        } else {
            params = {
                status: paramsOrFirst as string,
                quoteId: rest[0] as string,
                organizationId: rest[1] as string,
                requestedBy: rest[2] as string,
                decidedBy: rest[3] as string,
                limit: rest[4] as number,
                offset: rest[5] as number            
            };
        }
        
        const status = params.status;
        const quoteId = params.quoteId;
        const organizationId = params.organizationId;
        const requestedBy = params.requestedBy;
        const decidedBy = params.decidedBy;
        const limit = params.limit;
        const offset = params.offset;


        const apiPath = '/v1/quotes/releases';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "quote_id", quoteId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "requested_by", requestedBy);
        Client.appendQuery(uri, "decided_by", decidedBy);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * One release request, as it stands. A buyer is refused (403 `caller_not_accepted`). A SALES USER needs `revenexx.quotes.read` (403 `permission_missing` without it) and reads only the releases of the organizations in the data scope the gateway states for that key.
     *
     * @param {string} params.id - The release.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteRelease>}
     */
    quotesReleasesGet(params: { id: string }): Promise<Models.QuoteRelease>;
    /**
     * One release request, as it stands. A buyer is refused (403 `caller_not_accepted`). A SALES USER needs `revenexx.quotes.read` (403 `permission_missing` without it) and reads only the releases of the organizations in the data scope the gateway states for that key.
     *
     * @param {string} id - The release.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteRelease>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesReleasesGet(id: string): Promise<Models.QuoteRelease>;
    quotesReleasesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.QuoteRelease> {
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

        const apiPath = '/v1/quotes/releases/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Someone who may release discounts declines a request, with a reason the requester reads. The quote shows `release_status: declined` and stays on the desk; the sales user prices it within their limit, or asks again. They are told (occasion `quotes.release_declined`; the reason is in the inbox entry, not in the push). Nobody declines their own request. A SALES USER needs `revenexx.quotes.release` (403 `permission_missing` without it) and reaches only the releases of the organizations in the data scope the gateway states for that key; any other is a 404.
     *
     * @param {string} params.id - The release.
     * @param {string} params.reason - Why the discount is not released, in the words the sales user reads.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseDeclined>}
     */
    quotesReleasesDecline(params: { id: string, reason: string, idempotencyKey?: string }): Promise<Models.QuoteReleaseDeclined>;
    /**
     * Someone who may release discounts declines a request, with a reason the requester reads. The quote shows `release_status: declined` and stays on the desk; the sales user prices it within their limit, or asks again. They are told (occasion `quotes.release_declined`; the reason is in the inbox entry, not in the push). Nobody declines their own request. A SALES USER needs `revenexx.quotes.release` (403 `permission_missing` without it) and reaches only the releases of the organizations in the data scope the gateway states for that key; any other is a 404.
     *
     * @param {string} id - The release.
     * @param {string} reason - Why the discount is not released, in the words the sales user reads.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseDeclined>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesReleasesDecline(id: string, reason: string, idempotencyKey?: string): Promise<Models.QuoteReleaseDeclined>;
    quotesReleasesDecline(
        paramsOrFirst: { id: string, reason: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.QuoteReleaseDeclined> {
        let params: { id: string, reason: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/quotes/releases/{id}/decline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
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
     * Someone who may release discounts releases a request: a sales user holding `revenexx.quotes.release` for the quote's customer, or the back office. The release holds for exactly the positions it was asked for: when a price or a position changed meanwhile, or the quote left the desk, it lapses instead (409 `release_lapsed`) and the sales user asks again. No release lifts the central limit (422). Nobody releases their own request. The quote shows `release_status: released`, the sales user may send it, and they are told (occasion `quotes.release_granted`); `requester_told` says whether the message was taken. A SALES USER needs `revenexx.quotes.release` (403 `permission_missing` without it) and reaches only the releases of the organizations in the data scope the gateway states for that key; any other is a 404.
     *
     * @param {string} params.id - The release.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseDecided>}
     */
    quotesReleasesRelease(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.QuoteReleaseDecided>;
    /**
     * Someone who may release discounts releases a request: a sales user holding `revenexx.quotes.release` for the quote's customer, or the back office. The release holds for exactly the positions it was asked for: when a price or a position changed meanwhile, or the quote left the desk, it lapses instead (409 `release_lapsed`) and the sales user asks again. No release lifts the central limit (422). Nobody releases their own request. The quote shows `release_status: released`, the sales user may send it, and they are told (occasion `quotes.release_granted`); `requester_told` says whether the message was taken. A SALES USER needs `revenexx.quotes.release` (403 `permission_missing` without it) and reaches only the releases of the organizations in the data scope the gateway states for that key; any other is a 404.
     *
     * @param {string} id - The release.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteReleaseDecided>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesReleasesRelease(id: string, data: object, idempotencyKey?: string): Promise<Models.QuoteReleaseDecided>;
    quotesReleasesRelease(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.QuoteReleaseDecided> {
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

        const apiPath = '/v1/quotes/releases/{id}/release'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
