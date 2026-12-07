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
     * @throws {RevenexxException}
     * @returns {Promise<Models.Impersonation>}
     */
    salesRepsActingEnd(params: { id: string }): Promise<Models.Impersonation>;
    /**
     * Called by the shop's server when a handed-over buyer session ends — the buyer signed out, or the session ran out. The id is the `acting` value the shop received on the sign-in link. Only the buyer the entry names may end it; ending one already closed answers it unchanged.
     *
     * @param {string} id - The entry, as the sign-in link carried it in `acting`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Impersonation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsActingEnd(id: string): Promise<Models.Impersonation>;
    salesRepsActingEnd(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Impersonation> {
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

        const apiPath = '/v1/sales-reps/acting/{id}/end'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepLeft>}
     */
    salesRepsMyActingLeave(): Promise<Models.RepLeft> {

        const apiPath = '/v1/sales-reps/my/acting/leave';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'post',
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
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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

        const apiPath = '/v1/sales-reps/my/customers/{organization_id}/contacts'.replace('{organization_id}', String(organizationId));
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Hand the signed-in rep a buyer session for one person of a customer they carry, and answer the shop address that opens it. In this order: one of the sales user's roles has to grant `revenexx.sales_reps.act_for_buyer`, the customer has to be within that key's reach (the customers they carry, their team's, or all), and the person has to belong to it; then the log entry is recorded (rep, customer, person, start, reason), and only then is the buyer session minted through the customers app's hand-off — so a session nobody can attribute never exists. A refused mint closes the entry at once. One handover per rep is open at a time: a new one ends the one before. The answer's `url` is the sign-in link page of the storefront serving the buyer's market (the tenant's storefronts in Experience Studio, at the page their theme declares; the setting `act_link_url` overrides it) carrying the sign-in secret, the landing the tenant chose (`act_landing`: `home` or `quick_order`), the entry's id as `acting`, and the market, locale and currency matching the buyer's language and country. ⚠ `url` is a credential for one hour and one use: hand it to the rep's browser, never log it.
     *
     * @param {string} params.organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {string} params.contactId - The person to act as. It has to belong to the customer in the path.
     * @param {string} params.reason - Why the rep acts for this buyer, recorded in the log.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepActed>}
     */
    salesRepsMyCustomersContactsAct(params: { organizationId: string, contactId: string, reason?: string }): Promise<Models.RepActed>;
    /**
     * Hand the signed-in rep a buyer session for one person of a customer they carry, and answer the shop address that opens it. In this order: one of the sales user's roles has to grant `revenexx.sales_reps.act_for_buyer`, the customer has to be within that key's reach (the customers they carry, their team's, or all), and the person has to belong to it; then the log entry is recorded (rep, customer, person, start, reason), and only then is the buyer session minted through the customers app's hand-off — so a session nobody can attribute never exists. A refused mint closes the entry at once. One handover per rep is open at a time: a new one ends the one before. The answer's `url` is the sign-in link page of the storefront serving the buyer's market (the tenant's storefronts in Experience Studio, at the page their theme declares; the setting `act_link_url` overrides it) carrying the sign-in secret, the landing the tenant chose (`act_landing`: `home` or `quick_order`), the entry's id as `acting`, and the market, locale and currency matching the buyer's language and country. ⚠ `url` is a credential for one hour and one use: hand it to the rep's browser, never log it.
     *
     * @param {string} organizationId - The customer, as the customers app knows the organization. It has to be one the signed-in rep carries.
     * @param {string} contactId - The person to act as. It has to belong to the customer in the path.
     * @param {string} reason - Why the rep acts for this buyer, recorded in the log.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepActed>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyCustomersContactsAct(organizationId: string, contactId: string, reason?: string): Promise<Models.RepActed>;
    salesRepsMyCustomersContactsAct(
        paramsOrFirst: { organizationId: string, contactId: string, reason?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepActed> {
        let params: { organizationId: string, contactId: string, reason?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId: string, contactId: string, reason?: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                contactId: rest[0] as string,
                reason: rest[1] as string            
            };
        }
        
        const organizationId = params.organizationId;
        const contactId = params.contactId;
        const reason = params.reason;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/sales-reps/my/customers/{organization_id}/contacts/{contact_id}/act'.replace('{organization_id}', String(organizationId)).replace('{contact_id}', String(contactId));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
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
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerRep>}
     */
    salesRepsMyProfileUpdate(params?: { showsEmail?: boolean, showsPhone?: boolean }): Promise<Models.BuyerRep>;
    /**
     * The rep's own choice of whether the buyers they carry see their address and their phone number. Only these two flags; anything else in the body is refused.
     *
     * @param {boolean} showsEmail - Whether a buyer of a customer this rep carries is shown the rep's `email` (GET /sales-reps/my/reps). False by default: the address is the rep's own to publish, so a rep or an operator switches it on. The name is always shown.
     * @param {boolean} showsPhone - Whether a buyer of a customer this rep carries is shown the rep's `phone` (GET /sales-reps/my/reps). False by default, for the same reason as `shows_email`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerRep>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsMyProfileUpdate(showsEmail?: boolean, showsPhone?: boolean): Promise<Models.BuyerRep>;
    salesRepsMyProfileUpdate(
        paramsOrFirst?: { showsEmail?: boolean, showsPhone?: boolean } | boolean,
        ...rest: [(boolean)?]    
    ): Promise<Models.BuyerRep> {
        let params: { showsEmail?: boolean, showsPhone?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { showsEmail?: boolean, showsPhone?: boolean };
        } else {
            params = {
                showsEmail: paramsOrFirst as boolean,
                showsPhone: rest[0] as boolean            
            };
        }
        
        const showsEmail = params.showsEmail;
        const showsPhone = params.showsPhone;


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
            'content-type': 'application/json',
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Who looks after the buyer's company: every active rep carrying it, the responsible one first, each with their name and only the contact details the rep chose to show. A buyer with no company, or a company nobody carries, gets an empty list.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerReps>}
     */
    salesRepsMyRepsList(): Promise<Models.BuyerReps> {

        const apiPath = '/v1/sales-reps/my/reps';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepResolution>}
     */
    salesRepsPrincipalResolve(params: { repCode: string }): Promise<Models.RepResolution>;
    /**
     * The capability the API gateway calls to turn `X-Revenexx-Principal: rep:<code>` into the caller it forwards (this app is the role provider for subject `sales_user`). Sent `{rep_code}`, it answers the person in the shape every role provider answers (ADR-0148 §22): `active` is true only for a sales user the merchant has not deactivated, and the gateway refuses an inactive one before any app runs. `permissions` is the union of the keys of the person's active roles; `roles` names those roles; `scope` maps each key to how far it reaches (`own`, `team`, `all` — the widest among the roles granting it), with `default` the narrowest of the person's roles and `team` their team code; `limits` holds each limit at the highest value a role states. The gateway asks on every call (30 seconds cached), so a change takes effect within half a minute. An inactive sales user holds nothing. The code is composed (Unicode NFC) before it is compared, as the stored code is.
     *
     * @param {string} repCode - The code the rep portal asserted.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepResolution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsPrincipalResolve(repCode: string): Promise<Models.RepResolution>;
    salesRepsPrincipalResolve(
        paramsOrFirst: { repCode: string } | string    
    ): Promise<Models.RepResolution> {
        let params: { repCode: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { repCode: string };
        } else {
            params = {
                repCode: paramsOrFirst as string            
            };
        }
        
        const repCode = params.repCode;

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
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
