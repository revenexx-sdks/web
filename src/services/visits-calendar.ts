import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class VisitsCalendar {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The tenant's account: the Connect connection id (null until one is named), the group, and whether the restriction is proven. No credential.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccountList>}
     */
    visitsCalendarAccounts(): Promise<Models.CalendarAccountList> {

        const apiPath = '/v1/visits/calendar/accounts';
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
     * Names the mailbox group, a mailbox inside it and one outside it, and optionally the Connect connection. With a connection it verifies: sync starts only when the inside mailbox is reached and the outside one refused. Without one the account stays unverified (`no_connection`) and appointments are kept without calendar sync. While the app declares no calendar connection, nothing is verified and the account stays unverified (`calendar_unavailable`).
     *
     * @param {string} params.groupId - The mailbox group the consent is restricted to.
     * @param {string} params.insideMailbox - A mailbox of the group.
     * @param {string} params.outsideMailbox - A mailbox outside the group.
     * @param {string} params.connectionId - The connection in Connect. Optional: without it the account is kept unverified with the reason `no_connection` and nothing syncs.
     * @param {string} params.groupName - Its name.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     */
    visitsCalendarConnect(params: { groupId: string, insideMailbox: string, outsideMailbox: string, connectionId?: string, groupName?: string, idempotencyKey?: string }): Promise<Models.CalendarAccount>;
    /**
     * Names the mailbox group, a mailbox inside it and one outside it, and optionally the Connect connection. With a connection it verifies: sync starts only when the inside mailbox is reached and the outside one refused. Without one the account stays unverified (`no_connection`) and appointments are kept without calendar sync. While the app declares no calendar connection, nothing is verified and the account stays unverified (`calendar_unavailable`).
     *
     * @param {string} groupId - The mailbox group the consent is restricted to.
     * @param {string} insideMailbox - A mailbox of the group.
     * @param {string} outsideMailbox - A mailbox outside the group.
     * @param {string} connectionId - The connection in Connect. Optional: without it the account is kept unverified with the reason `no_connection` and nothing syncs.
     * @param {string} groupName - Its name.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsCalendarConnect(groupId: string, insideMailbox: string, outsideMailbox: string, connectionId?: string, groupName?: string, idempotencyKey?: string): Promise<Models.CalendarAccount>;
    visitsCalendarConnect(
        paramsOrFirst: { groupId: string, insideMailbox: string, outsideMailbox: string, connectionId?: string, groupName?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CalendarAccount> {
        let params: { groupId: string, insideMailbox: string, outsideMailbox: string, connectionId?: string, groupName?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { groupId: string, insideMailbox: string, outsideMailbox: string, connectionId?: string, groupName?: string, idempotencyKey?: string };
        } else {
            params = {
                groupId: paramsOrFirst as string,
                insideMailbox: rest[0] as string,
                outsideMailbox: rest[1] as string,
                connectionId: rest[2] as string,
                groupName: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const groupId = params.groupId;
        const insideMailbox = params.insideMailbox;
        const outsideMailbox = params.outsideMailbox;
        const connectionId = params.connectionId;
        const groupName = params.groupName;
        const idempotencyKey = params.idempotencyKey;

        if (typeof groupId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "groupId"');
        }
        if (typeof insideMailbox === 'undefined') {
            throw new RevenexxException('Missing required parameter: "insideMailbox"');
        }
        if (typeof outsideMailbox === 'undefined') {
            throw new RevenexxException('Missing required parameter: "outsideMailbox"');
        }

        const apiPath = '/v1/visits/calendar/accounts/connect';
        const apiPayload: Payload = {};
        if (typeof connectionId !== 'undefined') {
            apiPayload['connection_id'] = connectionId;
        }
        if (typeof groupId !== 'undefined') {
            apiPayload['group_id'] = groupId;
        }
        if (typeof groupName !== 'undefined') {
            apiPayload['group_name'] = groupName;
        }
        if (typeof insideMailbox !== 'undefined') {
            apiPayload['inside_mailbox'] = insideMailbox;
        }
        if (typeof outsideMailbox !== 'undefined') {
            apiPayload['outside_mailbox'] = outsideMailbox;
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
     * Sync stops; appointments stay.
     *
     * @param {string} params.id - The account.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     */
    visitsCalendarDisconnect(params: { id: string, idempotencyKey?: string }): Promise<Models.CalendarAccount>;
    /**
     * Sync stops; appointments stay.
     *
     * @param {string} id - The account.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsCalendarDisconnect(id: string, idempotencyKey?: string): Promise<Models.CalendarAccount>;
    visitsCalendarDisconnect(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.CalendarAccount> {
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

        const apiPath = '/v1/visits/calendar/accounts/{id}/disconnect'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Re-runs the proof.
     *
     * @param {string} params.id - The account.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     */
    visitsCalendarVerify(params: { id: string, idempotencyKey?: string }): Promise<Models.CalendarAccount>;
    /**
     * Re-runs the proof.
     *
     * @param {string} id - The account.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CalendarAccount>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsCalendarVerify(id: string, idempotencyKey?: string): Promise<Models.CalendarAccount>;
    visitsCalendarVerify(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.CalendarAccount> {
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

        const apiPath = '/v1/visits/calendar/accounts/{id}/verify'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Start and end of the caller's other mailbox events; never a title or text.
     *
     * @param {string} params.from - From.
     * @param {string} params.to - Until.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BusyTimes>}
     */
    visitsCalendarBusy(params?: { from?: string, to?: string }): Promise<Models.BusyTimes>;
    /**
     * Start and end of the caller's other mailbox events; never a title or text.
     *
     * @param {string} from - From.
     * @param {string} to - Until.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BusyTimes>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsCalendarBusy(from?: string, to?: string): Promise<Models.BusyTimes>;
    visitsCalendarBusy(
        paramsOrFirst?: { from?: string, to?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.BusyTimes> {
        let params: { from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { from?: string, to?: string };
        } else {
            params = {
                from: paramsOrFirst as string,
                to: rest[0] as string            
            };
        }
        
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/visits/calendar/busy';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
}
