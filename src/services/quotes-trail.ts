import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { QuotesTrailAttachDirection } from '../enums/quotes-trail-attach-direction';
import { Visibility } from '../enums/visibility';

export class QuotesTrail {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Records a drawing, a datasheet or a signed document against the quote. This app stores the reference and serves no bytes — the file itself lives in whatever storage the tenant uses. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.fileRef - Where the file lives.
     * @param {string} params.filename - What to call it.
     * @param {number} params.byteSize - How large it is, in bytes.
     * @param {string} params.contentType - The media type.
     * @param {QuotesTrailAttachDirection} params.direction - Who put it there.
     * @param {object} params.metadata - Free-form data carried with the file — what a document management system needs to find it again.
     * @param {Visibility} params.visibility - Who sees it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteAttachment>}
     */
    quotesTrailAttach(params: { id: string, fileRef: string, filename: string, byteSize?: number, contentType?: string, direction?: QuotesTrailAttachDirection, metadata?: object, visibility?: Visibility, idempotencyKey?: string }): Promise<Models.QuoteAttachment>;
    /**
     * Records a drawing, a datasheet or a signed document against the quote. This app stores the reference and serves no bytes — the file itself lives in whatever storage the tenant uses. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The quote.
     * @param {string} fileRef - Where the file lives.
     * @param {string} filename - What to call it.
     * @param {number} byteSize - How large it is, in bytes.
     * @param {string} contentType - The media type.
     * @param {QuotesTrailAttachDirection} direction - Who put it there.
     * @param {object} metadata - Free-form data carried with the file — what a document management system needs to find it again.
     * @param {Visibility} visibility - Who sees it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteAttachment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesTrailAttach(id: string, fileRef: string, filename: string, byteSize?: number, contentType?: string, direction?: QuotesTrailAttachDirection, metadata?: object, visibility?: Visibility, idempotencyKey?: string): Promise<Models.QuoteAttachment>;
    quotesTrailAttach(
        paramsOrFirst: { id: string, fileRef: string, filename: string, byteSize?: number, contentType?: string, direction?: QuotesTrailAttachDirection, metadata?: object, visibility?: Visibility, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (number)?, (string)?, (QuotesTrailAttachDirection)?, (object)?, (Visibility)?, (string)?]    
    ): Promise<Models.QuoteAttachment> {
        let params: { id: string, fileRef: string, filename: string, byteSize?: number, contentType?: string, direction?: QuotesTrailAttachDirection, metadata?: object, visibility?: Visibility, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, fileRef: string, filename: string, byteSize?: number, contentType?: string, direction?: QuotesTrailAttachDirection, metadata?: object, visibility?: Visibility, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                fileRef: rest[0] as string,
                filename: rest[1] as string,
                byteSize: rest[2] as number,
                contentType: rest[3] as string,
                direction: rest[4] as QuotesTrailAttachDirection,
                metadata: rest[5] as object,
                visibility: rest[6] as Visibility,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const id = params.id;
        const fileRef = params.fileRef;
        const filename = params.filename;
        const byteSize = params.byteSize;
        const contentType = params.contentType;
        const direction = params.direction;
        const metadata = params.metadata;
        const visibility = params.visibility;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof fileRef === 'undefined') {
            throw new RevenexxException('Missing required parameter: "fileRef"');
        }
        if (typeof filename === 'undefined') {
            throw new RevenexxException('Missing required parameter: "filename"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/attachments'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof byteSize !== 'undefined') {
            apiPayload['byte_size'] = byteSize;
        }
        if (typeof contentType !== 'undefined') {
            apiPayload['content_type'] = contentType;
        }
        if (typeof direction !== 'undefined') {
            apiPayload['direction'] = direction;
        }
        if (typeof fileRef !== 'undefined') {
            apiPayload['file_ref'] = fileRef;
        }
        if (typeof filename !== 'undefined') {
            apiPayload['filename'] = filename;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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
     * Adds an entry to the trail. `internal` is the merchant's own note and the customer never sees it; `customer` is what appears on the quote the buyer reads. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} params.id - The quote.
     * @param {string} params.body - What to write.
     * @param {string} params.actor - Which side wrote it.
     * @param {Visibility} params.visibility - Who sees it. Internal when left out.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteEvent>}
     */
    quotesTrailNote(params: { id: string, body: string, actor?: string, visibility?: Visibility, idempotencyKey?: string }): Promise<Models.QuoteEvent>;
    /**
     * Adds an entry to the trail. `internal` is the merchant's own note and the customer never sees it; `customer` is what appears on the quote the buyer reads. A SALES USER needs `revenexx.quotes.manage` (403 `permission_missing` without it) and reaches only the quotes of the organizations in the data scope the gateway states for that key; any other quote is a 404, and a quote they open names a customer in that scope. They act as the seller, and the trail records them as `rep:<code>`.
     *
     * @param {string} id - The quote.
     * @param {string} body - What to write.
     * @param {string} actor - Which side wrote it.
     * @param {Visibility} visibility - Who sees it. Internal when left out.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuoteEvent>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesTrailNote(id: string, body: string, actor?: string, visibility?: Visibility, idempotencyKey?: string): Promise<Models.QuoteEvent>;
    quotesTrailNote(
        paramsOrFirst: { id: string, body: string, actor?: string, visibility?: Visibility, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (Visibility)?, (string)?]    
    ): Promise<Models.QuoteEvent> {
        let params: { id: string, body: string, actor?: string, visibility?: Visibility, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, body: string, actor?: string, visibility?: Visibility, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                body: rest[0] as string,
                actor: rest[1] as string,
                visibility: rest[2] as Visibility,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const body = params.body;
        const actor = params.actor;
        const visibility = params.visibility;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof body === 'undefined') {
            throw new RevenexxException('Missing required parameter: "body"');
        }

        const apiPath = '/v1/quotes/quotes/{id}/events'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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
