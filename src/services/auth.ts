import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AuthRegisterDevicePlatform } from '../enums/auth-register-device-platform';

export class Auth {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * What a tenant's mobile app reads at its start, before anybody signs in: colours, start page, switches, texts, and the oldest version phones may still run. Public as a whole; needs no token. Send the ETag of the last answer as If-None-Match and 304 says that it still holds. Any client that is not the tenant's own answers 404. Rate-limited per IP.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ oldest_allowed_version: string | null; revision: number; schema: number }>}
     */
    authGetAppConfig(): Promise<{ oldest_allowed_version: string | null; revision: number; schema: number }> {

        const apiPath = '/v1/auth/app-config';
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
     * Registers a push device for the signed-in person's sign-in with the messaging service. The gateway adds the tenant, the client, the person and the sign-in; the client sends only the device. Ending the sign-in removes its devices. A device token that another sign-in in this tenant still holds stays there: 409 `device_held`, and nothing is moved; a token whose sign-in has ended is taken over. 503 `push_unavailable` when the messaging service cannot take it; try again later. 409 `push_not_provisioned` when push is not set up for the tenant; retrying does not help.
     *
     * @param {AuthRegisterDevicePlatform} params.platform - ios is sent through APNs, android through FCM.
     * @param {string} params.token - The device's push token from APNs or FCM.
     * @param {string} params.deviceId - The app's own id for the device, optional.
     * @param {string} params.locale - The device's language for push texts, optional.
     * @throws {RevenexxException}
     * @returns {Promise<{ platform: string; registered: boolean }>}
     */
    authRegisterDevice(params: { platform: AuthRegisterDevicePlatform, token: string, deviceId?: string, locale?: string }): Promise<{ platform: string; registered: boolean }> {
        Client.onlyParams(arguments, ['platform', 'token', 'deviceId', 'locale']);
        const platform = params?.platform;
        const token = params?.token;
        const deviceId = params?.deviceId;
        const locale = params?.locale;

        if (typeof platform === 'undefined') {
            throw new RevenexxException('Missing required parameter: "platform"');
        }
        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/auth/devices';
        const apiPayload: Payload = {};
        if (typeof deviceId !== 'undefined') {
            apiPayload['device_id'] = deviceId;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
        }
        if (typeof token !== 'undefined') {
            apiPayload['token'] = token;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Forgets a push device of this sign-in, by its token. The same token on another sign-in is left alone. Idempotent.
     *
     * @param {string} params.token - The device's push token.
     * @throws {RevenexxException}
     * @returns {Promise<{ removed: boolean }>}
     */
    authRemoveDevice(params: { token: string }): Promise<{ removed: boolean }> {
        Client.onlyParams(arguments, ['token']);
        const token = params?.token;

        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/auth/devices/remove';
        const apiPayload: Payload = {};
        if (typeof token !== 'undefined') {
            apiPayload['token'] = token;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Ends the role provider's session and revokes the sign-in's refresh tokens. Send the refresh token in the body, or the access token as a bearer. Signing out what has already ended answers the same.
     *
     * @param {string} params.refreshToken - The refresh token last answered.
     * @throws {RevenexxException}
     * @returns {Promise<{ logged_out: boolean }>}
     */
    authLogout(params: { refreshToken: string }): Promise<{ logged_out: boolean }> {
        Client.onlyParams(arguments, ['refreshToken']);
        const refreshToken = params?.refreshToken;

        if (typeof refreshToken === 'undefined') {
            throw new RevenexxException('Missing required parameter: "refreshToken"');
        }

        const apiPath = '/v1/auth/logout';
        const apiPayload: Payload = {};
        if (typeof refreshToken !== 'undefined') {
            apiPayload['refresh_token'] = refreshToken;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The assistant software the sales user connected in this tenant and that still stands, newest first, and nobody else's. Called as the sales user: the Sales Companion sends the person's access token (`Authorization: Bearer`); a server such as the Sales Portal's sends the tenant's API key (`X-Revenexx-Api-Key`, `X-Revenexx-Tenant`) and names the person in `X-Revenexx-Principal` as `rep:<code>`, with a key that names `sales_user` among the subjects it asserts (a key asserting every subject does not count: 403 `subject_not_assertable`) and whose scopes reach the sales users' session check, e.g. `sales-reps.*` (otherwise 403 `key_scope_insufficient`). On a Site the Sales Portal's server sends the Site router's token for the tenant instead (`Authorization: Bearer`, a token the platform minted for a service user of the tenant, pinned to the tenant in `X-Revenexx-Tenant`, otherwise 403 `token_tenant_mismatch`) with the same `X-Revenexx-Principal`, and proves the sales user's own sign-in in `X-Revenexx-Sales-User-Id` and `X-Revenexx-Sales-Session-Id`: the user and session id of their sign-in, as sent to the session check. A sign-in that is missing, has ended or is another sales user's answers 401 `sales_session_invalid`. Any other credential answers 401; a sales user the tenant does not know, or knows as inactive, answers 403 (`rep_unknown`, `rep_inactive`). Exists only while the gateway signs sales users in to assistants; otherwise 404.
     *
     * @param {string} params.xRevenexxSalesUserId - With the Site router's token only: the user id of the sales user's sign-in at the Sales Portal, as sent to the session check.
     * @param {string} params.xRevenexxSalesSessionId - With the Site router's token only: the session id of that sign-in.
     * @throws {RevenexxException}
     * @returns {Promise<{ connections: ({ access: 'read' | 'write'; client_id: string; created_at: string; expires_at: string; id: string; last_used_at: string; scope: string; software: string; verified: boolean })[] }>}
     */
    authListSalesUserConnections(params?: { xRevenexxSalesUserId?: string, xRevenexxSalesSessionId?: string }): Promise<{ connections: ({ access: 'read' | 'write'; client_id: string; created_at: string; expires_at: string; id: string; last_used_at: string; scope: string; software: string; verified: boolean })[] }> {
        Client.onlyParams(arguments, ['xRevenexxSalesUserId', 'xRevenexxSalesSessionId']);
        const xRevenexxSalesUserId = params?.xRevenexxSalesUserId;
        const xRevenexxSalesSessionId = params?.xRevenexxSalesSessionId;


        const apiPath = '/v1/auth/oauth/sales/connections';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof xRevenexxSalesUserId !== 'undefined') {
            apiHeaders["X-Revenexx-Sales-User-Id"] = Client.simpleValue(xRevenexxSalesUserId, false, false);
        }
        if (typeof xRevenexxSalesSessionId !== 'undefined') {
            apiHeaders["X-Revenexx-Sales-Session-Id"] = Client.simpleValue(xRevenexxSalesSessionId, false, false);
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Ends the connection at once: the software's tokens stop working, and the sign-in it held at the Sales Portal is ended. Another person's connection, or one in another tenant, answers 404. Called as the sales user: the Sales Companion sends the person's access token (`Authorization: Bearer`); a server such as the Sales Portal's sends the tenant's API key (`X-Revenexx-Api-Key`, `X-Revenexx-Tenant`) and names the person in `X-Revenexx-Principal` as `rep:<code>`, with a key that names `sales_user` among the subjects it asserts (a key asserting every subject does not count: 403 `subject_not_assertable`) and whose scopes reach the sales users' session check, e.g. `sales-reps.*` (otherwise 403 `key_scope_insufficient`). On a Site the Sales Portal's server sends the Site router's token for the tenant instead (`Authorization: Bearer`, a token the platform minted for a service user of the tenant, pinned to the tenant in `X-Revenexx-Tenant`, otherwise 403 `token_tenant_mismatch`) with the same `X-Revenexx-Principal`, and proves the sales user's own sign-in in `X-Revenexx-Sales-User-Id` and `X-Revenexx-Sales-Session-Id`: the user and session id of their sign-in, as sent to the session check. A sign-in that is missing, has ended or is another sales user's answers 401 `sales_session_invalid`. Any other credential answers 401; a sales user the tenant does not know, or knows as inactive, answers 403 (`rep_unknown`, `rep_inactive`). Exists only while the gateway signs sales users in to assistants; otherwise 404.
     *
     * @param {string} params.id - The connection's id, as the list answers it.
     * @param {string} params.xRevenexxSalesUserId - With the Site router's token only: the user id of the sales user's sign-in at the Sales Portal, as sent to the session check.
     * @param {string} params.xRevenexxSalesSessionId - With the Site router's token only: the session id of that sign-in.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    authEndSalesUserConnection(params: { id: string, xRevenexxSalesUserId?: string, xRevenexxSalesSessionId?: string }): Promise<{}> {
        Client.onlyParams(arguments, ['id', 'xRevenexxSalesUserId', 'xRevenexxSalesSessionId']);
        const id = params?.id;
        const xRevenexxSalesUserId = params?.xRevenexxSalesUserId;
        const xRevenexxSalesSessionId = params?.xRevenexxSalesSessionId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/auth/oauth/sales/connections/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }
        if (typeof xRevenexxSalesUserId !== 'undefined') {
            apiHeaders["X-Revenexx-Sales-User-Id"] = Client.simpleValue(xRevenexxSalesUserId, false, false);
        }
        if (typeof xRevenexxSalesSessionId !== 'undefined') {
            apiHeaders["X-Revenexx-Sales-Session-Id"] = Client.simpleValue(xRevenexxSalesSessionId, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The person behind the access token, as the role provider answers them now, with the tenant, client, subject type, principal and when the sign-in ends (`expires_at`; null for a client without an absolute lifetime, whose sign-in ends only unused, signed out or revoked).
     *
     * @throws {RevenexxException}
     * @returns {Promise<object>}
     */
    authGetSession(): Promise<object> {

        const apiPath = '/v1/auth/session';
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
     * Name, brand and sign-in methods of a tenant the client is active for, for the client's first screen. Needs no tenant header and no token. Any tenant the client is not active for — an unknown one included — answers 404. Says nothing about any person or address. Rate-limited per IP.
     *
     * @param {string} params.slug - The tenant's slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ accent_color: string | null; brand_version: string | null; code_format: 'numeric' | 'alphanumeric'; color: string | null; initial: string; logo_on_color_png_url: string | null; logo_on_color_url: string | null; logo_png_url: string | null; logo_url: string | null; methods: { magic_link?: boolean; otp?: boolean; password?: boolean }; name: string; portal_url: string | null; registration: { approval: boolean; company: boolean; person: boolean; vat_id_required: boolean } | null; slug: string; symbol_png_url: string | null; symbol_url: string | null }>}
     */
    authGetTenant(params: { slug: string }): Promise<{ accent_color: string | null; brand_version: string | null; code_format: 'numeric' | 'alphanumeric'; color: string | null; initial: string; logo_on_color_png_url: string | null; logo_on_color_url: string | null; logo_png_url: string | null; logo_url: string | null; methods: { magic_link?: boolean; otp?: boolean; password?: boolean }; name: string; portal_url: string | null; registration: { approval: boolean; company: boolean; person: boolean; vat_id_required: boolean } | null; slug: string; symbol_png_url: string | null; symbol_url: string | null }> {
        Client.onlyParams(arguments, ['slug']);
        const slug = params?.slug;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/auth/tenants/{slug}'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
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
     * Rotates the refresh token and answers a new pair, after the role provider confirms the session still stands. A refresh token presented a second time revokes the whole sign-in (`refresh_token_reused`); an ended session (the role provider answers 401) answers 401 `session_invalid`; any other refusal of the session check answers 503 `session_check_failed` and keeps the sign-in, so try again later; a client the tenant blocked answers 403 `client_not_active`. Every refresh renews the sign-in for the client's idle lifetime; it ends at the client's absolute lifetime (90 days unless its register entry sets another, or none), or earlier when the role provider's session ends. Rate-limited per IP, apart from sign-in.
     *
     * @param {string} params.refreshToken - The refresh token last answered.
     * @throws {RevenexxException}
     * @returns {Promise<{ access_token: string; expires_in: number; refresh_expires_in: number; refresh_token: string; token_type: string }>}
     */
    authRefreshToken(params: { refreshToken: string }): Promise<{ access_token: string; expires_in: number; refresh_expires_in: number; refresh_token: string; token_type: string }> {
        Client.onlyParams(arguments, ['refreshToken']);
        const refreshToken = params?.refreshToken;

        if (typeof refreshToken === 'undefined') {
            throw new RevenexxException('Missing required parameter: "refreshToken"');
        }

        const apiPath = '/v1/auth/token';
        const apiPayload: Payload = {};
        if (typeof refreshToken !== 'undefined') {
            apiPayload['refresh_token'] = refreshToken;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
