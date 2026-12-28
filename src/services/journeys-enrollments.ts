import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysEnrollments {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?journey_id=`, `?state=`, `?contact_id=`, `?current_step=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.journeyId - Keep only rows whose `journey_id` equals this.
     * @param {string} params.version - Keep only rows whose `version` equals this.
     * @param {string} params.journeyVersionId - Keep only rows whose `journey_version_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.email - Keep only rows whose `email` equals this.
     * @param {string} params.phone - Keep only rows whose `phone` equals this.
     * @param {string} params.locale - Keep only rows whose `locale` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.currentStep - Keep only rows whose `current_step` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.exitReason - Keep only rows whose `exit_reason` equals this.
     * @param {string} params.triggerEventId - Keep only rows whose `trigger_event_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Enrollment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysEnrollmentsList(params?: { limit?: number, offset?: number, order?: string, id?: string, journeyId?: string, version?: string, journeyVersionId?: string, contactId?: string, organizationId?: string, email?: string, phone?: string, locale?: string, market?: string, currentStep?: string, state?: string, exitReason?: string, triggerEventId?: string }): Promise<{ items?: Models.Enrollment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'journeyId', 'version', 'journeyVersionId', 'contactId', 'organizationId', 'email', 'phone', 'locale', 'market', 'currentStep', 'state', 'exitReason', 'triggerEventId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const journeyId = params?.journeyId;
        const version = params?.version;
        const journeyVersionId = params?.journeyVersionId;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const email = params?.email;
        const phone = params?.phone;
        const locale = params?.locale;
        const market = params?.market;
        const currentStep = params?.currentStep;
        const state = params?.state;
        const exitReason = params?.exitReason;
        const triggerEventId = params?.triggerEventId;


        const apiPath = '/v1/journeys/enrollments';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "journey_id", journeyId);
        Client.appendQuery(uri, "version", version);
        Client.appendQuery(uri, "journey_version_id", journeyVersionId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "phone", phone);
        Client.appendQuery(uri, "locale", locale);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "current_step", currentStep);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "exit_reason", exitReason);
        Client.appendQuery(uri, "trigger_event_id", triggerEventId);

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
     * Returns one enrollment, the passage of one person through a journey: the version they are on, their current step, their `state` and, once it has ended, when and why. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Enrollment>}
     */
    journeysEnrollmentsGet(params: { id: string }): Promise<Models.Enrollment> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/enrollments/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Ends an `active` or `waiting` enrollment with state `exited` and exit reason `removed`. The person gets no further steps of this run, and the counts of the journey are updated. An enrollment that has ended is refused with 409 `enrollment_ended`. If the step job moves it at the same moment, the call is refused with 409 `enrollment_moved` and can be repeated.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Enrollment>}
     */
    journeysEnrollmentsExit(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Enrollment> {
        Client.onlyParams(arguments, ['id', 'data', 'idempotencyKey']);
        const id = params?.id;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/enrollments/{id}/exit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
