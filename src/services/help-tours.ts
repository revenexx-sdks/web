import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpStepWriteAdvance } from '../enums/help-step-write-advance';
import { HelpStepWritePlacement } from '../enums/help-step-write-placement';
import { HelpStepChangeAdvance } from '../enums/help-step-change-advance';
import { HelpStepChangePlacement } from '../enums/help-step-change-placement';
import { HelpSurface } from '../enums/help-surface';
import { HelpStatus } from '../enums/help-status';
import { HelpAudience } from '../enums/help-audience';
import { HelpTourWriteAudience } from '../enums/help-tour-write-audience';
import { HelpTourWriteSurface } from '../enums/help-tour-write-surface';
import { HelpTourChangeAudience } from '../enums/help-tour-change-audience';
import { HelpTourChangeSurface } from '../enums/help-tour-change-surface';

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
    helpToursStepsList(params?: { tourId?: string, anchor?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpStepPage> {
        Client.onlyParams(arguments, ['tourId', 'anchor', 'limit', 'offset', 'order']);
        const tourId = params?.tourId;
        const anchor = params?.anchor;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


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
     * @param {HelpStepWriteAdvance} params.advance - How the person goes on: a button, or by using the marked place.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.xpath - A page of the surface.
     * @param {HelpStepWritePlacement} params.placement - 
     * @param {number} params.position - The order, ascending.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     */
    helpToursStepsCreate(params: { anchor: string, title: Record<string, string | null> | null, tourId: string, advance?: HelpStepWriteAdvance, body?: Record<string, string | null>, xpath?: string, placement?: HelpStepWritePlacement, position?: number, idempotencyKey?: string }): Promise<Models.HelpStep> {
        Client.onlyParams(arguments, ['anchor', 'title', 'tourId', 'advance', 'body', 'xpath', 'placement', 'position', 'idempotencyKey']);
        const anchor = params?.anchor;
        const title = params?.title;
        const tourId = params?.tourId;
        const advance = params?.advance;
        const body = params?.body;
        const xpath = params?.xpath;
        const placement = params?.placement;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursStepsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpStepDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursStepsGet(params: { id: string }): Promise<Models.HelpStep> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {HelpStepChangeAdvance} params.advance - How the person goes on: a button, or by using the marked place.
     * @param {string} params.anchor - The `data-tour` mark it points at.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.xpath - A page of the surface.
     * @param {HelpStepChangePlacement} params.placement - 
     * @param {number} params.position - The order, ascending.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.tourId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpStep>}
     */
    helpToursStepsUpdate(params: { id: string, advance?: HelpStepChangeAdvance, anchor?: string, body?: Record<string, string | null>, xpath?: string, placement?: HelpStepChangePlacement, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpStep> {
        Client.onlyParams(arguments, ['id', 'advance', 'anchor', 'body', 'xpath', 'placement', 'position', 'title', 'tourId', 'idempotencyKey']);
        const id = params?.id;
        const advance = params?.advance;
        const anchor = params?.anchor;
        const body = params?.body;
        const xpath = params?.xpath;
        const placement = params?.placement;
        const position = params?.position;
        const title = params?.title;
        const tourId = params?.tourId;
        const idempotencyKey = params?.idempotencyKey;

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
     * @param {HelpSurface} params.surface - Only this surface.
     * @param {HelpStatus} params.status - Only this status.
     * @param {HelpAudience} params.audience - Only this audience.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTourPage>}
     */
    helpToursList(params?: { surface?: HelpSurface, status?: HelpStatus, audience?: HelpAudience, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpTourPage> {
        Client.onlyParams(arguments, ['surface', 'status', 'audience', 'key', 'limit', 'offset', 'order']);
        const surface = params?.surface;
        const status = params?.status;
        const audience = params?.audience;
        const key = params?.key;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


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
     * @param {HelpTourWriteAudience} params.audience - Everyone, or signed-in people only.
     * @param {number} params.durationSeconds - 
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} params.summary - One text per language.
     * @param {HelpTourWriteSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursCreate(params: { key: string, title: Record<string, string | null> | null, audience?: HelpTourWriteAudience, durationSeconds?: number, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpTourWriteSurface, idempotencyKey?: string }): Promise<Models.HelpTour> {
        Client.onlyParams(arguments, ['key', 'title', 'audience', 'durationSeconds', 'pages', 'position', 'startPath', 'summary', 'surface', 'idempotencyKey']);
        const key = params?.key;
        const title = params?.title;
        const audience = params?.audience;
        const durationSeconds = params?.durationSeconds;
        const pages = params?.pages;
        const position = params?.position;
        const startPath = params?.startPath;
        const summary = params?.summary;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTourDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursGet(params: { id: string }): Promise<Models.HelpTour> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {HelpTourChangeAudience} params.audience - Everyone, or signed-in people only.
     * @param {number} params.durationSeconds - 
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.startPath - The page it starts on, without a language prefix.
     * @param {Record<string, string | null>} params.summary - One text per language.
     * @param {HelpTourChangeSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpTour>}
     */
    helpToursUpdate(params: { id: string, audience?: HelpTourChangeAudience, durationSeconds?: number, key?: string, pages?: string[], position?: number, startPath?: string, summary?: Record<string, string | null>, surface?: HelpTourChangeSurface, title?: Record<string, string | null>, idempotencyKey?: string }): Promise<Models.HelpTour> {
        Client.onlyParams(arguments, ['id', 'audience', 'durationSeconds', 'key', 'pages', 'position', 'startPath', 'summary', 'surface', 'title', 'idempotencyKey']);
        const id = params?.id;
        const audience = params?.audience;
        const durationSeconds = params?.durationSeconds;
        const key = params?.key;
        const pages = params?.pages;
        const position = params?.position;
        const startPath = params?.startPath;
        const summary = params?.summary;
        const surface = params?.surface;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTour> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursFigures(params: { id: string, lang?: string }): Promise<Models.TourFigures> {
        Client.onlyParams(arguments, ['id', 'lang']);
        const id = params?.id;
        const lang = params?.lang;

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
    helpToursPreview(params: { id: string, idempotencyKey?: string }): Promise<Models.TourPreview> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpTour> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpToursReadiness(params: { id: string, lang?: string }): Promise<Models.TourReadiness> {
        Client.onlyParams(arguments, ['id', 'lang']);
        const id = params?.id;
        const lang = params?.lang;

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
