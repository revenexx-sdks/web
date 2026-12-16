import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { RepSignInDecision } from '../enums/rep-sign-in-decision';
import { RepMfaFactor } from '../enums/rep-mfa-factor';

export class SalesRepsSignIn {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The authenticator app reads the rep's open requests, newest first: when a push arrives, and when it is opened. Called with the rep's person token of the client `authenticator`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignInRequests>}
     */
    salesRepsAuthApprovalsRead(): Promise<Models.RepSignInRequests> {

        const apiPath = '/v1/sales-reps/auth/approvals';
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
     * The authenticator app answers one request. `approve` takes the number the rep tapped and the authenticator's current code: the right number and a valid code approve the sign-in; a wrong number ends the request. `deny` ends it, mails the rep, and records the attempt (the event `approval.denied`).
     *
     * @param {string} params.id - The request.
     * @param {RepSignInDecision} params.decision - What the rep decided.
     * @param {string} params.code - With `approve`: the authenticator's current code.
     * @param {number} params.number - With `approve`: the number the rep tapped.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    salesRepsAuthApprovalsAnswer(params: { id: string, decision: RepSignInDecision, code?: string, number?: number, idempotencyKey?: string }): Promise<{}>;
    /**
     * The authenticator app answers one request. `approve` takes the number the rep tapped and the authenticator's current code: the right number and a valid code approve the sign-in; a wrong number ends the request. `deny` ends it, mails the rep, and records the attempt (the event `approval.denied`).
     *
     * @param {string} id - The request.
     * @param {RepSignInDecision} decision - What the rep decided.
     * @param {string} code - With `approve`: the authenticator's current code.
     * @param {number} number - With `approve`: the number the rep tapped.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthApprovalsAnswer(id: string, decision: RepSignInDecision, code?: string, number?: number, idempotencyKey?: string): Promise<{}>;
    salesRepsAuthApprovalsAnswer(
        paramsOrFirst: { id: string, decision: RepSignInDecision, code?: string, number?: number, idempotencyKey?: string } | string,
        ...rest: [(RepSignInDecision)?, (string)?, (number)?, (string)?]    
    ): Promise<{}> {
        let params: { id: string, decision: RepSignInDecision, code?: string, number?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, decision: RepSignInDecision, code?: string, number?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                decision: rest[0] as RepSignInDecision,
                code: rest[1] as string,
                number: rest[2] as number,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const decision = params.decision;
        const code = params.code;
        const number = params.number;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof decision === 'undefined') {
            throw new RevenexxException('Missing required parameter: "decision"');
        }

        const apiPath = '/v1/sales-reps/auth/approvals/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof decision !== 'undefined') {
            apiPayload['decision'] = decision;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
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
     * A sign-in route for the client `authenticator` only (the gateway refuses it to every other client): the phone that scanned the setup QR code redeems `rx_enrol` and is signed in as the rep, for the approval routes and its push device. Valid ten minutes, once. The session it opens has no maximum age here (the gateway ends it after 90 days without use) and ends when the authenticator is removed.
     *
     * @param {string} params.enrolment - `rx_enrol` from the QR code. Single use.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     */
    salesRepsAuthEnrol(params: { enrolment: string, idempotencyKey?: string }): Promise<Models.RepSignedIn>;
    /**
     * A sign-in route for the client `authenticator` only (the gateway refuses it to every other client): the phone that scanned the setup QR code redeems `rx_enrol` and is signed in as the rep, for the approval routes and its push device. Valid ten minutes, once. The session it opens has no maximum age here (the gateway ends it after 90 days without use) and ends when the authenticator is removed.
     *
     * @param {string} enrolment - `rx_enrol` from the QR code. Single use.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthEnrol(enrolment: string, idempotencyKey?: string): Promise<Models.RepSignedIn>;
    salesRepsAuthEnrol(
        paramsOrFirst: { enrolment: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.RepSignedIn> {
        let params: { enrolment: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { enrolment: string, idempotencyKey?: string };
        } else {
            params = {
                enrolment: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const enrolment = params.enrolment;
        const idempotencyKey = params.idempotencyKey;

        if (typeof enrolment === 'undefined') {
            throw new RevenexxException('Missing required parameter: "enrolment"');
        }

        const apiPath = '/v1/sales-reps/auth/enrol';
        const apiPayload: Payload = {};
        if (typeof enrolment !== 'undefined') {
            apiPayload['enrolment'] = enrolment;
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The invitation's link proves the mailbox; the password chosen here is the login's from now on. Signs nobody in — the rep signs in afterwards. In a tenant that switched password sign-in off, no password is taken and the rep signs in with a link or a code.
     *
     * @param {string} params.secret - `secret` from the invitation link's query. Single use.
     * @param {string} params.userId - `userId` from the invitation link's query.
     * @param {string} params.password - The new password, 8 to 256 characters. For a login the rep shares with a shop buyer of this tenant it is the one password of both. Required while password sign-in is offered, refused while it is not.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepInvitationAccepted>}
     */
    salesRepsAuthInvitationAccept(params: { secret: string, userId: string, password?: string, idempotencyKey?: string }): Promise<Models.RepInvitationAccepted>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The invitation's link proves the mailbox; the password chosen here is the login's from now on. Signs nobody in — the rep signs in afterwards. In a tenant that switched password sign-in off, no password is taken and the rep signs in with a link or a code.
     *
     * @param {string} secret - `secret` from the invitation link's query. Single use.
     * @param {string} userId - `userId` from the invitation link's query.
     * @param {string} password - The new password, 8 to 256 characters. For a login the rep shares with a shop buyer of this tenant it is the one password of both. Required while password sign-in is offered, refused while it is not.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepInvitationAccepted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthInvitationAccept(secret: string, userId: string, password?: string, idempotencyKey?: string): Promise<Models.RepInvitationAccepted>;
    salesRepsAuthInvitationAccept(
        paramsOrFirst: { secret: string, userId: string, password?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.RepInvitationAccepted> {
        let params: { secret: string, userId: string, password?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { secret: string, userId: string, password?: string, idempotencyKey?: string };
        } else {
            params = {
                secret: paramsOrFirst as string,
                userId: rest[0] as string,
                password: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const secret = params.secret;
        const userId = params.userId;
        const password = params.password;
        const idempotencyKey = params.idempotencyKey;

        if (typeof secret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "secret"');
        }
        if (typeof userId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "userId"');
        }

        const apiPath = '/v1/sales-reps/auth/invitation';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The identity service checks the password; a wrong one, an address nobody holds, a blocked login and a login with no active rep — a shop buyer's, a deactivated rep's — all get the same 401. With the tenant's second factor on, the code is mailed here and the answer is `mfa_required: true` with a session `me` refuses until the code is confirmed. Where the tenant allows only the authenticator and the rep has none, the mailed code opens a sign-in for the authenticator's setup only, which the answer says with `authenticator_setup_required: true`; an app is refused with 403 instead and nothing is mailed.
     *
     * @param {string} params.email - The address the rep signs in with. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} params.password - The rep's password.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     */
    salesRepsAuthLogin(params: { email: string, password: string, idempotencyKey?: string }): Promise<Models.RepSignedIn>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The identity service checks the password; a wrong one, an address nobody holds, a blocked login and a login with no active rep — a shop buyer's, a deactivated rep's — all get the same 401. With the tenant's second factor on, the code is mailed here and the answer is `mfa_required: true` with a session `me` refuses until the code is confirmed. Where the tenant allows only the authenticator and the rep has none, the mailed code opens a sign-in for the authenticator's setup only, which the answer says with `authenticator_setup_required: true`; an app is refused with 403 instead and nothing is mailed.
     *
     * @param {string} email - The address the rep signs in with. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} password - The rep's password.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthLogin(email: string, password: string, idempotencyKey?: string): Promise<Models.RepSignedIn>;
    salesRepsAuthLogin(
        paramsOrFirst: { email: string, password: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepSignedIn> {
        let params: { email: string, password: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, password: string, idempotencyKey?: string };
        } else {
            params = {
                email: paramsOrFirst as string,
                password: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const email = params.email;
        const password = params.password;
        const idempotencyKey = params.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }
        if (typeof password === 'undefined') {
            throw new RevenexxException('Missing required parameter: "password"');
        }

        const apiPath = '/v1/sales-reps/auth/login';
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Deletes the session. A session already gone counts as logged out.
     *
     * @param {string} params.sessionId - The session id, as the sign-in answered it.
     * @param {string} params.userId - The platform user of the session, as the sign-in answered it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepLoggedOut>}
     */
    salesRepsAuthLogout(params: { sessionId: string, userId: string, idempotencyKey?: string }): Promise<Models.RepLoggedOut>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Deletes the session. A session already gone counts as logged out.
     *
     * @param {string} sessionId - The session id, as the sign-in answered it.
     * @param {string} userId - The platform user of the session, as the sign-in answered it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepLoggedOut>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthLogout(sessionId: string, userId: string, idempotencyKey?: string): Promise<Models.RepLoggedOut>;
    salesRepsAuthLogout(
        paramsOrFirst: { sessionId: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepLoggedOut> {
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

        const apiPath = '/v1/sales-reps/auth/logout';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a link valid for an hour, usable once, to an address that belongs to an active rep's login; every other address gets the same answer and no mail. It never creates a login. A login holds one live link or code: a new one voids the one before it; it no longer touches an open invitation or new-password link.
     *
     * @param {string} params.email - The address to send the link to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} params.url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     */
    salesRepsAuthMagicLinkRequest(params: { email: string, url?: string, idempotencyKey?: string }): Promise<Models.RepMailAccepted>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a link valid for an hour, usable once, to an address that belongs to an active rep's login; every other address gets the same answer and no mail. It never creates a login. A login holds one live link or code: a new one voids the one before it; it no longer touches an open invitation or new-password link.
     *
     * @param {string} email - The address to send the link to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMagicLinkRequest(email: string, url?: string, idempotencyKey?: string): Promise<Models.RepMailAccepted>;
    salesRepsAuthMagicLinkRequest(
        paramsOrFirst: { email: string, url?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepMailAccepted> {
        let params: { email: string, url?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, url?: string, idempotencyKey?: string };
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

        const apiPath = '/v1/sales-reps/auth/magic-link';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeems the link once. The link proves the mailbox, so it satisfies the second factor too. Where the tenant allows only the authenticator (`mfa_methods: ["totp"]`), the mailbox completes nothing: a rep with an authenticator is answered `mfa_required: true` and owes its code or the phone, and a rep without one gets a sign-in for the authenticator's setup only (`authenticator_setup_required: true`, no `rep`; an app is refused with 403).
     *
     * @param {string} params.secret - `secret` from the sign-in link's query. Single use.
     * @param {string} params.userId - `userId` from the sign-in link's query.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     */
    salesRepsAuthMagicLinkConfirm(params: { secret: string, userId: string, idempotencyKey?: string }): Promise<Models.RepSignedIn>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeems the link once. The link proves the mailbox, so it satisfies the second factor too. Where the tenant allows only the authenticator (`mfa_methods: ["totp"]`), the mailbox completes nothing: a rep with an authenticator is answered `mfa_required: true` and owes its code or the phone, and a rep without one gets a sign-in for the authenticator's setup only (`authenticator_setup_required: true`, no `rep`; an app is refused with 403).
     *
     * @param {string} secret - `secret` from the sign-in link's query. Single use.
     * @param {string} userId - `userId` from the sign-in link's query.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMagicLinkConfirm(secret: string, userId: string, idempotencyKey?: string): Promise<Models.RepSignedIn>;
    salesRepsAuthMagicLinkConfirm(
        paramsOrFirst: { secret: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepSignedIn> {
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

        const apiPath = '/v1/sales-reps/auth/magic-link';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Asked by the portal's server on every request, so deactivating a rep, blocking their login and the tenant's maximum session age take effect on the next one. Answers the rep's own record and nothing about any other rep. It is not a resolver the gateway calls, and nothing outside this app is narrowed by it.
     *
     * @param {string} params.sessionId - The session id, as the sign-in answered it.
     * @param {string} params.userId - The platform user of the session, as the sign-in answered it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMe>}
     */
    salesRepsAuthMe(params: { sessionId: string, userId: string, idempotencyKey?: string }): Promise<Models.RepMe>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Asked by the portal's server on every request, so deactivating a rep, blocking their login and the tenant's maximum session age take effect on the next one. Answers the rep's own record and nothing about any other rep. It is not a resolver the gateway calls, and nothing outside this app is narrowed by it.
     *
     * @param {string} sessionId - The session id, as the sign-in answered it.
     * @param {string} userId - The platform user of the session, as the sign-in answered it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMe>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMe(sessionId: string, userId: string, idempotencyKey?: string): Promise<Models.RepMe>;
    salesRepsAuthMe(
        paramsOrFirst: { sessionId: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepMe> {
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

        const apiPath = '/v1/sales-reps/auth/me';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. For a password sign-in that owes a second factor, by a rep whose authenticator app is signed in (`methods` holds `approve`): creates a request valid 90 seconds with three numbers, pushes it to the rep's phone, and answers the number the surface shows. Poll with PUT. The waiting session's secret is not stored.
     *
     * @param {string} params.sessionSecret - `session.secret` from the password sign-in's answer, the proof of the half-finished sign-in. A public client sends `mfa_token` instead, and the gateway puts the secret in.
     * @param {string} params.ip - The visitor's address, for the phone and the mail. Read only from the rep portal's server (an API key caller); for any other caller the address is the gateway's `X-Revenexx-Client-Ip`.
     * @param {string} params.userAgent - The visitor's user agent, for the phone to show what is signing in. Read only from the rep portal's server (an API key caller); ignored from any other caller.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaApproval>}
     */
    salesRepsAuthMfaApprovalRequest(params: { sessionSecret: string, ip?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.RepMfaApproval>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. For a password sign-in that owes a second factor, by a rep whose authenticator app is signed in (`methods` holds `approve`): creates a request valid 90 seconds with three numbers, pushes it to the rep's phone, and answers the number the surface shows. Poll with PUT. The waiting session's secret is not stored.
     *
     * @param {string} sessionSecret - `session.secret` from the password sign-in's answer, the proof of the half-finished sign-in. A public client sends `mfa_token` instead, and the gateway puts the secret in.
     * @param {string} ip - The visitor's address, for the phone and the mail. Read only from the rep portal's server (an API key caller); for any other caller the address is the gateway's `X-Revenexx-Client-Ip`.
     * @param {string} userAgent - The visitor's user agent, for the phone to show what is signing in. Read only from the rep portal's server (an API key caller); ignored from any other caller.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaApproval>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaApprovalRequest(sessionSecret: string, ip?: string, userAgent?: string, idempotencyKey?: string): Promise<Models.RepMfaApproval>;
    salesRepsAuthMfaApprovalRequest(
        paramsOrFirst: { sessionSecret: string, ip?: string, userAgent?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.RepMfaApproval> {
        let params: { sessionSecret: string, ip?: string, userAgent?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sessionSecret: string, ip?: string, userAgent?: string, idempotencyKey?: string };
        } else {
            params = {
                sessionSecret: paramsOrFirst as string,
                ip: rest[0] as string,
                userAgent: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const sessionSecret = params.sessionSecret;
        const ip = params.ip;
        const userAgent = params.userAgent;
        const idempotencyKey = params.idempotencyKey;

        if (typeof sessionSecret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionSecret"');
        }

        const apiPath = '/v1/sales-reps/auth/mfa/approval';
        const apiPayload: Payload = {};
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof sessionSecret !== 'undefined') {
            apiPayload['session_secret'] = sessionSecret;
        }
        if (typeof userAgent !== 'undefined') {
            apiPayload['user_agent'] = userAgent;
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The surface polls this every few seconds. `approved` completes the sign-in as a confirmed code does: the answer carries the rep and the session, without its secret, and `me` accepts the session from now on. `denied` shows "Sign-in rejected"; `wrong_number` and `expired` end the request, and the rep can ask again or type a code.
     *
     * @param {string} params.requestId - From POST.
     * @param {string} params.sessionSecret - `session.secret` from the password sign-in's answer, the proof of the half-finished sign-in. A public client sends `mfa_token` instead, and the gateway puts the secret in.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaApprovalState>}
     */
    salesRepsAuthMfaApprovalConfirm(params: { requestId: string, sessionSecret: string, idempotencyKey?: string }): Promise<Models.RepMfaApprovalState>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. The surface polls this every few seconds. `approved` completes the sign-in as a confirmed code does: the answer carries the rep and the session, without its secret, and `me` accepts the session from now on. `denied` shows "Sign-in rejected"; `wrong_number` and `expired` end the request, and the rep can ask again or type a code.
     *
     * @param {string} requestId - From POST.
     * @param {string} sessionSecret - `session.secret` from the password sign-in's answer, the proof of the half-finished sign-in. A public client sends `mfa_token` instead, and the gateway puts the secret in.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaApprovalState>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaApprovalConfirm(requestId: string, sessionSecret: string, idempotencyKey?: string): Promise<Models.RepMfaApprovalState>;
    salesRepsAuthMfaApprovalConfirm(
        paramsOrFirst: { requestId: string, sessionSecret: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepMfaApprovalState> {
        let params: { requestId: string, sessionSecret: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { requestId: string, sessionSecret: string, idempotencyKey?: string };
        } else {
            params = {
                requestId: paramsOrFirst as string,
                sessionSecret: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const requestId = params.requestId;
        const sessionSecret = params.sessionSecret;
        const idempotencyKey = params.idempotencyKey;

        if (typeof requestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "requestId"');
        }
        if (typeof sessionSecret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionSecret"');
        }

        const apiPath = '/v1/sales-reps/auth/mfa/approval';
        const apiPayload: Payload = {};
        if (typeof requestId !== 'undefined') {
            apiPayload['request_id'] = requestId;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. A confirmed authenticator goes only with fresh proof (`code`, see 202), and the rep is mailed. Removes the authenticator from the rep's login, ends every phone that signed in with its QR code — their next refresh is refused, and their push device goes with the sign-in — and ends any request still waiting for the phone. Removing none is not an error.
     *
     * @param {string} params.challengeId - The challenge of the mailed code, from the 202 answer.
     * @param {string} params.code - Fresh proof, for a confirmed authenticator: the code it shows now, or, with `challenge_id`, the code just mailed. Without it a code is mailed and the answer is 202.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorRemoved>}
     */
    salesRepsAuthMfaAuthenticatorDelete(params?: { challengeId?: string, code?: string, idempotencyKey?: string }): Promise<Models.RepAuthenticatorRemoved>;
    /**
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. A confirmed authenticator goes only with fresh proof (`code`, see 202), and the rep is mailed. Removes the authenticator from the rep's login, ends every phone that signed in with its QR code — their next refresh is refused, and their push device goes with the sign-in — and ends any request still waiting for the phone. Removing none is not an error.
     *
     * @param {string} challengeId - The challenge of the mailed code, from the 202 answer.
     * @param {string} code - Fresh proof, for a confirmed authenticator: the code it shows now, or, with `challenge_id`, the code just mailed. Without it a code is mailed and the answer is 202.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorRemoved>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaAuthenticatorDelete(challengeId?: string, code?: string, idempotencyKey?: string): Promise<Models.RepAuthenticatorRemoved>;
    salesRepsAuthMfaAuthenticatorDelete(
        paramsOrFirst?: { challengeId?: string, code?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepAuthenticatorRemoved> {
        let params: { challengeId?: string, code?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { challengeId?: string, code?: string, idempotencyKey?: string };
        } else {
            params = {
                challengeId: paramsOrFirst as string,
                code: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const challengeId = params.challengeId;
        const code = params.code;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/sales-reps/auth/mfa/authenticator';
        const apiPayload: Payload = {};
        if (typeof challengeId !== 'undefined') {
            apiPayload['challenge_id'] = challengeId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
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
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. A rep who already has a confirmed authenticator replaces it only with fresh proof (`code`, see 202); the old one is removed, its phone signed out, and the rep mailed. Answers the `otpauth://` link the surface shows as a QR code: the standard parameters under the tenant's name, plus `rx_kind=gateway`, `rx_push` (the gateway's base URL), `rx_enrol` (a one-time enrolment token, ten minutes), `rx_tenant` (the tenant) and `rx_tenant_name`. The rep portal's server may instead send `session_secret` without asserting a rep: that is the way for a sign-in that opens only the setup. Any authenticator app reads the code; the revenexx Authenticator also signs in with `rx_enrol` (POST /sales-reps/auth/enrol) to receive sign-in requests. The authenticator counts only once it is confirmed with a code (PUT). A new setup replaces one never confirmed, and signs out a phone that enrolled with it. ⚠ The link carries the secret: show it, never log it.
     *
     * @param {string} params.challengeId - The challenge of the mailed code, from the 202 answer.
     * @param {string} params.code - Fresh proof, for a confirmed authenticator: the code it shows now, or, with `challenge_id`, the code just mailed. Without it a code is mailed and the answer is 202.
     * @param {string} params.sessionSecret - Instead of asserting the rep: `session.secret` of a sign-in the rep portal's server holds. The rep is the session's, and the session has to stand as `me` asks it, full or for the setup only. This is how a sign-in marked `authenticator_setup_required` (the tenant allows only the authenticator, the rep has none) reaches the setup, the one thing it opens. Ignored when the gateway names a rep.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorSetup>}
     */
    salesRepsAuthMfaAuthenticatorCreate(params?: { challengeId?: string, code?: string, sessionSecret?: string, idempotencyKey?: string }): Promise<Models.RepAuthenticatorSetup>;
    /**
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. A rep who already has a confirmed authenticator replaces it only with fresh proof (`code`, see 202); the old one is removed, its phone signed out, and the rep mailed. Answers the `otpauth://` link the surface shows as a QR code: the standard parameters under the tenant's name, plus `rx_kind=gateway`, `rx_push` (the gateway's base URL), `rx_enrol` (a one-time enrolment token, ten minutes), `rx_tenant` (the tenant) and `rx_tenant_name`. The rep portal's server may instead send `session_secret` without asserting a rep: that is the way for a sign-in that opens only the setup. Any authenticator app reads the code; the revenexx Authenticator also signs in with `rx_enrol` (POST /sales-reps/auth/enrol) to receive sign-in requests. The authenticator counts only once it is confirmed with a code (PUT). A new setup replaces one never confirmed, and signs out a phone that enrolled with it. ⚠ The link carries the secret: show it, never log it.
     *
     * @param {string} challengeId - The challenge of the mailed code, from the 202 answer.
     * @param {string} code - Fresh proof, for a confirmed authenticator: the code it shows now, or, with `challenge_id`, the code just mailed. Without it a code is mailed and the answer is 202.
     * @param {string} sessionSecret - Instead of asserting the rep: `session.secret` of a sign-in the rep portal's server holds. The rep is the session's, and the session has to stand as `me` asks it, full or for the setup only. This is how a sign-in marked `authenticator_setup_required` (the tenant allows only the authenticator, the rep has none) reaches the setup, the one thing it opens. Ignored when the gateway names a rep.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorSetup>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaAuthenticatorCreate(challengeId?: string, code?: string, sessionSecret?: string, idempotencyKey?: string): Promise<Models.RepAuthenticatorSetup>;
    salesRepsAuthMfaAuthenticatorCreate(
        paramsOrFirst?: { challengeId?: string, code?: string, sessionSecret?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.RepAuthenticatorSetup> {
        let params: { challengeId?: string, code?: string, sessionSecret?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { challengeId?: string, code?: string, sessionSecret?: string, idempotencyKey?: string };
        } else {
            params = {
                challengeId: paramsOrFirst as string,
                code: rest[0] as string,
                sessionSecret: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const challengeId = params.challengeId;
        const code = params.code;
        const sessionSecret = params.sessionSecret;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/sales-reps/auth/mfa/authenticator';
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
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. Confirms the authenticator set up by POST with a code it shows; from here it is a second factor the rep may give, and the rep is mailed that it was added. Wrong codes count toward the limit. The rep portal's server may instead send `session_secret` without asserting a rep: that is the way for a sign-in that opens only the setup. Confirming does not make such a sign-in whole: where only the authenticator is allowed it then owes the authenticator's code like any sign-in of a rep who has one (`mfa_required: true` in the answer; POST and PUT /sales-reps/auth/mfa/challenge with `factor: totp`).
     *
     * @param {string} params.code - The code the authenticator shows now. Spaces do not matter.
     * @param {string} params.sessionSecret - Instead of asserting the rep: `session.secret` of a sign-in the rep portal's server holds. The rep is the session's, and the session has to stand as `me` asks it, full or for the setup only. This is how a sign-in marked `authenticator_setup_required` (the tenant allows only the authenticator, the rep has none) reaches the setup, the one thing it opens. Ignored when the gateway names a rep.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorConfirmed>}
     */
    salesRepsAuthMfaAuthenticatorConfirm(params: { code: string, sessionSecret?: string, idempotencyKey?: string }): Promise<Models.RepAuthenticatorConfirmed>;
    /**
     * A signed-in rep sets up their own authenticator: the rep portal's server asserts the rep, or the Sales Companion calls with the rep's person token. The authenticator is the identity service's TOTP factor of the rep's login. Confirms the authenticator set up by POST with a code it shows; from here it is a second factor the rep may give, and the rep is mailed that it was added. Wrong codes count toward the limit. The rep portal's server may instead send `session_secret` without asserting a rep: that is the way for a sign-in that opens only the setup. Confirming does not make such a sign-in whole: where only the authenticator is allowed it then owes the authenticator's code like any sign-in of a rep who has one (`mfa_required: true` in the answer; POST and PUT /sales-reps/auth/mfa/challenge with `factor: totp`).
     *
     * @param {string} code - The code the authenticator shows now. Spaces do not matter.
     * @param {string} sessionSecret - Instead of asserting the rep: `session.secret` of a sign-in the rep portal's server holds. The rep is the session's, and the session has to stand as `me` asks it, full or for the setup only. This is how a sign-in marked `authenticator_setup_required` (the tenant allows only the authenticator, the rep has none) reaches the setup, the one thing it opens. Ignored when the gateway names a rep.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepAuthenticatorConfirmed>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaAuthenticatorConfirm(code: string, sessionSecret?: string, idempotencyKey?: string): Promise<Models.RepAuthenticatorConfirmed>;
    salesRepsAuthMfaAuthenticatorConfirm(
        paramsOrFirst: { code: string, sessionSecret?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepAuthenticatorConfirmed> {
        let params: { code: string, sessionSecret?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, sessionSecret?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                sessionSecret: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const code = params.code;
        const sessionSecret = params.sessionSecret;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/sales-reps/auth/mfa/authenticator';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. With `factor: email` (the default) a code is mailed for the half-finished sign-in — again, or for the first time where the sign-in mailed none because the rep has an authenticator. With `factor: totp` nothing is mailed: the challenge names what the authenticator's code answers. Needs that sign-in's session secret.
     *
     * @param {string} params.sessionSecret - `session.secret` from the password sign-in's answer. It is the proof the challenge asks for: the user is read from this session, never taken from the body.
     * @param {RepMfaFactor} params.factor - `email` (the default): mail a code. `totp`: the code comes from the rep's authenticator.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaChallenge>}
     */
    salesRepsAuthMfaChallengeRequest(params: { sessionSecret: string, factor?: RepMfaFactor, idempotencyKey?: string }): Promise<Models.RepMfaChallenge>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. With `factor: email` (the default) a code is mailed for the half-finished sign-in — again, or for the first time where the sign-in mailed none because the rep has an authenticator. With `factor: totp` nothing is mailed: the challenge names what the authenticator's code answers. Needs that sign-in's session secret.
     *
     * @param {string} sessionSecret - `session.secret` from the password sign-in's answer. It is the proof the challenge asks for: the user is read from this session, never taken from the body.
     * @param {RepMfaFactor} factor - `email` (the default): mail a code. `totp`: the code comes from the rep's authenticator.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaChallenge>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaChallengeRequest(sessionSecret: string, factor?: RepMfaFactor, idempotencyKey?: string): Promise<Models.RepMfaChallenge>;
    salesRepsAuthMfaChallengeRequest(
        paramsOrFirst: { sessionSecret: string, factor?: RepMfaFactor, idempotencyKey?: string } | string,
        ...rest: [(RepMfaFactor)?, (string)?]    
    ): Promise<Models.RepMfaChallenge> {
        let params: { sessionSecret: string, factor?: RepMfaFactor, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sessionSecret: string, factor?: RepMfaFactor, idempotencyKey?: string };
        } else {
            params = {
                sessionSecret: paramsOrFirst as string,
                factor: rest[0] as RepMfaFactor,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const sessionSecret = params.sessionSecret;
        const factor = params.factor;
        const idempotencyKey = params.idempotencyKey;

        if (typeof sessionSecret === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionSecret"');
        }

        const apiPath = '/v1/sales-reps/auth/mfa/challenge';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Completes the sign-in the password started: from here `me` accepts the session. Does not answer the secret again — the portal's server already holds it. Where the tenant allows only the authenticator and the rep has none, the mailed code completes a sign-in for the authenticator's setup only: `authenticator_setup_required: true` and no `rep` (an app is refused with 403 and the sign-in ended).
     *
     * @param {string} params.challengeId - The challenge from the sign-in, or from the request for a new code.
     * @param {string} params.code - The code from the mail, or the authenticator's code for a `totp` challenge. Spaces in it do not matter.
     * @param {string} params.sessionSecret - `session.secret` from the password sign-in's answer. It is the proof the challenge asks for: the user is read from this session, never taken from the body.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaConfirmed>}
     */
    salesRepsAuthMfaChallengeConfirm(params: { challengeId: string, code: string, sessionSecret: string, idempotencyKey?: string }): Promise<Models.RepMfaConfirmed>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Completes the sign-in the password started: from here `me` accepts the session. Does not answer the secret again — the portal's server already holds it. Where the tenant allows only the authenticator and the rep has none, the mailed code completes a sign-in for the authenticator's setup only: `authenticator_setup_required: true` and no `rep` (an app is refused with 403 and the sign-in ended).
     *
     * @param {string} challengeId - The challenge from the sign-in, or from the request for a new code.
     * @param {string} code - The code from the mail, or the authenticator's code for a `totp` challenge. Spaces in it do not matter.
     * @param {string} sessionSecret - `session.secret` from the password sign-in's answer. It is the proof the challenge asks for: the user is read from this session, never taken from the body.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMfaConfirmed>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthMfaChallengeConfirm(challengeId: string, code: string, sessionSecret: string, idempotencyKey?: string): Promise<Models.RepMfaConfirmed>;
    salesRepsAuthMfaChallengeConfirm(
        paramsOrFirst: { challengeId: string, code: string, sessionSecret: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.RepMfaConfirmed> {
        let params: { challengeId: string, code: string, sessionSecret: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { challengeId: string, code: string, sessionSecret: string, idempotencyKey?: string };
        } else {
            params = {
                challengeId: paramsOrFirst as string,
                code: rest[0] as string,
                sessionSecret: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const challengeId = params.challengeId;
        const code = params.code;
        const sessionSecret = params.sessionSecret;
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

        const apiPath = '/v1/sales-reps/auth/mfa/challenge';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a code valid for fifteen minutes — six digits, or six characters from 0-9 and a-f where the tenant's `otp_code_format` setting says `alphanumeric` or while the identity service has not confirmed the limits that make six digits safe — to an address that belongs to an active rep's login — for a mailbox on another device, or an app shell a link will not open in. Every other address gets the same answer and no mail.
     *
     * @param {string} params.email - The address to send the code to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     */
    salesRepsAuthOtpRequest(params: { email: string, idempotencyKey?: string }): Promise<Models.RepMailAccepted>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a code valid for fifteen minutes — six digits, or six characters from 0-9 and a-f where the tenant's `otp_code_format` setting says `alphanumeric` or while the identity service has not confirmed the limits that make six digits safe — to an address that belongs to an active rep's login — for a mailbox on another device, or an app shell a link will not open in. Every other address gets the same answer and no mail.
     *
     * @param {string} email - The address to send the code to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthOtpRequest(email: string, idempotencyKey?: string): Promise<Models.RepMailAccepted>;
    salesRepsAuthOtpRequest(
        paramsOrFirst: { email: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.RepMailAccepted> {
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

        const apiPath = '/v1/sales-reps/auth/otp';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeemed with the address the code went to, because the request never answered an id. Usable once; satisfies the second factor. A code takes five wrong tries; after them it is void, even when right, until a new one is asked for. Ten wrong tries of a login's codes within an hour have every code of the login refused until the hour has passed; a sign-in link still works. A login holds one live link or code: asking for a new one voids the one before it. A void code is refused in the same words as a wrong one. Where the tenant allows only the authenticator (`mfa_methods: ["totp"]`), the mailbox completes nothing: a rep with an authenticator is answered `mfa_required: true` and owes its code or the phone, and a rep without one gets a sign-in for the authenticator's setup only (`authenticator_setup_required: true`, no `rep`; an app is refused with 403).
     *
     * @param {string} params.code - The code from the mail. Spaces and the case of its letters do not matter, and a code mailed before the tenant changed its code format still works until it expires.
     * @param {string} params.email - The address the code was sent to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     */
    salesRepsAuthOtpConfirm(params: { code: string, email: string, idempotencyKey?: string }): Promise<Models.RepSignedIn>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeemed with the address the code went to, because the request never answered an id. Usable once; satisfies the second factor. A code takes five wrong tries; after them it is void, even when right, until a new one is asked for. Ten wrong tries of a login's codes within an hour have every code of the login refused until the hour has passed; a sign-in link still works. A login holds one live link or code: asking for a new one voids the one before it. A void code is refused in the same words as a wrong one. Where the tenant allows only the authenticator (`mfa_methods: ["totp"]`), the mailbox completes nothing: a rep with an authenticator is answered `mfa_required: true` and owes its code or the phone, and a rep without one gets a sign-in for the authenticator's setup only (`authenticator_setup_required: true`, no `rep`; an app is refused with 403).
     *
     * @param {string} code - The code from the mail. Spaces and the case of its letters do not matter, and a code mailed before the tenant changed its code format still works until it expires.
     * @param {string} email - The address the code was sent to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepSignedIn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthOtpConfirm(code: string, email: string, idempotencyKey?: string): Promise<Models.RepSignedIn>;
    salesRepsAuthOtpConfirm(
        paramsOrFirst: { code: string, email: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepSignedIn> {
        let params: { code: string, email: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, email: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                email: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const code = params.code;
        const email = params.email;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }

        const apiPath = '/v1/sales-reps/auth/otp';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a link valid for an hour to an address that belongs to an active rep's login; every other address gets the same answer and no mail.
     *
     * @param {string} params.email - The address to send the link to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} params.url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     */
    salesRepsAuthRecoveryRequest(params: { email: string, url?: string, idempotencyKey?: string }): Promise<Models.RepMailAccepted>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Mails a link valid for an hour to an address that belongs to an active rep's login; every other address gets the same answer and no mail.
     *
     * @param {string} email - The address to send the link to. Compared as the identity service holds it: trimmed and in lower case.
     * @param {string} url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepMailAccepted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthRecoveryRequest(email: string, url?: string, idempotencyKey?: string): Promise<Models.RepMailAccepted>;
    salesRepsAuthRecoveryRequest(
        paramsOrFirst: { email: string, url?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.RepMailAccepted> {
        let params: { email: string, url?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { email: string, url?: string, idempotencyKey?: string };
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

        const apiPath = '/v1/sales-reps/auth/recovery';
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
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeems the link once and sets the password. Signs nobody in: the rep signs in with the new password afterwards.
     *
     * @param {string} params.password - The new password, 8 to 256 characters. For a login the rep shares with a shop buyer of this tenant it is the one password of both.
     * @param {string} params.secret - `secret` from the recovery link's query. Single use.
     * @param {string} params.userId - `userId` from the recovery link's query.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepRecovered>}
     */
    salesRepsAuthRecoveryConfirm(params: { password: string, secret: string, userId: string, idempotencyKey?: string }): Promise<Models.RepRecovered>;
    /**
     * The rep portal's server calls this with the tenant API key; a rep is a platform user of this tenant, and every sign-in asks for an ACTIVE rep linked to the login. Redeems the link once and sets the password. Signs nobody in: the rep signs in with the new password afterwards.
     *
     * @param {string} password - The new password, 8 to 256 characters. For a login the rep shares with a shop buyer of this tenant it is the one password of both.
     * @param {string} secret - `secret` from the recovery link's query. Single use.
     * @param {string} userId - `userId` from the recovery link's query.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepRecovered>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsAuthRecoveryConfirm(password: string, secret: string, userId: string, idempotencyKey?: string): Promise<Models.RepRecovered>;
    salesRepsAuthRecoveryConfirm(
        paramsOrFirst: { password: string, secret: string, userId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.RepRecovered> {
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

        const apiPath = '/v1/sales-reps/auth/recovery';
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
     * The repair for reps an import wrote without a login: the same linking as the invitation, and no mail at all. Idempotent — a rep who has their login is answered 200 with `kept` and nothing is touched. Telling the rep is the invitation's job.
     *
     * @param {string} params.id - The rep to give a login.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepIdentity>}
     */
    salesRepsRepsIdentity(params: { id: string, idempotencyKey?: string }): Promise<Models.RepIdentity>;
    /**
     * The repair for reps an import wrote without a login: the same linking as the invitation, and no mail at all. Idempotent — a rep who has their login is answered 200 with `kept` and nothing is touched. Telling the rep is the invitation's job.
     *
     * @param {string} id - The rep to give a login.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepIdentity>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsRepsIdentity(id: string, idempotencyKey?: string): Promise<Models.RepIdentity>;
    salesRepsRepsIdentity(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.RepIdentity> {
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

        const apiPath = '/v1/sales-reps/reps/{id}/identity'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The one call that tells a rep anything: creating or importing a rep mails nobody. It links the platform user that already holds the rep's address, or creates one, then mails a link valid for seven days to the page that sets the password (PUT /sales-reps/auth/invitation). Repeatable; each call mails a new link. A mail that did not go out is a 502 — the login stays linked, and the call can simply be repeated.
     *
     * @param {string} params.id - The rep to invite.
     * @param {string} params.inviter - Who the mail says invited them. Defaults to `team`.
     * @param {string} params.team - What the mail says they were invited into. Defaults to the host of `url`.
     * @param {string} params.url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepInvited>}
     */
    salesRepsRepsInvite(params: { id: string, inviter?: string, team?: string, url?: string, idempotencyKey?: string }): Promise<Models.RepInvited>;
    /**
     * The one call that tells a rep anything: creating or importing a rep mails nobody. It links the platform user that already holds the rep's address, or creates one, then mails a link valid for seven days to the page that sets the password (PUT /sales-reps/auth/invitation). Repeatable; each call mails a new link. A mail that did not go out is a 502 — the login stays linked, and the call can simply be repeated.
     *
     * @param {string} id - The rep to invite.
     * @param {string} inviter - Who the mail says invited them. Defaults to `team`.
     * @param {string} team - What the mail says they were invited into. Defaults to the host of `url`.
     * @param {string} url - Where the mailed link points: a page of the rep portal, which receives `userId`, `secret` and `expire` on its query. It has to sit on one of the tenant's allowed link origins (this app's settings); left out, the first of them is used.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RepInvited>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    salesRepsRepsInvite(id: string, inviter?: string, team?: string, url?: string, idempotencyKey?: string): Promise<Models.RepInvited>;
    salesRepsRepsInvite(
        paramsOrFirst: { id: string, inviter?: string, team?: string, url?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.RepInvited> {
        let params: { id: string, inviter?: string, team?: string, url?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, inviter?: string, team?: string, url?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                inviter: rest[0] as string,
                team: rest[1] as string,
                url: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const inviter = params.inviter;
        const team = params.team;
        const url = params.url;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/reps/{id}/invite'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof inviter !== 'undefined') {
            apiPayload['inviter'] = inviter;
        }
        if (typeof team !== 'undefined') {
            apiPayload['team'] = team;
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
}
