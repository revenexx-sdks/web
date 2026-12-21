import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Factor } from '../enums/factor';

export class Customers {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The same token `POST /customers/auth/magic-link` mints, answered WITH its secret instead of mailed — for a buyer another system has already authenticated and who therefore has no mailbox to check and no link to click. Punchout is the caller it exists for: an ERP hands its user over, this app decides whether that buyer may sign in, and the secret is redeemed through `PUT /customers/auth/magic-link` exactly as a mailed one is. Which is also why the method checked is the magic-link one: a store with `login_magic_link` off cannot redeem what this mints. Nothing is delivered, no account is founded (an address nobody holds is a 404 here, not a registration) and no `contact_event` is written — signing in is mechanics, and this app keeps it off the event bus. Not callable from a browser or a storefront: `handoff_key` is an operations secret configured on the calling app, and a deployment that has none has this capability switched off.
     *
     * @param {string} params.handoffKey - The operations secret that makes the caller a trusted in-cluster app. Configured on both functions; never a value a browser or a storefront holds. In the body rather than a header because the gateway forwards a fixed header set, the same reason session material travels this way.
     * @param {string} params.actingRep - The code of the sales rep who acts for the buyer, when a rep asked for this session. Sent together with `impersonation_id`, or neither. The session the secret opens then remembers the rep: the current-user call answers it, and the gateway hands it to every app the session calls. A buyer's own sign-in never carries one.
     * @param {string} params.contactId - The buyer to sign in, as this app knows them. Exactly one of this and `email` is sent — this one when the caller already resolved the external name to a contact.
     * @param {string} params.email - The buyer to sign in, by address, when the caller holds no contact id. Exactly one of this and `contact_id` is sent. An address nobody holds is a 404 — this route never registers.
     * @param {string} params.impersonationId - The sales-reps app's log entry for this act. Sent together with `acting_rep`, or neither.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthHandoffResponse>}
     */
    customersAuthHandoff(params: { handoffKey: string, actingRep?: string, contactId?: string, email?: string, impersonationId?: string, idempotencyKey?: string }): Promise<Models.AuthHandoffResponse>;
    /**
     * The same token `POST /customers/auth/magic-link` mints, answered WITH its secret instead of mailed — for a buyer another system has already authenticated and who therefore has no mailbox to check and no link to click. Punchout is the caller it exists for: an ERP hands its user over, this app decides whether that buyer may sign in, and the secret is redeemed through `PUT /customers/auth/magic-link` exactly as a mailed one is. Which is also why the method checked is the magic-link one: a store with `login_magic_link` off cannot redeem what this mints. Nothing is delivered, no account is founded (an address nobody holds is a 404 here, not a registration) and no `contact_event` is written — signing in is mechanics, and this app keeps it off the event bus. Not callable from a browser or a storefront: `handoff_key` is an operations secret configured on the calling app, and a deployment that has none has this capability switched off.
     *
     * @param {string} handoffKey - The operations secret that makes the caller a trusted in-cluster app. Configured on both functions; never a value a browser or a storefront holds. In the body rather than a header because the gateway forwards a fixed header set, the same reason session material travels this way.
     * @param {string} actingRep - The code of the sales rep who acts for the buyer, when a rep asked for this session. Sent together with `impersonation_id`, or neither. The session the secret opens then remembers the rep: the current-user call answers it, and the gateway hands it to every app the session calls. A buyer's own sign-in never carries one.
     * @param {string} contactId - The buyer to sign in, as this app knows them. Exactly one of this and `email` is sent — this one when the caller already resolved the external name to a contact.
     * @param {string} email - The buyer to sign in, by address, when the caller holds no contact id. Exactly one of this and `contact_id` is sent. An address nobody holds is a 404 — this route never registers.
     * @param {string} impersonationId - The sales-reps app's log entry for this act. Sent together with `acting_rep`, or neither.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthHandoffResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthHandoff(handoffKey: string, actingRep?: string, contactId?: string, email?: string, impersonationId?: string, idempotencyKey?: string): Promise<Models.AuthHandoffResponse>;
    customersAuthHandoff(
        paramsOrFirst: { handoffKey: string, actingRep?: string, contactId?: string, email?: string, impersonationId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.AuthHandoffResponse> {
        let params: { handoffKey: string, actingRep?: string, contactId?: string, email?: string, impersonationId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { handoffKey: string, actingRep?: string, contactId?: string, email?: string, impersonationId?: string, idempotencyKey?: string };
        } else {
            params = {
                handoffKey: paramsOrFirst as string,
                actingRep: rest[0] as string,
                contactId: rest[1] as string,
                email: rest[2] as string,
                impersonationId: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const handoffKey = params.handoffKey;
        const actingRep = params.actingRep;
        const contactId = params.contactId;
        const email = params.email;
        const impersonationId = params.impersonationId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof handoffKey === 'undefined') {
            throw new RevenexxException('Missing required parameter: "handoffKey"');
        }

        const apiPath = '/v1/customers/auth/handoff';
        const apiPayload: Payload = {};
        if (typeof actingRep !== 'undefined') {
            apiPayload['acting_rep'] = actingRep;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof handoffKey !== 'undefined') {
            apiPayload['handoff_key'] = handoffKey;
        }
        if (typeof impersonationId !== 'undefined') {
            apiPayload['impersonation_id'] = impersonationId;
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
     * An identifier — email address, username or customer number, as the shop allows — and a password go in; a session and the CONTACT behind it come back, so a storefront knows in one call both that the buyer is signed in and who they are. The session is minted server-side rather than handed back from the credential check, because the account route hides the session secret from non-privileged responses and a trusted BFF needs it. `permissions` carries the buyer's effective grants, so a BFF does not need a second call to decide what to render.
     *
     * @param {string} params.password - The password from registration or recovery. Wrong credentials are a 401; a correct one on an undecided application is a 403.
     * @param {string} params.email - Deprecated alias of `identifier`, kept so every storefront written against the earlier contract keeps working. Read exactly like `identifier` — an address, a username or a customer number — and ignored when `identifier` is sent too.
     * @param {string} params.identifier - Who is signing in: the buyer's email address, their username, or their company's customer number. Which of the three a shop accepts is the merchant's choice (`login_identifier_email`, `login_identifier_username`, `login_identifier_customer_number`); a shape the shop does not accept is a 403 `identifier_not_offered`. The shape is read from the value — anything holding an `@` is an address, only digits is a customer number, anything else a username. A customer number names a COMPANY and signs in as its primary contact, which makes it a shared account.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthLoginResponse>}
     */
    customersAuthLogin(params: { password: string, email?: string, identifier?: string, idempotencyKey?: string }): Promise<Models.AuthLoginResponse>;
    /**
     * An identifier — email address, username or customer number, as the shop allows — and a password go in; a session and the CONTACT behind it come back, so a storefront knows in one call both that the buyer is signed in and who they are. The session is minted server-side rather than handed back from the credential check, because the account route hides the session secret from non-privileged responses and a trusted BFF needs it. `permissions` carries the buyer's effective grants, so a BFF does not need a second call to decide what to render.
     *
     * @param {string} password - The password from registration or recovery. Wrong credentials are a 401; a correct one on an undecided application is a 403.
     * @param {string} email - Deprecated alias of `identifier`, kept so every storefront written against the earlier contract keeps working. Read exactly like `identifier` — an address, a username or a customer number — and ignored when `identifier` is sent too.
     * @param {string} identifier - Who is signing in: the buyer's email address, their username, or their company's customer number. Which of the three a shop accepts is the merchant's choice (`login_identifier_email`, `login_identifier_username`, `login_identifier_customer_number`); a shape the shop does not accept is a 403 `identifier_not_offered`. The shape is read from the value — anything holding an `@` is an address, only digits is a customer number, anything else a username. A customer number names a COMPANY and signs in as its primary contact, which makes it a shared account.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthLoginResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthLogin(password: string, email?: string, identifier?: string, idempotencyKey?: string): Promise<Models.AuthLoginResponse>;
    customersAuthLogin(
        paramsOrFirst: { password: string, email?: string, identifier?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.AuthLoginResponse> {
        let params: { password: string, email?: string, identifier?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { password: string, email?: string, identifier?: string, idempotencyKey?: string };
        } else {
            params = {
                password: paramsOrFirst as string,
                email: rest[0] as string,
                identifier: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const password = params.password;
        const email = params.email;
        const identifier = params.identifier;
        const idempotencyKey = params.idempotencyKey;

        if (typeof password === 'undefined') {
            throw new RevenexxException('Missing required parameter: "password"');
        }

        const apiPath = '/v1/customers/auth/login';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof identifier !== 'undefined') {
            apiPayload['identifier'] = identifier;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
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
     * Ends ONE session — the buyer signs out on this device and stays signed in on the others, because the session id is what is revoked and not the account. The contact row is untouched: signing out is not blocking, and a caller wanting the second thing wants `status: "blocked"` on the contact instead. Both ids come from what `/customers/auth/login` answered, and a BFF should drop its own cookie whatever this answers — the session is unusable afterwards either way.
     *
     * @param {string} params.sessionId - The session to revoke — `session.$id` from the login.
     * @param {string} params.userId - The platform user — `session.userId` from the login.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ logged_out?: boolean }>}
     */
    customersAuthLogout(params: { sessionId: string, userId: string, idempotencyKey?: string }): Promise<{ logged_out?: boolean }>;
    /**
     * Ends ONE session — the buyer signs out on this device and stays signed in on the others, because the session id is what is revoked and not the account. The contact row is untouched: signing out is not blocking, and a caller wanting the second thing wants `status: "blocked"` on the contact instead. Both ids come from what `/customers/auth/login` answered, and a BFF should drop its own cookie whatever this answers — the session is unusable afterwards either way.
     *
     * @param {string} sessionId - The session to revoke — `session.$id` from the login.
     * @param {string} userId - The platform user — `session.userId` from the login.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ logged_out?: boolean }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthLogout(sessionId: string, userId: string, idempotencyKey?: string): Promise<{ logged_out?: boolean }>;
    customersAuthLogout(
        paramsOrFirst: { sessionId: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ logged_out?: boolean }> {
        let params: { sessionId: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sessionId: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                sessionId: paramsOrFirst as string,
                userId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const sessionId = params.sessionId;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof sessionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionId"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/logout';
        const apiPayload: Payload = {};
        if (typeof sessionId !== 'undefined') {
            apiPayload['session_id'] = sessionId;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * Sign in without a password: a link goes to the address, and `PUT /customers/auth/magic-link` turns it into a session. Only a buyer this shop holds, with a login of its own, who may sign in is sent one. For anybody else — an address nobody holds, a contact with no login, a blocked buyer or company, an undecided application, a buyer whose company switched sign-in links off — nothing is created and nothing is sent, and the answer is the same 201 in the same shape, so it cannot be used to find out who is a customer. It never founds an account. The address is matched without regard to case or the spaces around it, and the link goes to the address as the contact holds it. The mail is this shop's own template through the messaging service; the secret is not in this response, only in the link. A login holds one live link or code at a time: asking for a new one voids the one before it. A login is sent at most three links and codes together in ten minutes; a request over that mints nothing and mails nothing, so the link or code the buyer already holds stays good, and is answered exactly like any other request.
     *
     * @param {string} params.email - Who to send the link to. An address that cannot sign in is answered exactly like one that can, and nothing is sent to it.
     * @param {string} params.url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters; the first two are what the confirm call takes.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMagicLinkResponse>}
     */
    customersAuthMagicLink(params: { email: string, url: string, idempotencyKey?: string }): Promise<Models.AuthMagicLinkResponse>;
    /**
     * Sign in without a password: a link goes to the address, and `PUT /customers/auth/magic-link` turns it into a session. Only a buyer this shop holds, with a login of its own, who may sign in is sent one. For anybody else — an address nobody holds, a contact with no login, a blocked buyer or company, an undecided application, a buyer whose company switched sign-in links off — nothing is created and nothing is sent, and the answer is the same 201 in the same shape, so it cannot be used to find out who is a customer. It never founds an account. The address is matched without regard to case or the spaces around it, and the link goes to the address as the contact holds it. The mail is this shop's own template through the messaging service; the secret is not in this response, only in the link. A login holds one live link or code at a time: asking for a new one voids the one before it. A login is sent at most three links and codes together in ten minutes; a request over that mints nothing and mails nothing, so the link or code the buyer already holds stays good, and is answered exactly like any other request.
     *
     * @param {string} email - Who to send the link to. An address that cannot sign in is answered exactly like one that can, and nothing is sent to it.
     * @param {string} url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters; the first two are what the confirm call takes.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMagicLinkResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthMagicLink(email: string, url: string, idempotencyKey?: string): Promise<Models.AuthMagicLinkResponse>;
    customersAuthMagicLink(
        paramsOrFirst: { email: string, url: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AuthMagicLinkResponse> {
        let params: { email: string, url: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, url: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                url: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const email = params.email;
        const url = params.url;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }
        if (typeof url === 'undefined') {
            throw new RevenexxException('Missing required parameter: "url"');
        }

        const apiPath = '/v1/customers/auth/magic-link';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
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
     * The buyer clicked the link and the storefront read `userId` and `secret` out of it. Answers exactly what a password login answers — session, contact and effective grants — because a shop must not have to branch on how somebody signed in.
     *
     * @param {string} params.secret - The one-time secret the mailed link carried. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} params.userId - The `userId` the mailed link carried.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMagicLinkConfirmResponse>}
     */
    customersAuthMagicLinkConfirm(params: { secret: string, userId: string, idempotencyKey?: string }): Promise<Models.AuthMagicLinkConfirmResponse>;
    /**
     * The buyer clicked the link and the storefront read `userId` and `secret` out of it. Answers exactly what a password login answers — session, contact and effective grants — because a shop must not have to branch on how somebody signed in.
     *
     * @param {string} secret - The one-time secret the mailed link carried. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} userId - The `userId` the mailed link carried.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMagicLinkConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthMagicLinkConfirm(secret: string, userId: string, idempotencyKey?: string): Promise<Models.AuthMagicLinkConfirmResponse>;
    customersAuthMagicLinkConfirm(
        paramsOrFirst: { secret: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AuthMagicLinkConfirmResponse> {
        let params: { secret: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { secret: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                secret: paramsOrFirst as string,
                userId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const secret = params.secret;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof secret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "secret"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/magic-link';
        const apiPayload: Payload = {};
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * The platform user, the customer record mirrored against it and the effective grants, in one call. The expected caller is a trusted storefront BFF holding the session on the buyer's behalf, which is why the ids travel in the body rather than in a browser-facing header. The grants are derived here on every call rather than returned from anywhere they could be cached, so a role changed a second ago is already reflected.
     *
     * @param {string} params.sessionId - The session the storefront holds for that user — `session.$id` from the login. A revoked or expired one is a 401.
     * @param {string} params.userId - The platform user to resolve — `session.userId` from the login.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMeResponse>}
     */
    customersAuthMe(params: { sessionId: string, userId: string, idempotencyKey?: string }): Promise<Models.AuthMeResponse>;
    /**
     * The platform user, the customer record mirrored against it and the effective grants, in one call. The expected caller is a trusted storefront BFF holding the session on the buyer's behalf, which is why the ids travel in the body rather than in a browser-facing header. The grants are derived here on every call rather than returned from anywhere they could be cached, so a role changed a second ago is already reflected.
     *
     * @param {string} sessionId - The session the storefront holds for that user — `session.$id` from the login. A revoked or expired one is a 401.
     * @param {string} userId - The platform user to resolve — `session.userId` from the login.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthMeResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthMe(sessionId: string, userId: string, idempotencyKey?: string): Promise<Models.AuthMeResponse>;
    customersAuthMe(
        paramsOrFirst: { sessionId: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AuthMeResponse> {
        let params: { sessionId: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sessionId: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                sessionId: paramsOrFirst as string,
                userId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const sessionId = params.sessionId;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof sessionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionId"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/me';
        const apiPayload: Payload = {};
        if (typeof sessionId !== 'undefined') {
            apiPayload['session_id'] = sessionId;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * Between the password and the finished session: the buyer has proved one thing and is asked for another. Takes the session the password sign-in answered, and challenges the user that session belongs to; a user named by the caller is not read. Until the session checks out nothing is read about anybody and nothing is mailed. Answered through `PUT /customers/auth/mfa/challenge` with the same session. Needs a platform build that returns the challenge code; without one there is no way to read what to send, and the call answers 502 rather than mailing an empty challenge.
     *
     * @param {string} params.sessionSecret - The `session.secret` the password sign-in answered. It is what proves the password; the user challenged is the one it belongs to.
     * @param {Factor} params.factor - Which factor to challenge. `email` (the default) is the only one this route sends; any other value is a 400 `factor_not_supported`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthMfaChallengeResponse>}
     */
    customersAuthMfaChallenge(params: { sessionSecret: string, factor?: Factor, idempotencyKey?: string }): Promise<Models.DefaultAuthMfaChallengeResponse>;
    /**
     * Between the password and the finished session: the buyer has proved one thing and is asked for another. Takes the session the password sign-in answered, and challenges the user that session belongs to; a user named by the caller is not read. Until the session checks out nothing is read about anybody and nothing is mailed. Answered through `PUT /customers/auth/mfa/challenge` with the same session. Needs a platform build that returns the challenge code; without one there is no way to read what to send, and the call answers 502 rather than mailing an empty challenge.
     *
     * @param {string} sessionSecret - The `session.secret` the password sign-in answered. It is what proves the password; the user challenged is the one it belongs to.
     * @param {Factor} factor - Which factor to challenge. `email` (the default) is the only one this route sends; any other value is a 400 `factor_not_supported`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthMfaChallengeResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthMfaChallenge(sessionSecret: string, factor?: Factor, idempotencyKey?: string): Promise<Models.DefaultAuthMfaChallengeResponse>;
    customersAuthMfaChallenge(
        paramsOrFirst: { sessionSecret: string, factor?: Factor, idempotencyKey?: string } | string,
        ...rest: [(Factor)?, (string)?]    
    ): Promise<Models.DefaultAuthMfaChallengeResponse> {
        let params: { sessionSecret: string, factor?: Factor, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sessionSecret: string, factor?: Factor, idempotencyKey?: string };
        } else {
            params = {
                sessionSecret: paramsOrFirst as string,
                factor: rest[0] as Factor,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const sessionSecret = params.sessionSecret;
        const factor = params.factor;
        const idempotencyKey = params.idempotencyKey;

        if (typeof sessionSecret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionSecret"');
        }

        const apiPath = '/v1/customers/auth/mfa/challenge';
        const apiPayload: Payload = {};
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof sessionSecret !== 'undefined') {
            apiPayload['session_secret'] = sessionSecret;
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
     * The code the buyer typed, against the challenge it was sent for. The session becomes fully authenticated when this answers, and the answer is the one every completed sign-in gives: the session (without its secret, which the caller already holds) and the contact.
     *
     * @param {string} params.challengeId - The `$id` the send answered with.
     * @param {string} params.code - What the buyer typed.
     * @param {string} params.sessionSecret - The same session the challenge was created with.
     * @param {string} params.userId - Not read. Whose sign-in this completes comes from the identity service.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthMfaChallengeConfirmResponse>}
     */
    customersAuthMfaChallengeConfirm(params: { challengeId: string, code: string, sessionSecret: string, userId?: string, idempotencyKey?: string }): Promise<Models.DefaultAuthMfaChallengeConfirmResponse>;
    /**
     * The code the buyer typed, against the challenge it was sent for. The session becomes fully authenticated when this answers, and the answer is the one every completed sign-in gives: the session (without its secret, which the caller already holds) and the contact.
     *
     * @param {string} challengeId - The `$id` the send answered with.
     * @param {string} code - What the buyer typed.
     * @param {string} sessionSecret - The same session the challenge was created with.
     * @param {string} userId - Not read. Whose sign-in this completes comes from the identity service.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthMfaChallengeConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthMfaChallengeConfirm(challengeId: string, code: string, sessionSecret: string, userId?: string, idempotencyKey?: string): Promise<Models.DefaultAuthMfaChallengeConfirmResponse>;
    customersAuthMfaChallengeConfirm(
        paramsOrFirst: { challengeId: string, code: string, sessionSecret: string, userId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.DefaultAuthMfaChallengeConfirmResponse> {
        let params: { challengeId: string, code: string, sessionSecret: string, userId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { challengeId: string, code: string, sessionSecret: string, userId?: string, idempotencyKey?: string };
        } else {
            params = {
                challengeId: paramsOrFirst as string,
                code: rest[0] as string,
                sessionSecret: rest[1] as string,
                userId: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const challengeId = params.challengeId;
        const code = params.code;
        const sessionSecret = params.sessionSecret;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof challengeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "challengeId"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof sessionSecret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionSecret"');
        }

        const apiPath = '/v1/customers/auth/mfa/challenge';
        const apiPayload: Payload = {};
        if (typeof challengeId !== 'undefined') {
            apiPayload['challenge_id'] = challengeId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof sessionSecret !== 'undefined') {
            apiPayload['session_secret'] = sessionSecret;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * The same token as the sign-in link, delivered as a short code instead — for a buyer on a phone, where leaving for a mail client and coming back loses the checkout they were in the middle of. Six digits by default; six characters from 0-9 and a-f where the shop's `otp_code_format` setting says `alphanumeric`, and also while the identity service has not confirmed the limits that make six digits safe. Redeemed with `PUT /customers/auth/otp`. Sent under the same rule as the link: only to a buyer who may sign in, and for anybody else nothing is created or sent while the answer looks exactly the same. A login is sent at most three links and codes together in ten minutes; a request over that mints nothing and mails nothing, so the link or code the buyer already holds stays good, and is answered exactly like any other request.
     *
     * @param {string} params.email - Who to send the code to. As with the sign-in link, an address that cannot sign in is answered exactly like one that can, and nothing is sent to it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthOtpResponse>}
     */
    customersAuthOtp(params: { email: string, idempotencyKey?: string }): Promise<Models.AuthOtpResponse>;
    /**
     * The same token as the sign-in link, delivered as a short code instead — for a buyer on a phone, where leaving for a mail client and coming back loses the checkout they were in the middle of. Six digits by default; six characters from 0-9 and a-f where the shop's `otp_code_format` setting says `alphanumeric`, and also while the identity service has not confirmed the limits that make six digits safe. Redeemed with `PUT /customers/auth/otp`. Sent under the same rule as the link: only to a buyer who may sign in, and for anybody else nothing is created or sent while the answer looks exactly the same. A login is sent at most three links and codes together in ten minutes; a request over that mints nothing and mails nothing, so the link or code the buyer already holds stays good, and is answered exactly like any other request.
     *
     * @param {string} email - Who to send the code to. As with the sign-in link, an address that cannot sign in is answered exactly like one that can, and nothing is sent to it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthOtpResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthOtp(email: string, idempotencyKey?: string): Promise<Models.AuthOtpResponse>;
    customersAuthOtp(
        paramsOrFirst: { email: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.AuthOtpResponse> {
        let params: { email: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const email = params.email;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }

        const apiPath = '/v1/customers/auth/otp';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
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
     * The code the buyer typed, plus the address it was asked for. Answers exactly what a password login answers — session, contact and effective grants — so a storefront never has to branch on how somebody signed in. The code is spent on first use and expires, so a second attempt with the same one is a 401 rather than a second session. Spaces in the typed code and the case of its letters do not matter, and a code mailed before the shop changed its code format still works until it expires. A code takes five wrong tries; after them it is void, even when right, until a new one is asked for, and it is refused in the same words as a wrong code. Ten wrong tries of a login within an hour, sent through either sign-in route, have every code of it refused until the hour has passed; a sign-in link still signs in. Asking for a new code, or a new link, voids the one before it.
     *
     * @param {string} params.email - The address the code was asked for. Matched as the request matched it, without regard to case or the spaces around it.
     * @param {string} params.secret - The code the buyer typed. Spaces and the case of its letters do not matter. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthOtpConfirmResponse>}
     */
    customersAuthOtpConfirm(params: { email: string, secret: string, idempotencyKey?: string }): Promise<Models.AuthOtpConfirmResponse>;
    /**
     * The code the buyer typed, plus the address it was asked for. Answers exactly what a password login answers — session, contact and effective grants — so a storefront never has to branch on how somebody signed in. The code is spent on first use and expires, so a second attempt with the same one is a 401 rather than a second session. Spaces in the typed code and the case of its letters do not matter, and a code mailed before the shop changed its code format still works until it expires. A code takes five wrong tries; after them it is void, even when right, until a new one is asked for, and it is refused in the same words as a wrong code. Ten wrong tries of a login within an hour, sent through either sign-in route, have every code of it refused until the hour has passed; a sign-in link still signs in. Asking for a new code, or a new link, voids the one before it.
     *
     * @param {string} email - The address the code was asked for. Matched as the request matched it, without regard to case or the spaces around it.
     * @param {string} secret - The code the buyer typed. Spaces and the case of its letters do not matter. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthOtpConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthOtpConfirm(email: string, secret: string, idempotencyKey?: string): Promise<Models.AuthOtpConfirmResponse>;
    customersAuthOtpConfirm(
        paramsOrFirst: { email: string, secret: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AuthOtpConfirmResponse> {
        let params: { email: string, secret: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, secret: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                secret: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const email = params.email;
        const secret = params.secret;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }
        if (typeof secret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "secret"');
        }

        const apiPath = '/v1/customers/auth/otp';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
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
     * Step one of two: a link goes to the address given, and `PUT /customers/auth/recovery` is what the buyer's browser comes back to. The identity service mints the token; the MAIL is this shop's own — the tenant's template, layout, language and sending domain, through the messaging service. The secret is NOT in this answer: it exists only inside the mailed link, which is the whole point of the two-step shape, and echoing it here would make the mail decorative. One thing about the contact CAN change: a buyer this shop holds who carries no platform login — an address written straight into the record by an import — is given one here, because the alternative is telling the one person who cannot help themselves that no account exists, with no other way in. Only a buyer who may sign in is given one: a blocked buyer, an application not yet approved and a contact in the trash get none. A login under the user this app mints for the address that no buyer names is deleted and replaced, never taken over. The address is matched without regard to case or the spaces around it, and the mail goes to the address as the contact holds it. Nothing else about the contact moves, and the password only moves in step two.
     *
     * @param {string} params.email - Who to send the recovery mail to. An address nobody holds is not distinguished here — do not build an account-existence check on the answer.
     * @param {string} params.url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters — the first two are what the confirm call takes. Same shape the identity service's own mail used, so a storefront that already handles that link needs no change.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthRecoveryResponse>}
     */
    customersAuthRecovery(params: { email: string, url: string, idempotencyKey?: string }): Promise<Models.AuthRecoveryResponse>;
    /**
     * Step one of two: a link goes to the address given, and `PUT /customers/auth/recovery` is what the buyer's browser comes back to. The identity service mints the token; the MAIL is this shop's own — the tenant's template, layout, language and sending domain, through the messaging service. The secret is NOT in this answer: it exists only inside the mailed link, which is the whole point of the two-step shape, and echoing it here would make the mail decorative. One thing about the contact CAN change: a buyer this shop holds who carries no platform login — an address written straight into the record by an import — is given one here, because the alternative is telling the one person who cannot help themselves that no account exists, with no other way in. Only a buyer who may sign in is given one: a blocked buyer, an application not yet approved and a contact in the trash get none. A login under the user this app mints for the address that no buyer names is deleted and replaced, never taken over. The address is matched without regard to case or the spaces around it, and the mail goes to the address as the contact holds it. Nothing else about the contact moves, and the password only moves in step two.
     *
     * @param {string} email - Who to send the recovery mail to. An address nobody holds is not distinguished here — do not build an account-existence check on the answer.
     * @param {string} url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters — the first two are what the confirm call takes. Same shape the identity service's own mail used, so a storefront that already handles that link needs no change.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthRecoveryResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthRecovery(email: string, url: string, idempotencyKey?: string): Promise<Models.AuthRecoveryResponse>;
    customersAuthRecovery(
        paramsOrFirst: { email: string, url: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AuthRecoveryResponse> {
        let params: { email: string, url: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, url: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                url: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const email = params.email;
        const url = params.url;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }
        if (typeof url === 'undefined') {
            throw new RevenexxException('Missing required parameter: "url"');
        }

        const apiPath = '/v1/customers/auth/recovery';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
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
     * Step two: the `userId` and `secret` the mailed link carried, plus the password the buyer just typed. The secret is spent on first use and expires, so a link cannot be replayed and a second attempt with the same one is a 401 rather than a second password change. The new password is in effect the moment this answers; what happens to sessions opened with the old one is the identity service's policy, not this app's.
     *
     * @param {string} params.password - The new password. It replaces the old one immediately; existing sessions are the identity service's business, not this app's.
     * @param {string} params.secret - The one-time secret from the mailed link. Only that value works — it is spent on first use and expires, and anything else is a 401, so no example here would be anything but a call that fails.
     * @param {string} params.userId - The `userId` the mailed link carried.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthRecoveryConfirmResponse>}
     */
    customersAuthRecoveryConfirm(params: { password: string, secret: string, userId: string, idempotencyKey?: string }): Promise<Models.DefaultAuthRecoveryConfirmResponse>;
    /**
     * Step two: the `userId` and `secret` the mailed link carried, plus the password the buyer just typed. The secret is spent on first use and expires, so a link cannot be replayed and a second attempt with the same one is a 401 rather than a second password change. The new password is in effect the moment this answers; what happens to sessions opened with the old one is the identity service's policy, not this app's.
     *
     * @param {string} password - The new password. It replaces the old one immediately; existing sessions are the identity service's business, not this app's.
     * @param {string} secret - The one-time secret from the mailed link. Only that value works — it is spent on first use and expires, and anything else is a 401, so no example here would be anything but a call that fails.
     * @param {string} userId - The `userId` the mailed link carried.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthRecoveryConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthRecoveryConfirm(password: string, secret: string, userId: string, idempotencyKey?: string): Promise<Models.DefaultAuthRecoveryConfirmResponse>;
    customersAuthRecoveryConfirm(
        paramsOrFirst: { password: string, secret: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.DefaultAuthRecoveryConfirmResponse> {
        let params: { password: string, secret: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { password: string, secret: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                password: paramsOrFirst as string,
                secret: rest[0] as string,
                userId: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const password = params.password;
        const secret = params.secret;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof password === 'undefined') {
            throw new RevenexxException('Missing required parameter: "password"');
        }
        if (typeof secret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "secret"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/recovery';
        const apiPayload: Payload = {};
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * One call writes the whole buyer: the contact this app is the system of record for, and the platform user behind its login. When the body names a company it also FOUNDS one — an organization, mirrored into platform auth as a team, with this contact as its admin. The tenant setting registration_mode decides what a registration IS. 'open' (the default, unchanged behaviour) creates a finished account: registration_status='approved', status='active', login works. 'approval_required' creates an APPLICATION: registration_status='pending', status='invited', the platform user exists with the applicant's own password but is DISABLED, and a newly founded organization is parked as 'blocked' — check `approval_required` in the response and show a 'we will get back to you' screen instead of logging the buyer in. The registration gates below are all evaluated BEFORE anything is written, and a failure after that point rolls the organization and the contact back together.
     *
     * @param {string} params.email - The buyer's address. It becomes the login AND the unique key of the contact, so a second registration with it is a 409 — including while the first one is still waiting for approval.
     * @param {string} params.password - The password the buyer chooses. It is hashed by the identity service at this moment and never travels again: an approval later enables the account, it does not issue a new credential.
     * @param {{ city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }} params.billingAddress - The billing address from the registration form. Becomes an address of type `billing`, marked default, on the company this registration founds — or, for a standalone buyer, on the contact. Checked as every address is (the address type and its country's rules: a postal code where the country has one, in its format) BEFORE anything is written, so a malformed one is a 400 `address_invalid` and creates nothing. A field it does not know is a 400 `unknown_field`.
     * @param {string} params.customerNumber - The customer number the buyer says they already have, kept on the company this registration founds. Where is the market's `registration_customer_number_target`: `claimed` (the default) keeps it as `claimed_customer_number`, a claim for the merchant to check; `customer_number` writes it to the company's `customer_number` — unless another company, live or in the trash, holds that number, in which case it is kept as the claim and the answer is the same 201, so the route never tells whether a number exists. It never joins an existing company (joining stays an invitation). Only with `organization_name`; without one it is a 400 `customer_number_needs_organization`.
     * @param {string} params.firstName - Given name. Optional: an ERP import often has only a mailbox.
     * @param {string} params.jobTitle - What this person does at the company — free text on purpose, because it is a title and not a grant. The permission ladder is `role`; overloading a job title with authority silently un-grants everyone the day the ledger is enforced. Stored on the contact.
     * @param {string} params.lastName - Family name. Optional for the same reason.
     * @param {string} params.locale - The language this person is written to in — BCP 47, and one of the store's configured locales. Null falls back to the store default. One of the store's own locales, or the call is a 400.
     * @param {string} params.organizationId - REFUSED when set: joining an existing company is an invitation, not a registration, so a value here answers 403 `join_requires_invitation` (400 `organization_ambiguous` beside `organization_name`). Send null or leave it out.
     * @param {string} params.organizationName - FOUND a new company, with this contact as its admin. This is what makes the registration a B2B one; leaving it out registers a standalone buyer.
     * @param {string} params.phone - Direct number of this person, as somebody typed it — free text, no format is enforced or normalized. E.164 is what an integration should send. Stored on the contact. A tenant whose duplicate detection watches `phone` answers 409 for a number another contact has.
     * @param {string} params.salutation - How this person is addressed — free text as the storefront's form offered it (Herr, Frau, Dr., Mx.), not a code. Mail templates print it as given. Stored on the contact.
     * @param {string} params.url - Where the welcome mail's button points — the buyer's first stop in this shop. Absent, the mail still goes out and simply carries no button. Ignored when the registration is an APPLICATION: there is no account to send anybody to yet.
     * @param {string} params.vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU. Required when the tenant's `organization_vat_id_required` is on, and checked BEFORE the company is created so a bad one leaves no half-founded organization behind.
     * @param {string} params.verificationUrl - Where the address-confirmation link points, when the tenant's `email_verification` asks for one on registration. `userId`, `secret` and `expire` are appended, and `PUT /customers/auth/verification` takes the first two. Without it the registration still succeeds and `verification_sent` is false — this app cannot invent a storefront URL, and a link pointing nowhere is worse than none.
     * @param {string} params.customerGroup - The customer group the buyer picked: a code of GET /customers/vocabularies/customer-groups, stored on the company this registration founds. A code the list does not hold is a 400, a retired one a 409 `value_inactive`. Only with `organization_name`; without one it is a 400 `field_needs_organization`. A storefront hides the field while the list is empty.
     * @param {string} params.legalForm - The company's legal form: a code of GET /customers/vocabularies/legal-forms, stored on the company this registration founds. Refused like `customer_group`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthRegisterResponse>}
     */
    customersAuthRegister(params: { email: string, password: string, billingAddress?: { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }, customerNumber?: string, firstName?: string, jobTitle?: string, lastName?: string, locale?: string, organizationId?: string, organizationName?: string, phone?: string, salutation?: string, url?: string, vatId?: string, verificationUrl?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string }): Promise<Models.AuthRegisterResponse>;
    /**
     * One call writes the whole buyer: the contact this app is the system of record for, and the platform user behind its login. When the body names a company it also FOUNDS one — an organization, mirrored into platform auth as a team, with this contact as its admin. The tenant setting registration_mode decides what a registration IS. 'open' (the default, unchanged behaviour) creates a finished account: registration_status='approved', status='active', login works. 'approval_required' creates an APPLICATION: registration_status='pending', status='invited', the platform user exists with the applicant's own password but is DISABLED, and a newly founded organization is parked as 'blocked' — check `approval_required` in the response and show a 'we will get back to you' screen instead of logging the buyer in. The registration gates below are all evaluated BEFORE anything is written, and a failure after that point rolls the organization and the contact back together.
     *
     * @param {string} email - The buyer's address. It becomes the login AND the unique key of the contact, so a second registration with it is a 409 — including while the first one is still waiting for approval.
     * @param {string} password - The password the buyer chooses. It is hashed by the identity service at this moment and never travels again: an approval later enables the account, it does not issue a new credential.
     * @param {{ city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }} billingAddress - The billing address from the registration form. Becomes an address of type `billing`, marked default, on the company this registration founds — or, for a standalone buyer, on the contact. Checked as every address is (the address type and its country's rules: a postal code where the country has one, in its format) BEFORE anything is written, so a malformed one is a 400 `address_invalid` and creates nothing. A field it does not know is a 400 `unknown_field`.
     * @param {string} customerNumber - The customer number the buyer says they already have, kept on the company this registration founds. Where is the market's `registration_customer_number_target`: `claimed` (the default) keeps it as `claimed_customer_number`, a claim for the merchant to check; `customer_number` writes it to the company's `customer_number` — unless another company, live or in the trash, holds that number, in which case it is kept as the claim and the answer is the same 201, so the route never tells whether a number exists. It never joins an existing company (joining stays an invitation). Only with `organization_name`; without one it is a 400 `customer_number_needs_organization`.
     * @param {string} firstName - Given name. Optional: an ERP import often has only a mailbox.
     * @param {string} jobTitle - What this person does at the company — free text on purpose, because it is a title and not a grant. The permission ladder is `role`; overloading a job title with authority silently un-grants everyone the day the ledger is enforced. Stored on the contact.
     * @param {string} lastName - Family name. Optional for the same reason.
     * @param {string} locale - The language this person is written to in — BCP 47, and one of the store's configured locales. Null falls back to the store default. One of the store's own locales, or the call is a 400.
     * @param {string} organizationId - REFUSED when set: joining an existing company is an invitation, not a registration, so a value here answers 403 `join_requires_invitation` (400 `organization_ambiguous` beside `organization_name`). Send null or leave it out.
     * @param {string} organizationName - FOUND a new company, with this contact as its admin. This is what makes the registration a B2B one; leaving it out registers a standalone buyer.
     * @param {string} phone - Direct number of this person, as somebody typed it — free text, no format is enforced or normalized. E.164 is what an integration should send. Stored on the contact. A tenant whose duplicate detection watches `phone` answers 409 for a number another contact has.
     * @param {string} salutation - How this person is addressed — free text as the storefront's form offered it (Herr, Frau, Dr., Mx.), not a code. Mail templates print it as given. Stored on the contact.
     * @param {string} url - Where the welcome mail's button points — the buyer's first stop in this shop. Absent, the mail still goes out and simply carries no button. Ignored when the registration is an APPLICATION: there is no account to send anybody to yet.
     * @param {string} vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU. Required when the tenant's `organization_vat_id_required` is on, and checked BEFORE the company is created so a bad one leaves no half-founded organization behind.
     * @param {string} verificationUrl - Where the address-confirmation link points, when the tenant's `email_verification` asks for one on registration. `userId`, `secret` and `expire` are appended, and `PUT /customers/auth/verification` takes the first two. Without it the registration still succeeds and `verification_sent` is false — this app cannot invent a storefront URL, and a link pointing nowhere is worse than none.
     * @param {string} customerGroup - The customer group the buyer picked: a code of GET /customers/vocabularies/customer-groups, stored on the company this registration founds. A code the list does not hold is a 400, a retired one a 409 `value_inactive`. Only with `organization_name`; without one it is a 400 `field_needs_organization`. A storefront hides the field while the list is empty.
     * @param {string} legalForm - The company's legal form: a code of GET /customers/vocabularies/legal-forms, stored on the company this registration founds. Refused like `customer_group`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AuthRegisterResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthRegister(email: string, password: string, billingAddress?: { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }, customerNumber?: string, firstName?: string, jobTitle?: string, lastName?: string, locale?: string, organizationId?: string, organizationName?: string, phone?: string, salutation?: string, url?: string, vatId?: string, verificationUrl?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string): Promise<Models.AuthRegisterResponse>;
    customersAuthRegister(
        paramsOrFirst: { email: string, password: string, billingAddress?: { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }, customerNumber?: string, firstName?: string, jobTitle?: string, lastName?: string, locale?: string, organizationId?: string, organizationName?: string, phone?: string, salutation?: string, url?: string, vatId?: string, verificationUrl?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, ({ city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null })?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.AuthRegisterResponse> {
        let params: { email: string, password: string, billingAddress?: { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }, customerNumber?: string, firstName?: string, jobTitle?: string, lastName?: string, locale?: string, organizationId?: string, organizationName?: string, phone?: string, salutation?: string, url?: string, vatId?: string, verificationUrl?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, password: string, billingAddress?: { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null }, customerNumber?: string, firstName?: string, jobTitle?: string, lastName?: string, locale?: string, organizationId?: string, organizationName?: string, phone?: string, salutation?: string, url?: string, vatId?: string, verificationUrl?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                password: rest[0] as string,
                billingAddress: rest[1] as { city: string; company?: string | null; country_code: string; postal_code?: string | null; recipient?: string | null; street: string; street2?: string | null },
                customerNumber: rest[2] as string,
                firstName: rest[3] as string,
                jobTitle: rest[4] as string,
                lastName: rest[5] as string,
                locale: rest[6] as string,
                organizationId: rest[7] as string,
                organizationName: rest[8] as string,
                phone: rest[9] as string,
                salutation: rest[10] as string,
                url: rest[11] as string,
                vatId: rest[12] as string,
                verificationUrl: rest[13] as string,
                customerGroup: rest[14] as string,
                legalForm: rest[15] as string,
                idempotencyKey: rest[16] as string            
            };
        }
        
        const email = params.email;
        const password = params.password;
        const billingAddress = params.billingAddress;
        const customerNumber = params.customerNumber;
        const firstName = params.firstName;
        const jobTitle = params.jobTitle;
        const lastName = params.lastName;
        const locale = params.locale;
        const organizationId = params.organizationId;
        const organizationName = params.organizationName;
        const phone = params.phone;
        const salutation = params.salutation;
        const url = params.url;
        const vatId = params.vatId;
        const verificationUrl = params.verificationUrl;
        const customerGroup = params.customerGroup;
        const legalForm = params.legalForm;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }
        if (typeof password === 'undefined') {
            throw new RevenexxException('Missing required parameter: "password"');
        }

        const apiPath = '/v1/customers/auth/register';
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = Client.toWireKeys(billingAddress, {"countryCode":{"wire":"country_code","children":null},"postalCode":{"wire":"postal_code","children":null}});
        }
        if (typeof customerGroup !== 'undefined') {
            apiPayload['customer_group'] = customerGroup;
        }
        if (typeof customerNumber !== 'undefined') {
            apiPayload['customer_number'] = customerNumber;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof firstName !== 'undefined') {
            apiPayload['first_name'] = firstName;
        }
        if (typeof jobTitle !== 'undefined') {
            apiPayload['job_title'] = jobTitle;
        }
        if (typeof lastName !== 'undefined') {
            apiPayload['last_name'] = lastName;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof organizationName !== 'undefined') {
            apiPayload['organization_name'] = organizationName;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof salutation !== 'undefined') {
            apiPayload['salutation'] = salutation;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
        }
        if (typeof verificationUrl !== 'undefined') {
            apiPayload['verification_url'] = verificationUrl;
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
     * Confirm that the address belongs to the buyer. Needs no session: the verification is created through the identity service's users surface, because its account counterpart reads the authenticated user and a caller authenticating AS the user cannot see the secret it just created. The buyer still confirms with their own session, through `PUT /customers/auth/verification` — only the creation moved. Send it right after a registration, or from an account page.
     *
     * @param {string} params.url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters; the first two are what the confirm call takes.
     * @param {string} params.userId - The platform user whose address is being confirmed — `user_id` from the registration, or `session.userId` from a login.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthVerificationResponse>}
     */
    customersAuthVerification(params: { url: string, userId: string, idempotencyKey?: string }): Promise<Models.DefaultAuthVerificationResponse>;
    /**
     * Confirm that the address belongs to the buyer. Needs no session: the verification is created through the identity service's users surface, because its account counterpart reads the authenticated user and a caller authenticating AS the user cannot see the secret it just created. The buyer still confirms with their own session, through `PUT /customers/auth/verification` — only the creation moved. Send it right after a registration, or from an account page.
     *
     * @param {string} url - Where the mailed link points. `userId`, `secret` and `expire` are appended as query parameters; the first two are what the confirm call takes.
     * @param {string} userId - The platform user whose address is being confirmed — `user_id` from the registration, or `session.userId` from a login.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthVerificationResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthVerification(url: string, userId: string, idempotencyKey?: string): Promise<Models.DefaultAuthVerificationResponse>;
    customersAuthVerification(
        paramsOrFirst: { url: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.DefaultAuthVerificationResponse> {
        let params: { url: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { url: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                url: paramsOrFirst as string,
                userId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const url = params.url;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof url === 'undefined') {
            throw new RevenexxException('Missing required parameter: "url"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/verification';
        const apiPayload: Payload = {};
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * The `userId` and `secret` the mailed link carried. The address counts as confirmed the moment this answers; the secret is spent, so the link cannot be replayed.
     *
     * @param {string} params.secret - The one-time secret the mailed link carried. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} params.userId - The `userId` the mailed link carried.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthVerificationConfirmResponse>}
     */
    customersAuthVerificationConfirm(params: { secret: string, userId: string, idempotencyKey?: string }): Promise<Models.DefaultAuthVerificationConfirmResponse>;
    /**
     * The `userId` and `secret` the mailed link carried. The address counts as confirmed the moment this answers; the secret is spent, so the link cannot be replayed.
     *
     * @param {string} secret - The one-time secret the mailed link carried. Spent on first use and expiring, so a second attempt with the same one is a 401 rather than a second session.
     * @param {string} userId - The `userId` the mailed link carried.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultAuthVerificationConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAuthVerificationConfirm(secret: string, userId: string, idempotencyKey?: string): Promise<Models.DefaultAuthVerificationConfirmResponse>;
    customersAuthVerificationConfirm(
        paramsOrFirst: { secret: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.DefaultAuthVerificationConfirmResponse> {
        let params: { secret: string, userId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { secret: string, userId: string, idempotencyKey?: string };
        } else {
            params = {
                secret: paramsOrFirst as string,
                userId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const secret = params.secret;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof secret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "secret"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/customers/auth/verification';
        const apiPayload: Payload = {};
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
     * The capability the API gateway calls to turn whoever is acting into the permission set it forwards to every other app as X-Revenexx-Permissions. This app is the platform's role provider (manifest#provides_roles), and this is the hot path of every attributed request — one contact read plus the tenant's role map. Send EXACTLY ONE of two references. `contact_id` is the storefront plane: a BFF holding the tenant API key asserted a contact, and the gateway is resolving the assertion. `user_id` is the authenticated plane (RAD-12): the gateway verified a person's own Zitadel token and is resolving its subject against `contacts.external_user_id`, so the answer stands on a proven identity rather than a claimed one. The answer is the same shape either way — which plane a request came from is the gateway's business, not this app's. A blocked or pending contact always resolves with active=false; what its `permissions` then say is the tenant's blocked_contact_behavior setting — 'keep' (the default, the role's grants), 'catalog_only' or 'deny_all'.
     *
     * @param {string} params.contactId - The contact the caller asserted it is acting for.
     * @param {string} params.sessionId - Optional, beside either reference: the session the caller holds for this person. When it is a session a trusted hand-off opened for a rep, the answer names that rep in `acting`; for any other session, or one of another person, `acting` is null. Sent without it, the answer has no `acting` at all.
     * @param {string} params.userId - The platform login the gateway authenticated, matched against `contacts.external_user_id` — the identity mirror this app maintains when it registers or invites a contact. Not a uuid: it is whatever the identity service issues as a subject.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PrincipalResolution>}
     */
    customersPrincipalResolve(params?: { contactId?: string, sessionId?: string, userId?: string, idempotencyKey?: string }): Promise<Models.PrincipalResolution>;
    /**
     * The capability the API gateway calls to turn whoever is acting into the permission set it forwards to every other app as X-Revenexx-Permissions. This app is the platform's role provider (manifest#provides_roles), and this is the hot path of every attributed request — one contact read plus the tenant's role map. Send EXACTLY ONE of two references. `contact_id` is the storefront plane: a BFF holding the tenant API key asserted a contact, and the gateway is resolving the assertion. `user_id` is the authenticated plane (RAD-12): the gateway verified a person's own Zitadel token and is resolving its subject against `contacts.external_user_id`, so the answer stands on a proven identity rather than a claimed one. The answer is the same shape either way — which plane a request came from is the gateway's business, not this app's. A blocked or pending contact always resolves with active=false; what its `permissions` then say is the tenant's blocked_contact_behavior setting — 'keep' (the default, the role's grants), 'catalog_only' or 'deny_all'.
     *
     * @param {string} contactId - The contact the caller asserted it is acting for.
     * @param {string} sessionId - Optional, beside either reference: the session the caller holds for this person. When it is a session a trusted hand-off opened for a rep, the answer names that rep in `acting`; for any other session, or one of another person, `acting` is null. Sent without it, the answer has no `acting` at all.
     * @param {string} userId - The platform login the gateway authenticated, matched against `contacts.external_user_id` — the identity mirror this app maintains when it registers or invites a contact. Not a uuid: it is whatever the identity service issues as a subject.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PrincipalResolution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPrincipalResolve(contactId?: string, sessionId?: string, userId?: string, idempotencyKey?: string): Promise<Models.PrincipalResolution>;
    customersPrincipalResolve(
        paramsOrFirst?: { contactId?: string, sessionId?: string, userId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.PrincipalResolution> {
        let params: { contactId?: string, sessionId?: string, userId?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { contactId?: string, sessionId?: string, userId?: string, idempotencyKey?: string };
        } else {
            params = {
                contactId: paramsOrFirst as string,
                sessionId: rest[0] as string,
                userId: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const contactId = params.contactId;
        const sessionId = params.sessionId;
        const userId = params.userId;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/customers/principal/resolve';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof sessionId !== 'undefined') {
            apiPayload['session_id'] = sessionId;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['user_id'] = userId;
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
