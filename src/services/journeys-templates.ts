import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysTemplates {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the shipped flows
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.tier - Keep only rows whose `tier` equals this.
     * @param {string} params.availability - Keep only rows whose `availability` equals this.
     * @param {string} params.triggerKind - Keep only rows whose `trigger_kind` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.JourneyTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysTemplatesList(params?: { limit?: number, offset?: number, order?: string, id?: string, code?: string, tier?: string, availability?: string, triggerKind?: string, position?: string, active?: string }): Promise<{ items?: Models.JourneyTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'code', 'tier', 'availability', 'triggerKind', 'position', 'active']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const code = params?.code;
        const tier = params?.tier;
        const availability = params?.availability;
        const triggerKind = params?.triggerKind;
        const position = params?.position;
        const active = params?.active;


        const apiPath = '/v1/journeys/templates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "tier", tier);
        Client.appendQuery(uri, "availability", availability);
        Client.appendQuery(uri, "trigger_kind", triggerKind);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "active", active);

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
     * Deprecated since 0.4.1: use `POST /journeys/templates/ensure` (`journeys.templates.ensure`). This alias runs the same handler and gives the same answer. Idempotent: writes every shipped template that has no row and corrects one whose flow changed. A template another request wrote in the meantime is answered as existing. Always runs on real time, never backdated.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyTemplateDefaults>}
     */
    journeysTemplatesDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.JourneyTemplateDefaults> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/templates/defaults';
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
     * Idempotent: writes every shipped template that has no row and corrects one whose flow changed. Installing the app does the same; this is the write for a tenant installed without them. Reading the template list never writes. A template another request wrote in the meantime is answered as existing. Always runs on real time, never backdated.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyTemplateEnsure>}
     */
    journeysTemplatesEnsure(params: { data: object, idempotencyKey?: string }): Promise<Models.JourneyTemplateEnsure> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/templates/ensure';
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
     * Creates a draft journey from a shipped flow, with its trigger, goal and steps as version 1. The journey is named after `name`, or else after the German name of the flow. Nothing is published and nobody is enrolled. An unknown code answers 404, and a `campaign_ref` that is not an id is refused with 400.
     *
     * @param {string} params.code - e.g. cart_recovery
     * @param {string} params.campaignRef - The campaign the copy belongs to, when a campaign creates it.
     * @param {string} params.name - Defaults to the template name.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysTemplatesCopy(params: { code: string, campaignRef?: string, name?: string, idempotencyKey?: string }): Promise<Models.Journey> {
        Client.onlyParams(arguments, ['code', 'campaignRef', 'name', 'idempotencyKey']);
        const code = params?.code;
        const campaignRef = params?.campaignRef;
        const name = params?.name;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/journeys/templates/{code}/copy'.replace('{code}', encodeURIComponent(Client.simpleValue(code)));
        const apiPayload: Payload = {};
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
     * Returns one shipped flow with its names and descriptions, its trigger, goal and steps, and its `availability`. To copy it, pass its `code`, not this id, to the copy operation. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyTemplate>}
     */
    journeysTemplatesGet(params: { id: string }): Promise<Models.JourneyTemplate> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
