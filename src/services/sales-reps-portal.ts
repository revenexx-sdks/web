import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class SalesRepsPortal {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Called by the shop's server when a handed-over buyer session ends — the buyer signed out, or the session ran out. The id is the `acting` value the shop received on the sign-in link. Only the buyer the entry names may end it; ending one already closed answers it unchanged.
     *
     * @param {string} params.id - The entry, as the sign-in link carried it in `acting`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Impersonation>}
     */
    salesRepsActingEnd(params: { id: string, idempotencyKey?: string }): Promise<Models.Impersonation>;
    /**
     * Called by the shop's server when a handed-over buyer session ends — the buyer signed out, or the session ran out. The id is the `acting` value the shop received on the sign-in link. Only the buyer the entry names may end it; ending one already closed answers it unchanged.
     *
     * @param {string} id - The entry, as the sign-in link carried it in `acting`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Impersonation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsActingEnd(id: string, idempotencyKey?: string): Promise<Models.Impersonation>;
    salesRepsActingEnd(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Impersonation> {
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

        const apiPath = '/v1/sales-reps/acting/{id}/end'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Leave the buyer's shop: every open entry of the signed-in rep is closed with this moment as its end. An entry already closed is left as it is, so a second call answers an empty list.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepLeft>}
     */
    salesRepsMyActingLeave(params?: { idempotencyKey?: string }): Promise<Models.RepLeft>;
    /**
     * Leave the buyer's shop: every open entry of the signed-in rep is closed with this moment as its end. An entry already closed is left as it is, so a second call answers an empty list.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepLeft>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyActingLeave(idempotencyKey?: string): Promise<Models.RepLeft>;
    salesRepsMyActingLeave(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.RepLeft> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/sales-reps/my/acting/leave';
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
     * Name, team and photo of the sales users a surface names by code — the team view, the field service of the day, a customer's responsible rep, who asked for a release. Only working sales users are answered, in the order asked; a code naming nobody, or somebody who left, is absent. The signed-in rep's own code is allowed. Read by code only, at most 50 at a time: a lookup of people the surface already knows, never a list of everybody.
     *
     * @param {string} params.code - One rep code, or up to 50 separated by commas.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepColleagues>}
     */
    salesRepsMyColleaguesList(params: { code: string }): Promise<Models.RepColleagues>;
    /**
     * Name, team and photo of the sales users a surface names by code — the team view, the field service of the day, a customer's responsible rep, who asked for a release. Only working sales users are answered, in the order asked; a code naming nobody, or somebody who left, is absent. The signed-in rep's own code is allowed. Read by code only, at most 50 at a time: a lookup of people the surface already knows, never a list of everybody.
     *
     * @param {string} code - One rep code, or up to 50 separated by commas.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepColleagues>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyColleaguesList(code: string): Promise<Models.RepColleagues>;
    salesRepsMyColleaguesList(
        paramsOrFirst: { code: string } | string    
    ): Promise<Models.RepColleagues> {
        let params: { code: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string };
        } else {
            params = {
                code: paramsOrFirst as string            
            };
        }
        
        const code = params.code;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/sales-reps/my/colleagues';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "code", code);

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
     * Every customer in the signed-in sales user's reach for `revenexx.customers.organizations.read` (the narrowest scope of their roles when they do not hold it): with `own` the customers they carry, in the order the coverage was recorded; with `team` the customers every member of their team carries (only their own without a team); with `all` every customer, as the customers app lists them. Each item says whether the person carries it themselves, the role they have there, whether they are the responsible rep, and who the customer is as the customers app answers it. A customer out of reach is absent rather than refused. `scope` says which reach this page was read with. Paged 50 at a time at most.
     *
     * @param {number} params.limit - Page size (default and maximum 50). A larger value is clamped.
     * @param {number} params.offset - Row offset (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepWorklist>}
     */
    salesRepsMyCustomersList(params?: { limit?: number, offset?: number }): Promise<Models.RepWorklist>;
    /**
     * Every customer in the signed-in sales user's reach for `revenexx.customers.organizations.read` (the narrowest scope of their roles when they do not hold it): with `own` the customers they carry, in the order the coverage was recorded; with `team` the customers every member of their team carries (only their own without a team); with `all` every customer, as the customers app lists them. Each item says whether the person carries it themselves, the role they have there, whether they are the responsible rep, and who the customer is as the customers app answers it. A customer out of reach is absent rather than refused. `scope` says which reach this page was read with. Paged 50 at a time at most.
     *
     * @param {number} limit - Page size (default and maximum 50). A larger value is clamped.
     * @param {number} offset - Row offset (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepWorklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyCustomersList(limit?: number, offset?: number): Promise<Models.RepWorklist>;
    salesRepsMyCustomersList(
        paramsOrFirst?: { limit?: number, offset?: number } | number,
        ...rest: [(number)?]    
    ): Promise<Models.RepWorklist> {
        let params: { limit?: number, offset?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;


        const apiPath = '/v1/sales-reps/my/customers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * The contacts of one customer in the sales user's reach for `revenexx.customers.contacts.read`, as the customers app answers them — the list a sales user picks whom to act as from. A customer out of reach is a 404, whether it exists or not.
     *
     * @param {string} params.organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepCustomerContacts>}
     */
    salesRepsMyCustomersContactsList(params: { organizationId: string, limit?: number, offset?: number }): Promise<Models.RepCustomerContacts>;
    /**
     * The contacts of one customer in the sales user's reach for `revenexx.customers.contacts.read`, as the customers app answers them — the list a sales user picks whom to act as from. A customer out of reach is a 404, whether it exists or not.
     *
     * @param {string} organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepCustomerContacts>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyCustomersContactsList(organizationId: string, limit?: number, offset?: number): Promise<Models.RepCustomerContacts>;
    salesRepsMyCustomersContactsList(
        paramsOrFirst: { organizationId: string, limit?: number, offset?: number } | string,
        ...rest: [(number)?, (number)?]    
    ): Promise<Models.RepCustomerContacts> {
        let params: { organizationId: string, limit?: number, offset?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId: string, limit?: number, offset?: number };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                limit: rest[0] as number,
                offset: rest[1] as number            
            };
        }
        
        const organizationId = params.organizationId;
        const limit = params.limit;
        const offset = params.offset;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/sales-reps/my/customers/{organization_id}/contacts'.replace('{organization_id}', encodeURIComponent(Client.simpleValue(organizationId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * Hand the signed-in rep a buyer session for one person of a customer they carry, and answer the shop address that opens it. In this order: one of the sales user's roles has to grant `revenexx.sales_reps.act_for_buyer`, the customer has to be within that key's reach (the customers they carry, their team's, or all), and the person has to belong to it; then the log entry is recorded (rep, customer, person, start, reason), and only then is the buyer session minted through the customers app's hand-off — so a session nobody can attribute never exists. A refused mint closes the entry at once. One handover per rep is open at a time: a new one ends the one before. The answer's `url` is the sign-in link page of the storefront serving the buyer's market (the tenant's storefronts in Experience Studio, at the page their theme declares; the setting `act_link_url` overrides it) carrying the sign-in secret, the landing the tenant chose (`act_landing`: `home` or `quick_order`), the entry's id as `acting`, and the market, locale and currency matching the buyer's language and country. With `tour` the shop starts that tour of the help app: it is checked as the buyer before anything is recorded, and the link carries `tour` and `tour_counts` (`0` or `1`). ⚠ `url` is a credential for one hour and one use: hand it to the rep's browser, never log it.
     *
     * @param {string} params.organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {string} params.contactId - The person to act as. It has to belong to the customer in the path.
     * @param {string} params.reason - Why the rep acts for this buyer, recorded in the log.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {string} params.tour - The key of a tour of the help app to start in the shop. It has to be one this buyer can see. Left out or null, the handover starts none and the help app is not asked.
     * @param {boolean} params.tourCounts - Whether the tour counts as the buyer's own progress. Off by default: the rep is showing it. Without `tour` it has no effect.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepActed>}
     */
    salesRepsMyCustomersContactsAct(params: { organizationId: string, contactId: string, reason?: string, idempotencyKey?: string, tour?: string, tourCounts?: boolean }): Promise<Models.RepActed>;
    /**
     * Hand the signed-in rep a buyer session for one person of a customer they carry, and answer the shop address that opens it. In this order: one of the sales user's roles has to grant `revenexx.sales_reps.act_for_buyer`, the customer has to be within that key's reach (the customers they carry, their team's, or all), and the person has to belong to it; then the log entry is recorded (rep, customer, person, start, reason), and only then is the buyer session minted through the customers app's hand-off — so a session nobody can attribute never exists. A refused mint closes the entry at once. One handover per rep is open at a time: a new one ends the one before. The answer's `url` is the sign-in link page of the storefront serving the buyer's market (the tenant's storefronts in Experience Studio, at the page their theme declares; the setting `act_link_url` overrides it) carrying the sign-in secret, the landing the tenant chose (`act_landing`: `home` or `quick_order`), the entry's id as `acting`, and the market, locale and currency matching the buyer's language and country. With `tour` the shop starts that tour of the help app: it is checked as the buyer before anything is recorded, and the link carries `tour` and `tour_counts` (`0` or `1`). ⚠ `url` is a credential for one hour and one use: hand it to the rep's browser, never log it.
     *
     * @param {string} organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {string} contactId - The person to act as. It has to belong to the customer in the path.
     * @param {string} reason - Why the rep acts for this buyer, recorded in the log.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {string} tour - The key of a tour of the help app to start in the shop. It has to be one this buyer can see. Left out or null, the handover starts none and the help app is not asked.
     * @param {boolean} tourCounts - Whether the tour counts as the buyer's own progress. Off by default: the rep is showing it. Without `tour` it has no effect.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepActed>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyCustomersContactsAct(organizationId: string, contactId: string, reason?: string, idempotencyKey?: string, tour?: string, tourCounts?: boolean): Promise<Models.RepActed>;
    salesRepsMyCustomersContactsAct(
        paramsOrFirst: { organizationId: string, contactId: string, reason?: string, idempotencyKey?: string, tour?: string, tourCounts?: boolean } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (boolean)?]    
    ): Promise<Models.RepActed> {
        let params: { organizationId: string, contactId: string, reason?: string, idempotencyKey?: string, tour?: string, tourCounts?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId: string, contactId: string, reason?: string, idempotencyKey?: string, tour?: string, tourCounts?: boolean };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                contactId: rest[0] as string,
                reason: rest[1] as string,
                idempotencyKey: rest[2] as string,
                tour: rest[3] as string,
                tourCounts: rest[4] as boolean            
            };
        }
        
        const organizationId = params.organizationId;
        const contactId = params.contactId;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;
        const tour = params.tour;
        const tourCounts = params.tourCounts;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/sales-reps/my/customers/{organization_id}/contacts/{contact_id}/act'.replace('{organization_id}', encodeURIComponent(Client.simpleValue(organizationId))).replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof tour !== 'undefined') {
            apiPayload['tour'] = tour;
        }
        if (typeof tourCounts !== 'undefined') {
            apiPayload['tour_counts'] = tourCounts;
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
     * The signed-in rep removes their own photo; every surface shows the initials again. The file is removed first and the rep's record cleared after, so a removal the media storage did not confirm is a 502 and the photo stays. Removing a photo nobody has answers the same, without error. A browser or the edge may still show a removed picture from its cache for up to an hour; the path is never answered again.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepPhoto>}
     */
    salesRepsMyPhotoDelete(params?: { idempotencyKey?: string }): Promise<Models.RepPhoto>;
    /**
     * The signed-in rep removes their own photo; every surface shows the initials again. The file is removed first and the rep's record cleared after, so a removal the media storage did not confirm is a 502 and the photo stays. Removing a photo nobody has answers the same, without error. A browser or the edge may still show a removed picture from its cache for up to an hour; the path is never answered again.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepPhoto>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyPhotoDelete(idempotencyKey?: string): Promise<Models.RepPhoto>;
    salesRepsMyPhotoDelete(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.RepPhoto> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/sales-reps/my/photo';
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
     * The signed-in rep's own photo, from the profile of the rep portal or the Sales Companion. Shown inside the merchant's sales team and to the buyers of the customers the rep carries. The file is stored as a public image of the merchant in the platform's media storage, under a name of this app's choosing that carries no part of the rep's code or name, tagged `sales-reps` and `sales-user-photo`. It is answered as a path under `/cdn/` on the merchant's own domain, never as a storage address. A new photo replaces the old one: the new file is stored first, the rep then points at it — only if their photo did not change meanwhile, else 409 `photo_changed` and the new file is removed again — and the old file is removed last. When the media storage refuses that last removal, the new photo stands and the old file stays in the merchant's media library. The rep's record changes, so the ordinary `rep.updated` event goes out.
     *
     * @param {string} params.content - The image bytes, base64-encoded. A `data:image/…;base64,` prefix is accepted and ignored: the type is read from the bytes, never from a declared one.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepPhoto>}
     */
    salesRepsMyPhotoSet(params: { content: string, idempotencyKey?: string }): Promise<Models.RepPhoto>;
    /**
     * The signed-in rep's own photo, from the profile of the rep portal or the Sales Companion. Shown inside the merchant's sales team and to the buyers of the customers the rep carries. The file is stored as a public image of the merchant in the platform's media storage, under a name of this app's choosing that carries no part of the rep's code or name, tagged `sales-reps` and `sales-user-photo`. It is answered as a path under `/cdn/` on the merchant's own domain, never as a storage address. A new photo replaces the old one: the new file is stored first, the rep then points at it — only if their photo did not change meanwhile, else 409 `photo_changed` and the new file is removed again — and the old file is removed last. When the media storage refuses that last removal, the new photo stands and the old file stays in the merchant's media library. The rep's record changes, so the ordinary `rep.updated` event goes out.
     *
     * @param {string} content - The image bytes, base64-encoded. A `data:image/…;base64,` prefix is accepted and ignored: the type is read from the bytes, never from a declared one.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepPhoto>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyPhotoSet(content: string, idempotencyKey?: string): Promise<Models.RepPhoto>;
    salesRepsMyPhotoSet(
        paramsOrFirst: { content: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.RepPhoto> {
        let params: { content: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { content: string, idempotencyKey?: string };
        } else {
            params = {
                content: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const content = params.content;
        const idempotencyKey = params.idempotencyKey;

        if (typeof content === 'undefined') {
            throw new RevenexxException('Missing required parameter: "content"');
        }

        const apiPath = '/v1/sales-reps/my/photo';
        const apiPayload: Payload = {};
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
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
     * What the signed-in rep's profile page and header show of the rep: the name, the photo, and whether buyers are shown the address and the phone number. The same shape PUT /sales-reps/my/profile answers.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerRep>}
     */
    salesRepsMyProfileRead(): Promise<Models.BuyerRep> {

        const apiPath = '/v1/sales-reps/my/profile';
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
     * The rep's own choice of whether the buyers they carry see their address and their phone number. Only these two flags; anything else in the body is refused.
     *
     * @param {boolean} params.showsEmail - Whether a buyer of a customer this rep carries is shown the rep's `email` (GET /sales-reps/my/reps). False by default: the address is the rep's own to publish, so a rep or an operator switches it on. The name is always shown.
     * @param {boolean} params.showsPhone - Whether a buyer of a customer this rep carries is shown the rep's `phone` (GET /sales-reps/my/reps). False by default, for the same reason as `shows_email`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerRep>}
     */
    salesRepsMyProfileUpdate(params?: { showsEmail?: boolean, showsPhone?: boolean, idempotencyKey?: string }): Promise<Models.BuyerRep>;
    /**
     * The rep's own choice of whether the buyers they carry see their address and their phone number. Only these two flags; anything else in the body is refused.
     *
     * @param {boolean} showsEmail - Whether a buyer of a customer this rep carries is shown the rep's `email` (GET /sales-reps/my/reps). False by default: the address is the rep's own to publish, so a rep or an operator switches it on. The name is always shown.
     * @param {boolean} showsPhone - Whether a buyer of a customer this rep carries is shown the rep's `phone` (GET /sales-reps/my/reps). False by default, for the same reason as `shows_email`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerRep>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyProfileUpdate(showsEmail?: boolean, showsPhone?: boolean, idempotencyKey?: string): Promise<Models.BuyerRep>;
    salesRepsMyProfileUpdate(
        paramsOrFirst?: { showsEmail?: boolean, showsPhone?: boolean, idempotencyKey?: string } | boolean,
        ...rest: [(boolean)?, (string)?]    
    ): Promise<Models.BuyerRep> {
        let params: { showsEmail?: boolean, showsPhone?: boolean, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { showsEmail?: boolean, showsPhone?: boolean, idempotencyKey?: string };
        } else {
            params = {
                showsEmail: paramsOrFirst as boolean,
                showsPhone: rest[0] as boolean,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const showsEmail = params.showsEmail;
        const showsPhone = params.showsPhone;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/sales-reps/my/profile';
        const apiPayload: Payload = {};
        if (typeof showsEmail !== 'undefined') {
            apiPayload['shows_email'] = showsEmail;
        }
        if (typeof showsPhone !== 'undefined') {
            apiPayload['shows_phone'] = showsPhone;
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
     * Who looks after the buyer's company: every active rep carrying it, the responsible one first, each with their name, their photo as a path on the merchant's own domain (`photo_path`, null without one), and only the contact details the rep chose to show. A buyer with no company, or a company nobody carries, gets an empty list.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerReps>}
     */
    salesRepsMyRepsList(): Promise<Models.BuyerReps> {

        const apiPath = '/v1/sales-reps/my/reps';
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
     * The capability the API gateway calls to turn `X-Revenexx-Principal: rep:<code>` into the caller it forwards (this app is the role provider for subject `sales_user`). Sent `{rep_code}`, it answers the person in the shape every role provider answers (ADR-0148 §22): `active` is true only for a sales user the merchant has not deactivated, and the gateway refuses an inactive one before any app runs. `permissions` is the union of the keys of the person's active roles; `roles` names those roles; `scope` maps each key to how far it reaches (`own`, `team`, `all` — the widest among the roles granting it), with `default` the narrowest of the person's roles and `team` their team code; `limits` holds each limit at the highest value a role states. The gateway asks on every call (30 seconds cached), so a change takes effect within half a minute. An inactive sales user holds nothing. The code is composed (Unicode NFC) before it is compared, as the stored code is.
     *
     * @param {string} params.repCode - The code the rep portal asserted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepResolution>}
     */
    salesRepsPrincipalResolve(params: { repCode: string, idempotencyKey?: string }): Promise<Models.RepResolution>;
    /**
     * The capability the API gateway calls to turn `X-Revenexx-Principal: rep:<code>` into the caller it forwards (this app is the role provider for subject `sales_user`). Sent `{rep_code}`, it answers the person in the shape every role provider answers (ADR-0148 §22): `active` is true only for a sales user the merchant has not deactivated, and the gateway refuses an inactive one before any app runs. `permissions` is the union of the keys of the person's active roles; `roles` names those roles; `scope` maps each key to how far it reaches (`own`, `team`, `all` — the widest among the roles granting it), with `default` the narrowest of the person's roles and `team` their team code; `limits` holds each limit at the highest value a role states. The gateway asks on every call (30 seconds cached), so a change takes effect within half a minute. An inactive sales user holds nothing. The code is composed (Unicode NFC) before it is compared, as the stored code is.
     *
     * @param {string} repCode - The code the rep portal asserted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepResolution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsPrincipalResolve(repCode: string, idempotencyKey?: string): Promise<Models.RepResolution>;
    salesRepsPrincipalResolve(
        paramsOrFirst: { repCode: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.RepResolution> {
        let params: { repCode: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { repCode: string, idempotencyKey?: string };
        } else {
            params = {
                repCode: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const repCode = params.repCode;
        const idempotencyKey = params.idempotencyKey;

        if (typeof repCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "repCode"');
        }

        const apiPath = '/v1/sales-reps/principal/resolve';
        const apiPayload: Payload = {};
        if (typeof repCode !== 'undefined') {
            apiPayload['rep_code'] = repCode;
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
