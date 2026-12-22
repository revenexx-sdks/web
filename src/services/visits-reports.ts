import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsReportsListOrder } from '../enums/visits-reports-list-order';
import { VisitsReportsListState } from '../enums/visits-reports-list-state';

export class VisitsReports {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Reports in reach. A colleague reaching a report only through a shared customer reads submitted reports, while the tenant lets colleagues read them. A draft past the tenant's deadline is marked overdue.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsReportsListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.visitId - Only this visit's versions.
     * @param {VisitsReportsListState} params.state - Only this state.
     * @param {string} params.owner - Only this author.
     * @param {string} params.organizationId - Only this customer.
     * @param {string} params.templateCode - Only this template.
     * @param {boolean} params.overdue - Only drafts past the deadline (true).
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReportList>}
     */
    visitsReportsList(params?: { limit?: number, offset?: number, order?: VisitsReportsListOrder, visitId?: string, state?: VisitsReportsListState, owner?: string, organizationId?: string, templateCode?: string, overdue?: boolean }): Promise<Models.VisitReportList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'visitId', 'state', 'owner', 'organizationId', 'templateCode', 'overdue']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const visitId = params?.visitId;
        const state = params?.state;
        const owner = params?.owner;
        const organizationId = params?.organizationId;
        const templateCode = params?.templateCode;
        const overdue = params?.overdue;


        const apiPath = '/v1/visits/reports';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "visit_id", visitId);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "template_code", templateCode);
        Client.appendQuery(uri, "overdue", overdue);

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
     * The latest version, or the one named by `version`.
     *
     * @param {string} params.id - The visit.
     * @param {number} params.version - A report version.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     */
    visitsReportsGet(params: { id: string, version?: number }): Promise<Models.VisitReport> {
        Client.onlyParams(arguments, ['id', 'version']);
        const id = params?.id;
        const version = params?.version;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/report'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "version", version);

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
     * Writes the draft: answers keyed by the template's fields, a summary, photo ids. Refused once submitted (409 report_submitted); a correction is amend.
     *
     * @param {string} params.id - The visit.
     * @param {object} params.answers - Answers keyed by field.
     * @param {string} params.clientId - A UUID the device made for the first draft.
     * @param {string[]} params.photos - Storage file ids.
     * @param {string} params.summary - A summary line.
     * @param {string} params.templateId - The template; default the tenant's default.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     */
    visitsReportsSave(params: { id: string, answers?: object, clientId?: string, photos?: string[], summary?: string, templateId?: string, idempotencyKey?: string }): Promise<Models.VisitReport> {
        Client.onlyParams(arguments, ['id', 'answers', 'clientId', 'photos', 'summary', 'templateId', 'idempotencyKey']);
        const id = params?.id;
        const answers = params?.answers;
        const clientId = params?.clientId;
        const photos = params?.photos;
        const summary = params?.summary;
        const templateId = params?.templateId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/report'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof answers !== 'undefined') {
            apiPayload['answers'] = answers;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof photos !== 'undefined') {
            apiPayload['photos'] = photos;
        }
        if (typeof summary !== 'undefined') {
            apiPayload['summary'] = summary;
        }
        if (typeof templateId !== 'undefined') {
            apiPayload['template_id'] = templateId;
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
     * Creates the next version as a draft that names the version it replaces. Submitting it marks the earlier one superseded; the earlier version stays readable.
     *
     * @param {string} params.id - The visit.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     */
    visitsReportsAmend(params: { id: string, idempotencyKey?: string }): Promise<Models.VisitReport> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/report/amend'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Freezes the draft after checking the template's required fields (422 report_incomplete names them), files the one timeline line of the visit in the customers app (first submit only), and publishes visit_report.submitted. A repeat answers the submitted report.
     *
     * @param {string} params.id - The visit.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitReport>}
     */
    visitsReportsSubmit(params: { id: string, idempotencyKey?: string }): Promise<Models.VisitReport> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/report/submit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
