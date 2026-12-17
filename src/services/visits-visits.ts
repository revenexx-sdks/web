import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsVisitsListOrder } from '../enums/visits-visits-list-order';
import { VisitsVisitsListState } from '../enums/visits-visits-list-state';
import { ReportState } from '../enums/report-state';
import { VisitsVisitsCheckInKind } from '../enums/visits-visits-check-in-kind';

export class VisitsVisits {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The visits the caller reaches, newest first.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsVisitsListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.owner - Only this owner.
     * @param {string} params.organizationId - Only this customer.
     * @param {VisitsVisitsListState} params.state - Only this state.
     * @param {string} params.purpose - Only this purpose.
     * @param {string} params.outcome - Only this outcome.
     * @param {string} params.appointmentId - Only the visit of this appointment.
     * @param {ReportState} params.reportState - Only this report state.
     * @param {string} params.visitDate - Only this day.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitList>}
     */
    visitsVisitsList(params?: { limit?: number, offset?: number, order?: VisitsVisitsListOrder, owner?: string, organizationId?: string, state?: VisitsVisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: ReportState, visitDate?: string }): Promise<Models.VisitList>;
    /**
     * The visits the caller reaches, newest first.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {VisitsVisitsListOrder} order - Sort as column.asc or column.desc.
     * @param {string} owner - Only this owner.
     * @param {string} organizationId - Only this customer.
     * @param {VisitsVisitsListState} state - Only this state.
     * @param {string} purpose - Only this purpose.
     * @param {string} outcome - Only this outcome.
     * @param {string} appointmentId - Only the visit of this appointment.
     * @param {ReportState} reportState - Only this report state.
     * @param {string} visitDate - Only this day.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsList(limit?: number, offset?: number, order?: VisitsVisitsListOrder, owner?: string, organizationId?: string, state?: VisitsVisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: ReportState, visitDate?: string): Promise<Models.VisitList>;
    visitsVisitsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: VisitsVisitsListOrder, owner?: string, organizationId?: string, state?: VisitsVisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: ReportState, visitDate?: string } | number,
        ...rest: [(number)?, (VisitsVisitsListOrder)?, (string)?, (string)?, (VisitsVisitsListState)?, (string)?, (string)?, (string)?, (ReportState)?, (string)?]    
    ): Promise<Models.VisitList> {
        let params: { limit?: number, offset?: number, order?: VisitsVisitsListOrder, owner?: string, organizationId?: string, state?: VisitsVisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: ReportState, visitDate?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: VisitsVisitsListOrder, owner?: string, organizationId?: string, state?: VisitsVisitsListState, purpose?: string, outcome?: string, appointmentId?: string, reportState?: ReportState, visitDate?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as VisitsVisitsListOrder,
                owner: rest[2] as string,
                organizationId: rest[3] as string,
                state: rest[4] as VisitsVisitsListState,
                purpose: rest[5] as string,
                outcome: rest[6] as string,
                appointmentId: rest[7] as string,
                reportState: rest[8] as ReportState,
                visitDate: rest[9] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const owner = params.owner;
        const organizationId = params.organizationId;
        const state = params.state;
        const purpose = params.purpose;
        const outcome = params.outcome;
        const appointmentId = params.appointmentId;
        const reportState = params.reportState;
        const visitDate = params.visitDate;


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
    visitsVisitsStart(params: { contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string }): Promise<Models.Visit>;
    /**
     * Records a visit at a customer in scope, from an appointment or unplanned, with a purpose from the tenant's list and at least one contact. The start time is stored only while the tenant records visit times.
     *
     * @param {({ contact_id: string; name?: string | null })[]} contacts - The contacts met; at least one.
     * @param {string} purpose - A purpose from the tenant's value list.
     * @param {string} appointmentId - The appointment it comes from.
     * @param {string} clientId - A UUID the device made.
     * @param {string} organizationId - The customer; taken from the appointment when absent.
     * @param {string} owner - A Cockpit user may record for another person.
     * @param {number} placeLatitude - Latitude of the place.
     * @param {number} placeLongitude - Longitude of the place.
     * @param {string} startedAt - When it started; default now.
     * @param {string} visitDate - The day; default today.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsStart(contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string): Promise<Models.Visit>;
    visitsVisitsStart(
        paramsOrFirst: { contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string } | ({ contact_id: string; name?: string | null })[],
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Visit> {
        let params: { contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('contacts' in paramsOrFirst || 'purpose' in paramsOrFirst || 'appointmentId' in paramsOrFirst || 'clientId' in paramsOrFirst || 'organizationId' in paramsOrFirst || 'owner' in paramsOrFirst || 'placeLatitude' in paramsOrFirst || 'placeLongitude' in paramsOrFirst || 'startedAt' in paramsOrFirst || 'visitDate' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { contacts: ({ contact_id: string; name?: string | null })[], purpose: string, appointmentId?: string, clientId?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startedAt?: string, visitDate?: string, idempotencyKey?: string };
        } else {
            params = {
                contacts: paramsOrFirst as ({ contact_id: string; name?: string | null })[],
                purpose: rest[0] as string,
                appointmentId: rest[1] as string,
                clientId: rest[2] as string,
                organizationId: rest[3] as string,
                owner: rest[4] as string,
                placeLatitude: rest[5] as number,
                placeLongitude: rest[6] as number,
                startedAt: rest[7] as string,
                visitDate: rest[8] as string,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const contacts = params.contacts;
        const purpose = params.purpose;
        const appointmentId = params.appointmentId;
        const clientId = params.clientId;
        const organizationId = params.organizationId;
        const owner = params.owner;
        const placeLatitude = params.placeLatitude;
        const placeLongitude = params.placeLongitude;
        const startedAt = params.startedAt;
        const visitDate = params.visitDate;
        const idempotencyKey = params.idempotencyKey;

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
    visitsVisitsGet(params: { id: string }): Promise<Models.Visit>;
    /**
     * One visit in reach.
     *
     * @param {string} id - The visit.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsGet(id: string): Promise<Models.Visit>;
    visitsVisitsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Visit> {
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
    visitsVisitsCancel(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.Visit>;
    /**
     * Cancels a visit opened by mistake; refused once its report is submitted.
     *
     * @param {string} id - The visit.
     * @param {string} reason - Why.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsCancel(id: string, reason?: string, idempotencyKey?: string): Promise<Models.Visit>;
    visitsVisitsCancel(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Visit> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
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
    visitsCheckInsList(params: { id: string }): Promise<Models.CheckInList>;
    /**
     * Visible to the person, a manager whose team scope covers them, and Cockpit users; anybody else reads 404.
     *
     * @param {string} id - The visit.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CheckInList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsCheckInsList(id: string): Promise<Models.CheckInList>;
    visitsCheckInsList(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CheckInList> {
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
     * @param {VisitsVisitsCheckInKind} params.kind - Arrival or departure.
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
    visitsVisitsCheckIn(params: { id: string, kind: VisitsVisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string }): Promise<Models.CheckIn>;
    /**
     * One tap on arrival or on leaving, by the visit's owner, with at most one location. What is stored follows the recording policy: nothing while check-in is off (409), the time only, or one location — as coordinates, or only whether the person was near the customer. Publishes no event.
     *
     * @param {string} id - The visit.
     * @param {VisitsVisitsCheckInKind} kind - Arrival or departure.
     * @param {number} accuracyM - Accuracy in metres.
     * @param {string} at - When; default now.
     * @param {string} clientId - A UUID the device made.
     * @param {number} latitude - Latitude of the one location.
     * @param {number} longitude - Longitude of the one location.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CheckIn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsCheckIn(id: string, kind: VisitsVisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string): Promise<Models.CheckIn>;
    visitsVisitsCheckIn(
        paramsOrFirst: { id: string, kind: VisitsVisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string } | string,
        ...rest: [(VisitsVisitsCheckInKind)?, (number)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.CheckIn> {
        let params: { id: string, kind: VisitsVisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, kind: VisitsVisitsCheckInKind, accuracyM?: number, at?: string, clientId?: string, latitude?: number, longitude?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                kind: rest[0] as VisitsVisitsCheckInKind,
                accuracyM: rest[1] as number,
                at: rest[2] as string,
                clientId: rest[3] as string,
                latitude: rest[4] as number,
                longitude: rest[5] as number,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const kind = params.kind;
        const accuracyM = params.accuracyM;
        const at = params.at;
        const clientId = params.clientId;
        const latitude = params.latitude;
        const longitude = params.longitude;
        const idempotencyKey = params.idempotencyKey;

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
    visitsVisitsComplete(params: { id: string, endedAt?: string, outcome?: string, idempotencyKey?: string }): Promise<Models.Visit>;
    /**
     * Completes an open visit with an outcome; marks its appointment done; publishes visit.completed without times or places. Refused with 409 report_required while the tenant requires a submitted report.
     *
     * @param {string} id - The visit.
     * @param {string} endedAt - When it ended; default now.
     * @param {string} outcome - An outcome from the tenant's value list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Visit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsVisitsComplete(id: string, endedAt?: string, outcome?: string, idempotencyKey?: string): Promise<Models.Visit>;
    visitsVisitsComplete(
        paramsOrFirst: { id: string, endedAt?: string, outcome?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.Visit> {
        let params: { id: string, endedAt?: string, outcome?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, endedAt?: string, outcome?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                endedAt: rest[0] as string,
                outcome: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const endedAt = params.endedAt;
        const outcome = params.outcome;
        const idempotencyKey = params.idempotencyKey;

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
