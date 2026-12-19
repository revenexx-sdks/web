import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Advance } from '../enums/advance';
import { Placement } from '../enums/placement';
import { HelpAnchorsListSurface } from '../enums/help-anchors-list-surface';
import { HelpArticlesListStatus } from '../enums/help-articles-list-status';
import { HelpArticlesListAudience } from '../enums/help-articles-list-audience';

export class HelpTours {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's steps in every state.
     *
     * @param {string} params.tourId - Only this tour_id.
     * @param {string} params.anchor - Only this anchor.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStepPage>}
     */
    helpToursStepsList(params?: { tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpStepPage>;
    /**
     * The merchant's steps in every state.
     *
     * @param {string} tourId - Only this tour_id.
     * @param {string} anchor - Only this anchor.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStepPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursStepsList(tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpStepPage>;
    helpToursStepsList(
        paramsOrFirst?: { tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.HelpStepPage> {
        let params: { tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                tourId: paramsOrFirst as string,
                anchor: rest[0] as string,
                limit: rest[1] as number,
                offset: rest[2] as number,
                order: rest[3] as string            
            };
        }
        
        const tourId = params.tourId;
        const anchor = params.anchor;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/help/steps';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "tour_id", tourId);
        Client.appendQuery(uri, "anchor", anchor);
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
     * Added at the end unless a position is given.
     *
     * @param {string} params.anchor - The `data-tour` mark it points at.
     * @param {Record<string, string | null> | null} params.title - One text per language.
     * @param {string} params.tourId - 
     * @param {Advance} params.advance - How the person goes on: a button, or by using the marked place.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.xpath - A page of the surface.
     * @param {Placement} params.placement - 
     * @param {number} params.position - The order, ascending.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     */
    helpToursStepsCreate(params: { anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: Advance, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, idempotencyKey?: string }): Promise<Models.HelpStep>;
    /**
     * Added at the end unless a position is given.
     *
     * @param {string} anchor - The `data-tour` mark it points at.
     * @param {Record<string, string | null> | null} title - One text per language.
     * @param {string} tourId - 
     * @param {Advance} advance - How the person goes on: a button, or by using the marked place.
     * @param {Record<string, string | null>} body - One text per language.
     * @param {string} xpath - A page of the surface.
     * @param {Placement} placement - 
     * @param {number} position - The order, ascending.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursStepsCreate(anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: Advance, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, idempotencyKey?: string): Promise<Models.HelpStep>;
    helpToursStepsCreate(
        paramsOrFirst: { anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: Advance, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, idempotencyKey?: string } | string,
        ...rest: [(Record<string, string | null> | null)?, (string)?, (Advance)?, (Record<string, string | null>)?, (string)?, (Placement)?, (number)?, (string)?]    
    ): Promise<Models.HelpStep> {
        let params: { anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: Advance, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: Advance, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, idempotencyKey?: string };
        } else {
            params = {
                anchor: paramsOrFirst as string,
                title: rest[0] as Record<string, string | null> | null,
                tourId: rest[1] as string,
                advance: rest[2] as Advance,
                body: rest[3] as Record<string, string | null>,
                xpath: rest[4] as string,
                placement: rest[5] as Placement,
                position: rest[6] as number,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const anchor = params.anchor;
        const title = params.title;
        const tourId = params.tourId;
        const advance = params.advance;
        const body = params.body;
        const xpath = params.xpath;
        const placement = params.placement;
        const position = params.position;
        const idempotencyKey = params.idempotencyKey;

        if (typeof anchor === 'undefined') {
            throw new RevenexxException('Missing required parameter: "anchor"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }
        if (typeof tourId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "tourId"');
        }

        const apiPath = '/v1/help/steps';
        const apiPayload: Payload = {};
        if (typeof advance !== 'undefined') {
            apiPayload['advance'] = advance;
        }
        if (typeof anchor !== 'undefined') {
            apiPayload['anchor'] = anchor;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof placement !== 'undefined') {
            apiPayload['placement'] = placement;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourId !== 'undefined') {
            apiPayload['tour_id'] = tourId;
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
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} params.id - The step's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStepDeleted>}
     */
    helpToursStepsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpStepDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The step's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStepDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursStepsDelete(id: string, idempotencyKey?: string): Promise<Models.HelpStepDeleted>;
    helpToursStepsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpStepDeleted> {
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

        const apiPath = '/v1/help/steps/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One step as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The step's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     */
    helpToursStepsGet(params: { id: string }): Promise<Models.HelpStep>;
    /**
     * One step as the merchant wrote it, in every language.
     *
     * @param {string} id - The step's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursStepsGet(id: string): Promise<Models.HelpStep>;
    helpToursStepsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpStep> {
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

        const apiPath = '/v1/help/steps/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} params.id - The step's id.
     * @param {Advance} params.advance - How the person goes on: a button, or by using the marked place.
     * @param {string} params.anchor - The `data-tour` mark it points at.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.xpath - A page of the surface.
     * @param {Placement} params.placement - 
     * @param {number} params.position - The order, ascending.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.tourId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     */
    helpToursStepsUpdate(params: { id: string, advance?: Advance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpStep>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The step's id.
     * @param {Advance} advance - How the person goes on: a button, or by using the marked place.
     * @param {string} anchor - The `data-tour` mark it points at.
     * @param {Record<string, string | null>} body - One text per language.
     * @param {string} xpath - A page of the surface.
     * @param {Placement} placement - 
     * @param {number} position - The order, ascending.
     * @param {Record<string, string | null>} title - One text per language.
     * @param {string} tourId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursStepsUpdate(id: string, advance?: Advance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string): Promise<Models.HelpStep>;
    helpToursStepsUpdate(
        paramsOrFirst: { id: string, advance?: Advance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string } | string,
        ...rest: [(Advance)?, (string)?, (Record<string, string | null>)?, (string)?, (Placement)?, (number)?, (Record<string, string | null>)?, (string)?, (string)?]    
    ): Promise<Models.HelpStep> {
        let params: { id: string, advance?: Advance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, advance?: Advance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: Placement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                advance: rest[0] as Advance,
                anchor: rest[1] as string,
                body: rest[2] as Record<string, string | null>,
                xpath: rest[3] as string,
                placement: rest[4] as Placement,
                position: rest[5] as number,
                title: rest[6] as Record<string, string | null>,
                tourId: rest[7] as string,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const advance = params.advance;
        const anchor = params.anchor;
        const body = params.body;
        const xpath = params.xpath;
        const placement = params.placement;
        const position = params.position;
        const title = params.title;
        const tourId = params.tourId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/steps/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof advance !== 'undefined') {
            apiPayload['advance'] = advance;
        }
        if (typeof anchor !== 'undefined') {
            apiPayload['anchor'] = anchor;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof placement !== 'undefined') {
            apiPayload['placement'] = placement;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourId !== 'undefined') {
            apiPayload['tour_id'] = tourId;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The merchant's tours in every state.
     *
     * @param {HelpAnchorsListSurface} params.surface - Only this surface.
     * @param {HelpArticlesListStatus} params.status - Only this status.
     * @param {HelpArticlesListAudience} params.audience - Only this audience.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTourPage>}
     */
    helpToursList(params?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpTourPage>;
    /**
     * The merchant's tours in every state.
     *
     * @param {HelpAnchorsListSurface} surface - Only this surface.
     * @param {HelpArticlesListStatus} status - Only this status.
     * @param {HelpArticlesListAudience} audience - Only this audience.
     * @param {string} key - Only this key.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTourPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursList(surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpTourPage>;
    helpToursList(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string } | HelpAnchorsListSurface,
        ...rest: [(HelpArticlesListStatus)?, (HelpArticlesListAudience)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.HelpTourPage> {
        let params: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'status' in paramsOrFirst || 'audience' in paramsOrFirst || 'key' in paramsOrFirst || 'limit' in paramsOrFirst || 'offset' in paramsOrFirst || 'order' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                status: rest[0] as HelpArticlesListStatus,
                audience: rest[1] as HelpArticlesListAudience,
                key: rest[2] as string,
                limit: rest[3] as number,
                offset: rest[4] as number,
                order: rest[5] as string            
            };
        }
        
        const surface = params.surface;
        const status = params.status;
        const audience = params.audience;
        const key = params.key;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/help/tours';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "audience", audience);
        Client.appendQuery(uri, "key", key);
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
     * Created as a draft.
     *
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {Record<string, string | null> | null} params.title - One text per language.
     * @param {HelpArticlesListAudience} params.audience - Everyone, or signed-in people only.
     * @param {number} params.durationSeconds - 
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} params.summary - One text per language.
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursCreate(params: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.HelpTour>;
    /**
     * Created as a draft.
     *
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {Record<string, string | null> | null} title - One text per language.
     * @param {HelpArticlesListAudience} audience - Everyone, or signed-in people only.
     * @param {number} durationSeconds - 
     * @param {string[]} pages - The pages it belongs to: shown first there.
     * @param {number} position - The order, ascending.
     * @param {string} startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} summary - One text per language.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursCreate(key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.HelpTour>;
    helpToursCreate(
        paramsOrFirst: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, idempotencyKey?: string } | string,
        ...rest: [(Record<string, string | null> | null)?, (HelpArticlesListAudience)?, (number)?, (string[])?, (number)?, (string)?, (Record<string, string | null>)?, (HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpTour> {
        let params: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                title: rest[0] as Record<string, string | null> | null,
                audience: rest[1] as HelpArticlesListAudience,
                durationSeconds: rest[2] as number,
                pages: rest[3] as string[],
                position: rest[4] as number,
                startPath: rest[5] as string,
                summary: rest[6] as Record<string, string | null>,
                surface: rest[7] as HelpAnchorsListSurface,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const key = params.key;
        const title = params.title;
        const audience = params.audience;
        const durationSeconds = params.durationSeconds;
        const pages = params.pages;
        const position = params.position;
        const startPath = params.startPath;
        const summary = params.summary;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/help/tours';
        const apiPayload: Payload = {};
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof durationSeconds !== 'undefined') {
            apiPayload['duration_seconds'] = durationSeconds;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof pages !== 'undefined') {
            apiPayload['pages'] = pages;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof startPath !== 'undefined') {
            apiPayload['start_path'] = startPath;
        }
        if (typeof summary !== 'undefined') {
            apiPayload['summary'] = summary;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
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
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTourDeleted>}
     */
    helpToursDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTourDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The tour's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTourDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursDelete(id: string, idempotencyKey?: string): Promise<Models.HelpTourDeleted>;
    helpToursDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpTourDeleted> {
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

        const apiPath = '/v1/help/tours/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One tour as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The tour's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursGet(params: { id: string }): Promise<Models.HelpTour>;
    /**
     * One tour as the merchant wrote it, in every language.
     *
     * @param {string} id - The tour's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursGet(id: string): Promise<Models.HelpTour>;
    helpToursGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpTour> {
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

        const apiPath = '/v1/help/tours/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} params.id - The tour's id.
     * @param {HelpArticlesListAudience} params.audience - Everyone, or signed-in people only.
     * @param {number} params.durationSeconds - 
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} params.summary - One text per language.
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursUpdate(params: { id: string, audience?: HelpArticlesListAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string }): Promise<Models.HelpTour>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The tour's id.
     * @param {HelpArticlesListAudience} audience - Everyone, or signed-in people only.
     * @param {number} durationSeconds - 
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {string[]} pages - The pages it belongs to: shown first there.
     * @param {number} position - The order, ascending.
     * @param {string} startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} summary - One text per language.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} title - One text per language.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursUpdate(id: string, audience?: HelpArticlesListAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string): Promise<Models.HelpTour>;
    helpToursUpdate(
        paramsOrFirst: { id: string, audience?: HelpArticlesListAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string } | string,
        ...rest: [(HelpArticlesListAudience)?, (number)?, (string)?, (string[])?, (number)?, (string)?, (Record<string, string | null>)?, (HelpAnchorsListSurface)?, (Record<string, string | null>)?, (string)?]    
    ): Promise<Models.HelpTour> {
        let params: { id: string, audience?: HelpArticlesListAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, audience?: HelpArticlesListAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                audience: rest[0] as HelpArticlesListAudience,
                durationSeconds: rest[1] as number,
                key: rest[2] as string,
                pages: rest[3] as string[],
                position: rest[4] as number,
                startPath: rest[5] as string,
                summary: rest[6] as Record<string, string | null>,
                surface: rest[7] as HelpAnchorsListSurface,
                title: rest[8] as Record<string, string | null>,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const id = params.id;
        const audience = params.audience;
        const durationSeconds = params.durationSeconds;
        const key = params.key;
        const pages = params.pages;
        const position = params.position;
        const startPath = params.startPath;
        const summary = params.summary;
        const surface = params.surface;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/tours/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof durationSeconds !== 'undefined') {
            apiPayload['duration_seconds'] = durationSeconds;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof pages !== 'undefined') {
            apiPayload['pages'] = pages;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof startPath !== 'undefined') {
            apiPayload['start_path'] = startPath;
        }
        if (typeof summary !== 'undefined') {
            apiPayload['summary'] = summary;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * No longer offered; links to it start nothing.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTour>;
    /**
     * No longer offered; links to it start nothing.
     *
     * @param {string} id - The tour's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursArchive(id: string, idempotencyKey?: string): Promise<Models.HelpTour>;
    helpToursArchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpTour> {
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

        const apiPath = '/v1/help/tours/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * How many people started, completed and left it, and at which step. Counted from the progress still kept; never names a person.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourFigures>}
     */
    helpToursFigures(params: { id: string, lang?: string }): Promise<Models.TourFigures>;
    /**
     * How many people started, completed and left it, and at which step. Counted from the progress still kept; never names a person.
     *
     * @param {string} id - The tour's id.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourFigures>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursFigures(id: string, lang?: string): Promise<Models.TourFigures>;
    helpToursFigures(
        paramsOrFirst: { id: string, lang?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TourFigures> {
        let params: { id: string, lang?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, lang?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                lang: rest[0] as string            
            };
        }
        
        const id = params.id;
        const lang = params.lang;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/tours/{id}/figures'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);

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
     * Answers an address of the shop or the Sales Portal that shows the tour as it stands, for 24 hours. A preview stores no progress.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourPreview>}
     */
    helpToursPreview(params: { id: string, idempotencyKey?: string }): Promise<Models.TourPreview>;
    /**
     * Answers an address of the shop or the Sales Portal that shows the tour as it stands, for 24 hours. A preview stores no progress.
     *
     * @param {string} id - The tour's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourPreview>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursPreview(id: string, idempotencyKey?: string): Promise<Models.TourPreview>;
    helpToursPreview(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TourPreview> {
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

        const apiPath = '/v1/help/tours/{id}/preview'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Goes live only when its check passes.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTour>;
    /**
     * Goes live only when its check passes.
     *
     * @param {string} id - The tour's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursPublish(id: string, idempotencyKey?: string): Promise<Models.HelpTour>;
    helpToursPublish(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpTour> {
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

        const apiPath = '/v1/help/tours/{id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A start page, at least one step, a text in every step and no anchor known to be missing. Missing translations and unchecked anchors are warnings.
     *
     * @param {string} params.id - The tour's id.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourReadiness>}
     */
    helpToursReadiness(params: { id: string, lang?: string }): Promise<Models.TourReadiness>;
    /**
     * A start page, at least one step, a text in every step and no anchor known to be missing. Missing translations and unchecked anchors are warnings.
     *
     * @param {string} id - The tour's id.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TourReadiness>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpToursReadiness(id: string, lang?: string): Promise<Models.TourReadiness>;
    helpToursReadiness(
        paramsOrFirst: { id: string, lang?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TourReadiness> {
        let params: { id: string, lang?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, lang?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                lang: rest[0] as string            
            };
        }
        
        const id = params.id;
        const lang = params.lang;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/tours/{id}/readiness'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);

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
