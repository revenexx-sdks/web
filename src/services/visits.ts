import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsListOrder } from '../enums/visits-list-order';
import { VisitsListState } from '../enums/visits-list-state';
import { VisitsListReportState } from '../enums/visits-list-report-state';
import { VisitsCheckInKind } from '../enums/visits-check-in-kind';

export class Visits {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The visits the caller reaches, newest first.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.owner - Only this owner.
     * @param {string} params.organizationId - Only this customer.
     * @param {VisitsListState} params.state - Only this state.
     * @param {string} params.purpose - Only this purpose.
     * @param {string} params.outcome - Only this outcome.
     * @param {string} params.appointmentId - Only the visit of this appointment.
     * @param {VisitsListReportState} params.reportState - Only this report state.
     * @param {string} params.visitDate - Only this day.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitList>}
     */
    visitsList(params?: { limit?: number, offset?: number, order?: VisitsListOrder, owner?: string, organizationId?: string, state?: VisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: VisitsListReportState, visitDate?: string }): Promise<Models.VisitList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'owner', 'organizationId', 'state', 'purpose', 'outcome', 'appointmentId', 'reportState', 'visitDate']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const owner = params?.owner;
        const organizationId = params?.organizationId;
        const state = params?.state;
        const purpose = params?.purpose;
        const outcome = params?.outcome;
        const appointmentId = params?.appointmentId;
        const reportState = params?.reportState;
        const visitDate = params?.visitDate;


        const apiPath = '/v1/visits/visits';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "purpose", purpose);
        Client.appendQuery(uri, "outcome", outcome);
        Client.appendQuery(uri, "appointment_id", appointmentId);
        Client.appendQuery(uri, "report_state", reportState);
        Client.appendQuery(uri, "visit_date", visitDate);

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
     * Records a visit at a customer in scope, from an appointment or unplanned, with a purpose from the tenant's list and at least one contact. The start time is stored only while the tenant records visit times.
     *
     * @param {({ contact_id: string; name?: string | null })[]} params.contacts - The contacts met; at least one.
     * @param {string} params.purpose - A purpose from the tenant's value list.
     * @param {string} params.appointmentId - The appointment it comes from.
     * @param {string} params.clientId - A UUID the device made.
     * @param {string} params.organizationId - The customer; taken from the appointment when absent.
     * @param {string} params.owner - A Cockpit user may record for another person.
     * @param {number} params.placeLatitude - Latitude of the place.
     * @param {number} params.placeLongitude - Longitude of the place.
     * @param {string} params.startedAt - When it started; default now.
     * @param {string} params.visitDate - The day; default today.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     */
    visitsStart(params: { contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string }): Promise<Models.Visit> {
        Client.onlyParams(arguments, ['contacts', 'purpose', 'appointmentId', 'clientId', 'organizationId', 'owner', 'placeLatitude', 'placeLongitude', 'startedAt', 'visitDate', 'idempotencyKey']);
        const contacts = params?.contacts;
        const purpose = params?.purpose;
        const appointmentId = params?.appointmentId;
        const clientId = params?.clientId;
        const organizationId = params?.organizationId;
        const owner = params?.owner;
        const placeLatitude = params?.placeLatitude;
        const placeLongitude = params?.placeLongitude;
        const startedAt = params?.startedAt;
        const visitDate = params?.visitDate;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contacts === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contacts"');
        }
        if (typeof purpose === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purpose"');
        }

        const apiPath = '/v1/visits/visits';
        const apiPayload: Payload = {};
        if (typeof appointmentId !== 'undefined') {
            apiPayload['appointment_id'] = appointmentId;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contacts !== 'undefined') {
            apiPayload['contacts'] = Client.toWireKeys(contacts, {"contactId":{"wire":"contact_id","children":null}});
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        if (typeof placeLatitude !== 'undefined') {
            apiPayload['place_latitude'] = placeLatitude;
        }
        if (typeof placeLongitude !== 'undefined') {
            apiPayload['place_longitude'] = placeLongitude;
        }
        if (typeof purpose !== 'undefined') {
            apiPayload['purpose'] = purpose;
        }
        if (typeof startedAt !== 'undefined') {
            apiPayload['started_at'] = startedAt;
        }
        if (typeof visitDate !== 'undefined') {
            apiPayload['visit_date'] = visitDate;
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
     * One visit in reach.
     *
     * @param {string} params.id - The visit.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     */
    visitsGet(params: { id: string }): Promise<Models.Visit> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Cancels a visit opened by mistake; refused once its report is submitted.
     *
     * @param {string} params.id - The visit.
     * @param {string} params.reason - Why.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     */
    visitsCancel(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.Visit> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Visible to the person, a manager whose team scope covers them, and Cockpit users; anybody else reads 404.
     *
     * @param {string} params.id - The visit.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CheckInList>}
     */
    visitsCheckInsList(params: { id: string }): Promise<Models.CheckInList> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/check-ins'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One tap on arrival or on leaving, by the visit's owner, with at most one location. What is stored follows the recording policy: nothing while check-in is off (409), the time only, or one location — as coordinates, or only whether the person was near the customer. Publishes no event.
     *
     * @param {string} params.id - The visit.
     * @param {VisitsCheckInKind} params.kind - Arrival or departure.
     * @param {number} params.accuracyM - Accuracy in metres.
     * @param {string} params.at - When; default now.
     * @param {string} params.clientId - A UUID the device made.
     * @param {number} params.latitude - Latitude of the one location.
     * @param {number} params.longitude - Longitude of the one location.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CheckIn>}
     */
    visitsCheckIn(params: { id: string, kind: VisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string }): Promise<Models.CheckIn> {
        Client.onlyParams(arguments, ['id', 'kind', 'accuracyM', 'at', 'clientId', 'latitude', 'longitude', 'idempotencyKey']);
        const id = params?.id;
        const kind = params?.kind;
        const accuracyM = params?.accuracyM;
        const at = params?.at;
        const clientId = params?.clientId;
        const latitude = params?.latitude;
        const longitude = params?.longitude;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof kind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "kind"');
        }

        const apiPath = '/v1/visits/visits/{id}/check-ins'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accuracyM !== 'undefined') {
            apiPayload['accuracy_m'] = accuracyM;
        }
        if (typeof at !== 'undefined') {
            apiPayload['at'] = at;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof latitude !== 'undefined') {
            apiPayload['latitude'] = latitude;
        }
        if (typeof longitude !== 'undefined') {
            apiPayload['longitude'] = longitude;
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
     * Completes an open visit with an outcome; marks its appointment done; publishes visit.completed without times or places. Refused with 409 report_required while the tenant requires a submitted report.
     *
     * @param {string} params.id - The visit.
     * @param {string} params.endedAt - When it ended; default now.
     * @param {string} params.outcome - An outcome from the tenant's value list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     */
    visitsComplete(params: { id: string, endedAt?: string, outcome?: string, idempotencyKey?: string }): Promise<Models.Visit> {
        Client.onlyParams(arguments, ['id', 'endedAt', 'outcome', 'idempotencyKey']);
        const id = params?.id;
        const endedAt = params?.endedAt;
        const outcome = params?.outcome;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/visits/{id}/complete'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof endedAt !== 'undefined') {
            apiPayload['ended_at'] = endedAt;
        }
        if (typeof outcome !== 'undefined') {
            apiPayload['outcome'] = outcome;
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
