import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsAppointmentsListOrder } from '../enums/visits-appointments-list-order';
import { VisitsAppointmentsListState } from '../enums/visits-appointments-list-state';
import { VisitsAppointmentsListKind } from '../enums/visits-appointments-list-kind';
import { VisitsAppointmentsUpdateState } from '../enums/visits-appointments-update-state';

export class VisitsAppointments {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The appointments the caller reaches: a sales user their own and those of the customers and people in the scope of their right to read appointments; a Cockpit user all. `reassign=true` is the queue of appointments to re-assign.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsAppointmentsListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.owner - Only this owner (person reference).
     * @param {string} params.organizationId - Only this customer.
     * @param {VisitsAppointmentsListState} params.state - Only this state.
     * @param {VisitsAppointmentsListKind} params.kind - Only this kind.
     * @param {boolean} params.reassign - The queue to re-assign.
     * @param {string} params.visitId - Only the appointment of this visit.
     * @param {string} params.calendarState - Only this calendar state.
     * @param {string} params.from - Starting at or after this moment.
     * @param {string} params.to - Starting before this moment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AppointmentList>}
     */
    visitsAppointmentsList(params?: { limit?: number, offset?: number, order?: VisitsAppointmentsListOrder, owner?: string, organizationId?: string, state?: VisitsAppointmentsListState, kind?: VisitsAppointmentsListKind, reassign?: boolean, visitId?: string, calendarState?: string, from?: string, to?: string }): Promise<Models.AppointmentList>;
    /**
     * The appointments the caller reaches: a sales user their own and those of the customers and people in the scope of their right to read appointments; a Cockpit user all. `reassign=true` is the queue of appointments to re-assign.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {VisitsAppointmentsListOrder} order - Sort as column.asc or column.desc.
     * @param {string} owner - Only this owner (person reference).
     * @param {string} organizationId - Only this customer.
     * @param {VisitsAppointmentsListState} state - Only this state.
     * @param {VisitsAppointmentsListKind} kind - Only this kind.
     * @param {boolean} reassign - The queue to re-assign.
     * @param {string} visitId - Only the appointment of this visit.
     * @param {string} calendarState - Only this calendar state.
     * @param {string} from - Starting at or after this moment.
     * @param {string} to - Starting before this moment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AppointmentList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsAppointmentsList(limit?: number, offset?: number, order?: VisitsAppointmentsListOrder, owner?: string, organizationId?: string, state?: VisitsAppointmentsListState, kind?: VisitsAppointmentsListKind, reassign?: boolean, visitId?: string, calendarState?: string, from?: string, to?: string): Promise<Models.AppointmentList>;
    visitsAppointmentsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: VisitsAppointmentsListOrder, owner?: string, organizationId?: string, state?: VisitsAppointmentsListState, kind?: VisitsAppointmentsListKind, reassign?: boolean, visitId?: string, calendarState?: string, from?: string, to?: string } | number,
        ...rest: [(number)?, (VisitsAppointmentsListOrder)?, (string)?, (string)?, (VisitsAppointmentsListState)?, (VisitsAppointmentsListKind)?, (boolean)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.AppointmentList> {
        let params: { limit?: number, offset?: number, order?: VisitsAppointmentsListOrder, owner?: string, organizationId?: string, state?: VisitsAppointmentsListState, kind?: VisitsAppointmentsListKind, reassign?: boolean, visitId?: string, calendarState?: string, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: VisitsAppointmentsListOrder, owner?: string, organizationId?: string, state?: VisitsAppointmentsListState, kind?: VisitsAppointmentsListKind, reassign?: boolean, visitId?: string, calendarState?: string, from?: string, to?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as VisitsAppointmentsListOrder,
                owner: rest[2] as string,
                organizationId: rest[3] as string,
                state: rest[4] as VisitsAppointmentsListState,
                kind: rest[5] as VisitsAppointmentsListKind,
                reassign: rest[6] as boolean,
                visitId: rest[7] as string,
                calendarState: rest[8] as string,
                from: rest[9] as string,
                to: rest[10] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const owner = params.owner;
        const organizationId = params.organizationId;
        const state = params.state;
        const kind = params.kind;
        const reassign = params.reassign;
        const visitId = params.visitId;
        const calendarState = params.calendarState;
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/visits/appointments';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "reassign", reassign);
        Client.appendQuery(uri, "visit_id", visitId);
        Client.appendQuery(uri, "calendar_state", calendarState);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
     * Plans a slot with a customer in the caller's scope. A sales user owns it; a Cockpit user owns it or names an owner, and planning for a sales user needs the setting operators_plan_for_sales_users. The owner is told when somebody else planned it. With client_id, a repeat answers the existing appointment with 200.
     *
     * @param {string} params.organizationId - The customer.
     * @param {string} params.startsAt - When it starts.
     * @param {string} params.city - The city of the place.
     * @param {string} params.clientId - A UUID the device made; the same create twice answers the appointment that exists.
     * @param {string} params.contactId - The contact, if any.
     * @param {string} params.contactName - The contact's name, for the calendar and the device.
     * @param {string} params.endsAt - When it ends; default one hour after the start.
     * @param {VisitsAppointmentsListKind} params.kind - Visit, call or online meeting. Default visit.
     * @param {string} params.note - A note.
     * @param {string} params.owner - The owner, as a person reference. A sales user may name only themselves; a Cockpit user anybody.
     * @param {number} params.placeLatitude - Latitude of the place, for nearness at check-in.
     * @param {number} params.placeLongitude - Longitude of the place.
     * @param {string} params.street - The street of the place.
     * @param {string} params.title - A title.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     */
    visitsAppointmentsCreate(params: { organizationId: string, startsAt: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, street?: string, title?: string, idempotencyKey?: string }): Promise<Models.Appointment>;
    /**
     * Plans a slot with a customer in the caller's scope. A sales user owns it; a Cockpit user owns it or names an owner, and planning for a sales user needs the setting operators_plan_for_sales_users. The owner is told when somebody else planned it. With client_id, a repeat answers the existing appointment with 200.
     *
     * @param {string} organizationId - The customer.
     * @param {string} startsAt - When it starts.
     * @param {string} city - The city of the place.
     * @param {string} clientId - A UUID the device made; the same create twice answers the appointment that exists.
     * @param {string} contactId - The contact, if any.
     * @param {string} contactName - The contact's name, for the calendar and the device.
     * @param {string} endsAt - When it ends; default one hour after the start.
     * @param {VisitsAppointmentsListKind} kind - Visit, call or online meeting. Default visit.
     * @param {string} note - A note.
     * @param {string} owner - The owner, as a person reference. A sales user may name only themselves; a Cockpit user anybody.
     * @param {number} placeLatitude - Latitude of the place, for nearness at check-in.
     * @param {number} placeLongitude - Longitude of the place.
     * @param {string} street - The street of the place.
     * @param {string} title - A title.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsAppointmentsCreate(organizationId: string, startsAt: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, street?: string, title?: string, idempotencyKey?: string): Promise<Models.Appointment>;
    visitsAppointmentsCreate(
        paramsOrFirst: { organizationId: string, startsAt: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, street?: string, title?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (VisitsAppointmentsListKind)?, (string)?, (string)?, (number)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Appointment> {
        let params: { organizationId: string, startsAt: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, street?: string, title?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId: string, startsAt: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, street?: string, title?: string, idempotencyKey?: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                startsAt: rest[0] as string,
                city: rest[1] as string,
                clientId: rest[2] as string,
                contactId: rest[3] as string,
                contactName: rest[4] as string,
                endsAt: rest[5] as string,
                kind: rest[6] as VisitsAppointmentsListKind,
                note: rest[7] as string,
                owner: rest[8] as string,
                placeLatitude: rest[9] as number,
                placeLongitude: rest[10] as number,
                street: rest[11] as string,
                title: rest[12] as string,
                idempotencyKey: rest[13] as string            
            };
        }
        
        const organizationId = params.organizationId;
        const startsAt = params.startsAt;
        const city = params.city;
        const clientId = params.clientId;
        const contactId = params.contactId;
        const contactName = params.contactName;
        const endsAt = params.endsAt;
        const kind = params.kind;
        const note = params.note;
        const owner = params.owner;
        const placeLatitude = params.placeLatitude;
        const placeLongitude = params.placeLongitude;
        const street = params.street;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof startsAt === 'undefined') {
            throw new RevenexxException('Missing required parameter: "startsAt"');
        }

        const apiPath = '/v1/visits/appointments';
        const apiPayload: Payload = {};
        if (typeof city !== 'undefined') {
            apiPayload['city'] = city;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactName !== 'undefined') {
            apiPayload['contact_name'] = contactName;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof street !== 'undefined') {
            apiPayload['street'] = street;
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
     * One appointment in reach; outside the scope it does not exist (404).
     *
     * @param {string} params.id - The appointment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     */
    visitsAppointmentsGet(params: { id: string }): Promise<Models.Appointment>;
    /**
     * One appointment in reach; outside the scope it does not exist (404).
     *
     * @param {string} id - The appointment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsAppointmentsGet(id: string): Promise<Models.Appointment>;
    visitsAppointmentsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Appointment> {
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

        const apiPath = '/v1/visits/appointments/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes an open appointment, based on the version it was read at. `state` may be set to confirmed or missed (only a person sets missed). A new owner takes it out of the queue to re-assign. The owner is told when somebody else changed it.
     *
     * @param {string} params.id - The appointment.
     * @param {string} params.city - The city of the place.
     * @param {string} params.clientId - A UUID the device made; the same create twice answers the appointment that exists.
     * @param {string} params.contactId - The contact, if any.
     * @param {string} params.contactName - The contact's name, for the calendar and the device.
     * @param {string} params.endsAt - When it ends; default one hour after the start.
     * @param {VisitsAppointmentsListKind} params.kind - Visit, call or online meeting. Default visit.
     * @param {string} params.note - A note.
     * @param {string} params.organizationId - The customer.
     * @param {string} params.owner - The owner, as a person reference. A sales user may name only themselves; a Cockpit user anybody.
     * @param {number} params.placeLatitude - Latitude of the place, for nearness at check-in.
     * @param {number} params.placeLongitude - Longitude of the place.
     * @param {string} params.startsAt - When it starts.
     * @param {VisitsAppointmentsUpdateState} params.state - The new state.
     * @param {string} params.street - The street of the place.
     * @param {string} params.title - A title.
     * @param {number} params.version - The version this change was based on; an outdated one answers 409 version_conflict. Without it the change applies to the record as it is now (a Cockpit form).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     */
    visitsAppointmentsUpdate(params: { id: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startsAt?: string, state?: VisitsAppointmentsUpdateState, street?: string, title?: string, version?: number, idempotencyKey?: string }): Promise<Models.Appointment>;
    /**
     * Changes an open appointment, based on the version it was read at. `state` may be set to confirmed or missed (only a person sets missed). A new owner takes it out of the queue to re-assign. The owner is told when somebody else changed it.
     *
     * @param {string} id - The appointment.
     * @param {string} city - The city of the place.
     * @param {string} clientId - A UUID the device made; the same create twice answers the appointment that exists.
     * @param {string} contactId - The contact, if any.
     * @param {string} contactName - The contact's name, for the calendar and the device.
     * @param {string} endsAt - When it ends; default one hour after the start.
     * @param {VisitsAppointmentsListKind} kind - Visit, call or online meeting. Default visit.
     * @param {string} note - A note.
     * @param {string} organizationId - The customer.
     * @param {string} owner - The owner, as a person reference. A sales user may name only themselves; a Cockpit user anybody.
     * @param {number} placeLatitude - Latitude of the place, for nearness at check-in.
     * @param {number} placeLongitude - Longitude of the place.
     * @param {string} startsAt - When it starts.
     * @param {VisitsAppointmentsUpdateState} state - The new state.
     * @param {string} street - The street of the place.
     * @param {string} title - A title.
     * @param {number} version - The version this change was based on; an outdated one answers 409 version_conflict. Without it the change applies to the record as it is now (a Cockpit form).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsAppointmentsUpdate(id: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startsAt?: string, state?: VisitsAppointmentsUpdateState, street?: string, title?: string, version?: number, idempotencyKey?: string): Promise<Models.Appointment>;
    visitsAppointmentsUpdate(
        paramsOrFirst: { id: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startsAt?: string, state?: VisitsAppointmentsUpdateState, street?: string, title?: string, version?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (VisitsAppointmentsListKind)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?, (VisitsAppointmentsUpdateState)?, (string)?, (string)?, (number)?, (string)?]    
    ): Promise<Models.Appointment> {
        let params: { id: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startsAt?: string, state?: VisitsAppointmentsUpdateState, street?: string, title?: string, version?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, city?: string, clientId?: string, contactId?: string, contactName?: string, endsAt?: string, kind?: VisitsAppointmentsListKind, note?: string, organizationId?: string, owner?: string, placeLatitude?: number, placeLongitude?: number, startsAt?: string, state?: VisitsAppointmentsUpdateState, street?: string, title?: string, version?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                city: rest[0] as string,
                clientId: rest[1] as string,
                contactId: rest[2] as string,
                contactName: rest[3] as string,
                endsAt: rest[4] as string,
                kind: rest[5] as VisitsAppointmentsListKind,
                note: rest[6] as string,
                organizationId: rest[7] as string,
                owner: rest[8] as string,
                placeLatitude: rest[9] as number,
                placeLongitude: rest[10] as number,
                startsAt: rest[11] as string,
                state: rest[12] as VisitsAppointmentsUpdateState,
                street: rest[13] as string,
                title: rest[14] as string,
                version: rest[15] as number,
                idempotencyKey: rest[16] as string            
            };
        }
        
        const id = params.id;
        const city = params.city;
        const clientId = params.clientId;
        const contactId = params.contactId;
        const contactName = params.contactName;
        const endsAt = params.endsAt;
        const kind = params.kind;
        const note = params.note;
        const organizationId = params.organizationId;
        const owner = params.owner;
        const placeLatitude = params.placeLatitude;
        const placeLongitude = params.placeLongitude;
        const startsAt = params.startsAt;
        const state = params.state;
        const street = params.street;
        const title = params.title;
        const version = params.version;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/appointments/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof city !== 'undefined') {
            apiPayload['city'] = city;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactName !== 'undefined') {
            apiPayload['contact_name'] = contactName;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof state !== 'undefined') {
            apiPayload['state'] = state;
        }
        if (typeof street !== 'undefined') {
            apiPayload['street'] = street;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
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
     * Cancels an open appointment with an optional reason; it stays readable. Cancelling twice answers it unchanged; the calendar event is removed.
     *
     * @param {string} params.id - The appointment.
     * @param {string} params.reason - Why.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     */
    visitsAppointmentsCancel(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.Appointment>;
    /**
     * Cancels an open appointment with an optional reason; it stays readable. Cancelling twice answers it unchanged; the calendar event is removed.
     *
     * @param {string} id - The appointment.
     * @param {string} reason - Why.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Appointment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsAppointmentsCancel(id: string, reason?: string, idempotencyKey?: string): Promise<Models.Appointment>;
    visitsAppointmentsCancel(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Appointment> {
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

        const apiPath = '/v1/visits/appointments/{id}/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Dated items between two dates (to inclusive, at most 62 days): appointments, due tasks and the owner's busy times (start and end only). The shape the Cockpit calendar view reads.
     *
     * @param {string} params.from - First day.
     * @param {string} params.to - Last day, inclusive.
     * @param {string} params.owner - Only this owner (person reference).
     * @throws {RevenexxException}
     * @returns {Promise<Models.PlannerRange>}
     */
    visitsPlannerRange(params?: { from?: string, to?: string, owner?: string }): Promise<Models.PlannerRange>;
    /**
     * Dated items between two dates (to inclusive, at most 62 days): appointments, due tasks and the owner's busy times (start and end only). The shape the Cockpit calendar view reads.
     *
     * @param {string} from - First day.
     * @param {string} to - Last day, inclusive.
     * @param {string} owner - Only this owner (person reference).
     * @throws {RevenexxException}
     * @returns {Promise<Models.PlannerRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsPlannerRange(from?: string, to?: string, owner?: string): Promise<Models.PlannerRange>;
    visitsPlannerRange(
        paramsOrFirst?: { from?: string, to?: string, owner?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.PlannerRange> {
        let params: { from?: string, to?: string, owner?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { from?: string, to?: string, owner?: string };
        } else {
            params = {
                from: paramsOrFirst as string,
                to: rest[0] as string,
                owner: rest[1] as string            
            };
        }
        
        const from = params.from;
        const to = params.to;
        const owner = params.owner;


        const apiPath = '/v1/visits/planner';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);
        Client.appendQuery(uri, "owner", owner);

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
