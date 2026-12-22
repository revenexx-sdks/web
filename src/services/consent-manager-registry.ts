import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ConsentManagerCookiesListKind } from '../enums/consent-manager-cookies-list-kind';
import { CookieCreateRequestKind } from '../enums/cookie-create-request-kind';
import { CookieUpdateRequestKind } from '../enums/cookie-update-request-kind';
import { ConsentManagerPurposesListLegalBasis } from '../enums/consent-manager-purposes-list-legal-basis';
import { PurposeCreateRequestLegalBasis } from '../enums/purpose-create-request-legal-basis';
import { PurposeCreateRequestGoogleSignals } from '../enums/purpose-create-request-google-signals';
import { PurposeUpdateRequestGoogleSignals } from '../enums/purpose-update-request-google-signals';
import { PurposeUpdateRequestLegalBasis } from '../enums/purpose-update-request-legal-basis';
import { ConsentManagerVendorsListLegalBasisOverride } from '../enums/consent-manager-vendors-list-legal-basis-override';
import { VendorCreateRequestLegalBasisOverride } from '../enums/vendor-create-request-legal-basis-override';
import { VendorUpdateRequestLegalBasisOverride } from '../enums/vendor-update-request-legal-basis-override';
import { ConsentManagerVocabulariesGetName } from '../enums/consent-manager-vocabularies-get-name';

export class ConsentManagerRegistry {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The vendor catalogue this version of the app ships — the vendors met in B2B shops, each with company, purposes, hosts and cookies in German and English — and, per entry, whether this tenant adopted it and whether the copy is older. `?category=` narrows it to one group (analytics, advertising, chat, external_media, …).
     *
     * @param {string} params.category - Only entries of this category: platform, tag_manager, analytics, advertising, marketing_automation, visitor_identification, chat, ab_testing, personalisation, search, external_media, fonts, reviews, payment or security.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Catalog>}
     */
    consentManagerCatalogList(params?: { category?: string }): Promise<Models.Catalog> {
        Client.onlyParams(arguments, ['category']);
        const category = params?.category;


        const apiPath = '/v1/consent-manager/catalog';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "category", category);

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
     * Creates a vendor from a catalogue entry — its fields, its cookies and its purpose links — and records the catalogue key and version it came from. The copy is the tenant's: nothing re-reads the catalogue. Adopting an entry already adopted is refused unless `refresh: true` is sent, which takes the catalogue's current fields and replaces the cookies. A `legal_basis_hint` that differs from the purposes' basis becomes the vendor's `legal_basis_override`.
     *
     * @param {string} params.key - The catalogue key.
     * @param {string[]} params.purposes - Purpose codes to file the vendor under instead of the catalogue's.
     * @param {boolean} params.refresh - Take the current catalogue entry for a vendor already adopted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vendor>}
     */
    consentManagerCatalogAdopt(params: { key: string, purposes?: string[], refresh?: boolean, idempotencyKey?: string }): Promise<Models.Vendor> {
        Client.onlyParams(arguments, ['key', 'purposes', 'refresh', 'idempotencyKey']);
        const key = params?.key;
        const purposes = params?.purposes;
        const refresh = params?.refresh;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/consent-manager/catalog/adopt';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof purposes !== 'undefined') {
            apiPayload['purposes'] = purposes;
        }
        if (typeof refresh !== 'undefined') {
            apiPayload['refresh'] = refresh;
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
     * Cookies and storage entries, usually filtered with `?vendor_id=`.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} params.vendorId - Filter to rows whose `vendor_id` is exactly this value. The vendor this row belongs to.
     * @param {string} params.name - Filter to rows whose `name` is exactly this value. The cookie or storage key as the browser shows it.
     * @param {ConsentManagerCookiesListKind} params.kind - Filter to rows whose `kind` is exactly this value. Where on the device it is stored: cookie, local_storage, session_storage, indexeddb or pixel.
     * @param {string} params.host - Filter to rows whose `host` is exactly this value. Who sets it: 'first-party' for the shop's own domain, otherwise the third-party host.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where this row sorts in the order a screen and the banner show them, ascending. Presentation only.
     * @param {string} params.createdAt - Filter to rows whose `created_at` is exactly this value. When the row was created. Server-set.
     * @param {string} params.updatedAt - Filter to rows whose `updated_at` is exactly this value. When the row was last written. Server-set — every route that changes the row stamps it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped.
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort by one column: 'column', 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; host?: string; id?: string; kind?: string; name?: string; position?: string; updated_at?: string; vendor_id?: string }; items?: Models.Cookie[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    consentManagerCookiesList(params?: { id?: string, vendorId?: string, name?: string, kind?: ConsentManagerCookiesListKind, host?: string, position?: number, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { created_at?: string; host?: string; id?: string; kind?: string; name?: string; position?: string; updated_at?: string; vendor_id?: string }; items?: Models.Cookie[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'vendorId', 'name', 'kind', 'host', 'position', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const vendorId = params?.vendorId;
        const name = params?.name;
        const kind = params?.kind;
        const host = params?.host;
        const position = params?.position;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/consent-manager/cookies';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "vendor_id", vendorId);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "host", host);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Declare one cookie or storage entry of a vendor this tenant keeps.
     *
     * @param {string} params.name - The cookie or storage key as the browser shows it.
     * @param {string} params.vendorId - The vendor that sets this cookie. It has to be a vendor this tenant keeps.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - What the cookie is for, as the banner shows it.
     * @param {Record<string, string> | string} params.duration - How long it lives, as the banner shows it. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {string} params.host - Who sets it: 'first-party' for the shop's own domain, otherwise the third-party host.
     * @param {string} params.id - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {CookieCreateRequestKind} params.kind - Where on the device it is stored: cookie, local_storage, session_storage, indexeddb or pixel. Null restores the default.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cookie>}
     */
    consentManagerCookiesCreate(params: { name: string, vendorId: string, createdAt?: string, description?: Record<string, string> | string, duration?: Record<string, string> | string, host?: string, id?: string, kind?: CookieCreateRequestKind, position?: number, updatedAt?: string, idempotencyKey?: string }): Promise<Models.Cookie> {
        Client.onlyParams(arguments, ['name', 'vendorId', 'createdAt', 'description', 'duration', 'host', 'id', 'kind', 'position', 'updatedAt', 'idempotencyKey']);
        const name = params?.name;
        const vendorId = params?.vendorId;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const duration = params?.duration;
        const host = params?.host;
        const id = params?.id;
        const kind = params?.kind;
        const position = params?.position;
        const updatedAt = params?.updatedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof vendorId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "vendorId"');
        }

        const apiPath = '/v1/consent-manager/cookies';
        const apiPayload: Payload = {};
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof duration !== 'undefined') {
            apiPayload['duration'] = duration;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof id !== 'undefined') {
            apiPayload['id'] = id;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
        }
        if (typeof vendorId !== 'undefined') {
            apiPayload['vendor_id'] = vendorId;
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
     * Removes one cookie.
     *
     * @param {string} params.id - The cookie.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    consentManagerCookiesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/cookies/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One cookie by id.
     *
     * @param {string} params.id - The cookie.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cookie>}
     */
    consentManagerCookiesGet(params: { id: string }): Promise<Models.Cookie> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/cookies/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Partial update of one cookie. A whole form echoed back is accepted; a null for a field with a default restores the default.
     *
     * @param {string} params.id - The cookie.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - What the cookie is for, as the banner shows it.
     * @param {Record<string, string> | string} params.duration - How long it lives, as the banner shows it. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {string} params.host - Who sets it: 'first-party' for the shop's own domain, otherwise the third-party host.
     * @param {string} params.idBody - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {CookieUpdateRequestKind} params.kind - Where on the device it is stored: cookie, local_storage, session_storage, indexeddb or pixel. Null restores the default.
     * @param {string} params.name - The cookie or storage key as the browser shows it.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.vendorId - The vendor that sets this cookie. It has to be a vendor this tenant keeps.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cookie>}
     */
    consentManagerCookiesUpdate(params: { id: string, createdAt?: string, description?: Record<string, string> | string, duration?: Record<string, string> | string, host?: string, idBody?: string, kind?: CookieUpdateRequestKind, name?: string, position?: number, updatedAt?: string, vendorId?: string, idempotencyKey?: string }): Promise<Models.Cookie> {
        Client.onlyParams(arguments, ['id', 'createdAt', 'description', 'duration', 'host', 'idBody', 'kind', 'name', 'position', 'updatedAt', 'vendorId', 'idempotencyKey']);
        const id = params?.id;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const duration = params?.duration;
        const host = params?.host;
        const idBody = params?.idBody;
        const kind = params?.kind;
        const name = params?.name;
        const position = params?.position;
        const updatedAt = params?.updatedAt;
        const vendorId = params?.vendorId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/cookies/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof duration !== 'undefined') {
            apiPayload['duration'] = duration;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
        }
        if (typeof vendorId !== 'undefined') {
            apiPayload['vendor_id'] = vendorId;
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
     * Creates the five standard purposes (necessary, statistics, marketing, comfort, external_media), the shop's banner draft with a German and an English text, and exactly one vendor — `revenexx`, the shop's own necessary cookies — whatever of that is missing, and nothing else. The catalogue is a library: every other vendor, necessary ones included, appears only once the tenant adopts it. Idempotent by code: a purpose or draft the merchant changed is left exactly as it is. The install announcement runs the same seeding, but it is not reliably delivered, so a live check calls this first.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultsResponse>}
     */
    consentManagerDefaultsRun(params: { data: object, idempotencyKey?: string }): Promise<Models.DefaultsResponse> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/consent-manager/defaults';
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

    /**
     * Every purpose of this tenant (and market), with the legal basis that decides whether its tools load before a decision.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} params.code - Filter to rows whose `code` is exactly this value. The purpose's fixed identity — `necessary`, `statistics`, `marketing`, `comfort`, `external_media` or one the tenant adds. Vendors, the catalogue, the Tag Manager, the visitor's cookie and every record name it, so it never changes once created.
     * @param {ConsentManagerPurposesListLegalBasis} params.legalBasis - Filter to rows whose `legal_basis` is exactly this value. Why this purpose may process data at all, and therefore whether its tools load before a decision: `consent` waits for the visitor, `legitimate_interest` runs until the visitor objects, `necessary` always runs. A vendor may override it with its own `legal_basis_override`.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where this row sorts in the order a screen and the banner show them, ascending. Presentation only.
     * @param {boolean} params.isActive - Filter to rows whose `is_active` is exactly this value. Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched.
     * @param {boolean} params.isSystem - Filter to rows whose `is_system` is exactly this value. True for the five purposes this app seeds. It records who put the row there and licenses nothing: a seeded purpose may be reworded like any other.
     * @param {string} params.createdAt - Filter to rows whose `created_at` is exactly this value. When the row was created. Server-set.
     * @param {string} params.updatedAt - Filter to rows whose `updated_at` is exactly this value. When the row was last written. Server-set — every route that changes the row stamps it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped.
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort by one column: 'column', 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { code?: string; created_at?: string; id?: string; is_active?: string; is_system?: string; legal_basis?: string; position?: string; updated_at?: string }; items?: Models.Purpose[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    consentManagerPurposesList(params?: { id?: string, code?: string, legalBasis?: ConsentManagerPurposesListLegalBasis, position?: number, isActive?: boolean, isSystem?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { code?: string; created_at?: string; id?: string; is_active?: string; is_system?: string; legal_basis?: string; position?: string; updated_at?: string }; items?: Models.Purpose[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'code', 'legalBasis', 'position', 'isActive', 'isSystem', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const code = params?.code;
        const legalBasis = params?.legalBasis;
        const position = params?.position;
        const isActive = params?.isActive;
        const isSystem = params?.isSystem;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/consent-manager/purposes';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "legal_basis", legalBasis);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "is_active", isActive);
        Client.appendQuery(uri, "is_system", isSystem);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Add a purpose beyond the five seeded ones. `code`, `name` and `legal_basis` are owed; the code is fixed once created.
     *
     * @param {string} params.code - The purpose's fixed identity — `necessary`, `statistics`, `marketing`, `comfort`, `external_media` or one the tenant adds. Vendors, the catalogue, the Tag Manager, the visitor's cookie and every record name it, so it never changes once created.
     * @param {PurposeCreateRequestLegalBasis | null} params.legalBasis - Why this purpose may process data at all, and therefore whether its tools load before a decision: `consent` waits for the visitor, `legitimate_interest` runs until the visitor objects, `necessary` always runs. A vendor may override it with its own `legal_basis_override`. Null is refused with 422 `legal_basis_required`.
     * @param {Record<string, string> | string | null} params.name - What a visitor reads for this purpose. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - The sentence under the purpose in the banner's second layer. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {PurposeCreateRequestGoogleSignals[]} params.googleSignals - The Google Consent Mode v2 signals this purpose releases when granted — e.g. statistics releases `analytics_storage`. A list drawn from the google-signals vocabulary.
     * @param {string} params.id - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {boolean} params.isActive - Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched. Null restores the default.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Purpose>}
     */
    consentManagerPurposesCreate(params: { code: string, legalBasis: PurposeCreateRequestLegalBasis | null, name: Record<string, string> | string | null, createdAt?: string, description?: Record<string, string> | string, googleSignals?: PurposeCreateRequestGoogleSignals[], id?: string, isActive?: boolean, position?: number, updatedAt?: string, idempotencyKey?: string }): Promise<Models.Purpose> {
        Client.onlyParams(arguments, ['code', 'legalBasis', 'name', 'createdAt', 'description', 'googleSignals', 'id', 'isActive', 'position', 'updatedAt', 'idempotencyKey']);
        const code = params?.code;
        const legalBasis = params?.legalBasis;
        const name = params?.name;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const googleSignals = params?.googleSignals;
        const id = params?.id;
        const isActive = params?.isActive;
        const position = params?.position;
        const updatedAt = params?.updatedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof legalBasis === 'undefined') {
            throw new RevenexxException('Missing required parameter: "legalBasis"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/consent-manager/purposes';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof googleSignals !== 'undefined') {
            apiPayload['google_signals'] = googleSignals;
        }
        if (typeof id !== 'undefined') {
            apiPayload['id'] = id;
        }
        if (typeof isActive !== 'undefined') {
            apiPayload['is_active'] = isActive;
        }
        if (typeof legalBasis !== 'undefined') {
            apiPayload['legal_basis'] = legalBasis;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
     * Removes a purpose. Refused while any vendor serves it — switch it inactive instead, which leaves it out of the next version.
     *
     * @param {string} params.id - The purpose.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    consentManagerPurposesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/purposes/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One purpose by id.
     *
     * @param {string} params.id - The purpose.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Purpose>}
     */
    consentManagerPurposesGet(params: { id: string }): Promise<Models.Purpose> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/purposes/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Partial update. The code may be sent only unchanged — vendors, records and the catalogue name it. Changing the legal basis affects versions published afterwards; every record keeps the basis it was made under.
     *
     * @param {string} params.id - The purpose.
     * @param {string} params.code - The purpose's fixed identity — `necessary`, `statistics`, `marketing`, `comfort`, `external_media` or one the tenant adds. Vendors, the catalogue, the Tag Manager, the visitor's cookie and every record name it, so it never changes once created.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - The sentence under the purpose in the banner's second layer. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {PurposeUpdateRequestGoogleSignals[]} params.googleSignals - The Google Consent Mode v2 signals this purpose releases when granted — e.g. statistics releases `analytics_storage`. A list drawn from the google-signals vocabulary.
     * @param {string} params.idBody - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {boolean} params.isActive - Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched. Null restores the default.
     * @param {PurposeUpdateRequestLegalBasis} params.legalBasis - Why this purpose may process data at all, and therefore whether its tools load before a decision: `consent` waits for the visitor, `legitimate_interest` runs until the visitor objects, `necessary` always runs. A vendor may override it with its own `legal_basis_override`. Null is refused with 422 `legal_basis_required`.
     * @param {Record<string, string> | string} params.name - What a visitor reads for this purpose. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Purpose>}
     */
    consentManagerPurposesUpdate(params: { id: string, code?: string, createdAt?: string, description?: Record<string, string> | string, googleSignals?: PurposeUpdateRequestGoogleSignals[], idBody?: string, isActive?: boolean, legalBasis?: PurposeUpdateRequestLegalBasis, name?: Record<string, string> | string, position?: number, updatedAt?: string, idempotencyKey?: string }): Promise<Models.Purpose> {
        Client.onlyParams(arguments, ['id', 'code', 'createdAt', 'description', 'googleSignals', 'idBody', 'isActive', 'legalBasis', 'name', 'position', 'updatedAt', 'idempotencyKey']);
        const id = params?.id;
        const code = params?.code;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const googleSignals = params?.googleSignals;
        const idBody = params?.idBody;
        const isActive = params?.isActive;
        const legalBasis = params?.legalBasis;
        const name = params?.name;
        const position = params?.position;
        const updatedAt = params?.updatedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/purposes/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof googleSignals !== 'undefined') {
            apiPayload['google_signals'] = googleSignals;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof isActive !== 'undefined') {
            apiPayload['is_active'] = isActive;
        }
        if (typeof legalBasis !== 'undefined') {
            apiPayload['legal_basis'] = legalBasis;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
     * Every vendor of this tenant (and market). An adopted vendor whose catalogue entry is newer carries `catalog_update`; its fields are untouched until the merchant refreshes it.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} params.code - Filter to rows whose `code` is exactly this value. The vendor's fixed identity, as the Tag Manager, the visitor's cookie and every record name it. Lowercase letters, digits and '-'. For an adopted vendor it is the catalogue key.
     * @param {string} params.name - Filter to rows whose `name` is exactly this value. The tool as a visitor knows it.
     * @param {string} params.category - Filter to rows whose `category` is exactly this value. What kind of tool this is — analytics, advertising, chat, video — as the catalogue groups it. Presentation only.
     * @param {string} params.company - Filter to rows whose `company` is exactly this value. The legal entity behind the tool, as the banner names it.
     * @param {string} params.address - Filter to rows whose `address` is exactly this value. The company's postal address, as the banner names it.
     * @param {string} params.country - Filter to rows whose `country` is exactly this value. The company's country, ISO 3166-1 alpha-2.
     * @param {string} params.privacyPolicyUrl - Filter to rows whose `privacy_policy_url` is exactly this value. The vendor's own privacy policy, linked from the banner.
     * @param {string} params.dpaUrl - Filter to rows whose `dpa_url` is exactly this value. Where the vendor's data processing terms are published, if anywhere.
     * @param {boolean} params.thirdCountryTransfer - Filter to rows whose `third_country_transfer` is exactly this value. Whether data reaches a country outside the EU/EEA. The banner says so, because a visitor is owed it before agreeing.
     * @param {string} params.transferBasis - Filter to rows whose `transfer_basis` is exactly this value. What a third-country transfer rests on, in the words the banner shows.
     * @param {string} params.registryKey - Filter to rows whose `registry_key` is exactly this value. The `@nuxt/scripts` registry entry the storefront loads this tool through, where one exists.
     * @param {string} params.logo - Filter to rows whose `logo` is exactly this value. The vendor's logo for the admin UI, as a base64 data URI of an SVG, PNG, JPEG or WebP image, at most 20480 characters. Adoption copies the catalogue's logo. Null shows the vendor's initials. It is never part of the delivered policy.
     * @param {ConsentManagerVendorsListLegalBasisOverride} params.legalBasisOverride - Filter to rows whose `legal_basis_override` is exactly this value. This vendor's own legal basis where it differs from its purpose's — a cookieless statistics tool on `legitimate_interest` while the rest of statistics waits for `consent`. Null means the purpose's basis applies. The effective basis is this ?? the purpose's.
     * @param {string} params.catalogKey - Filter to rows whose `catalog_key` is exactly this value. The catalogue entry this vendor was adopted from; null for a vendor the tenant described themselves. It is provenance — nothing re-reads the catalogue through it.
     * @param {string} params.catalogVersion - Filter to rows whose `catalog_version` is exactly this value. The catalogue version the adopted copy was taken from. A read flags the vendor when the shipped catalogue is newer, and nothing changes until the merchant refreshes it.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where this row sorts in the order a screen and the banner show them, ascending. Presentation only.
     * @param {boolean} params.isActive - Filter to rows whose `is_active` is exactly this value. Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched.
     * @param {string} params.createdAt - Filter to rows whose `created_at` is exactly this value. When the row was created. Server-set.
     * @param {string} params.updatedAt - Filter to rows whose `updated_at` is exactly this value. When the row was last written. Server-set — every route that changes the row stamps it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped.
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort by one column: 'column', 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address?: string; catalog_key?: string; catalog_version?: string; category?: string; code?: string; company?: string; country?: string; created_at?: string; dpa_url?: string; id?: string; is_active?: string; legal_basis_override?: string; logo?: string; name?: string; position?: string; privacy_policy_url?: string; registry_key?: string; third_country_transfer?: string; transfer_basis?: string; updated_at?: string }; items?: Models.ConsentManagerVendor[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    consentManagerVendorsList(params?: { id?: string, code?: string, name?: string, category?: string, company?: string, address?: string, country?: string, privacyPolicyUrl?: string, dpaUrl?: string, thirdCountryTransfer?: boolean, transferBasis?: string, registryKey?: string, logo?: string, legalBasisOverride?: ConsentManagerVendorsListLegalBasisOverride, catalogKey?: string, catalogVersion?: string, position?: number, isActive?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { address?: string; catalog_key?: string; catalog_version?: string; category?: string; code?: string; company?: string; country?: string; created_at?: string; dpa_url?: string; id?: string; is_active?: string; legal_basis_override?: string; logo?: string; name?: string; position?: string; privacy_policy_url?: string; registry_key?: string; third_country_transfer?: string; transfer_basis?: string; updated_at?: string }; items?: Models.ConsentManagerVendor[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'code', 'name', 'category', 'company', 'address', 'country', 'privacyPolicyUrl', 'dpaUrl', 'thirdCountryTransfer', 'transferBasis', 'registryKey', 'logo', 'legalBasisOverride', 'catalogKey', 'catalogVersion', 'position', 'isActive', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const code = params?.code;
        const name = params?.name;
        const category = params?.category;
        const company = params?.company;
        const address = params?.address;
        const country = params?.country;
        const privacyPolicyUrl = params?.privacyPolicyUrl;
        const dpaUrl = params?.dpaUrl;
        const thirdCountryTransfer = params?.thirdCountryTransfer;
        const transferBasis = params?.transferBasis;
        const registryKey = params?.registryKey;
        const logo = params?.logo;
        const legalBasisOverride = params?.legalBasisOverride;
        const catalogKey = params?.catalogKey;
        const catalogVersion = params?.catalogVersion;
        const position = params?.position;
        const isActive = params?.isActive;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/consent-manager/vendors';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "category", category);
        Client.appendQuery(uri, "company", company);
        Client.appendQuery(uri, "address", address);
        Client.appendQuery(uri, "country", country);
        Client.appendQuery(uri, "privacy_policy_url", privacyPolicyUrl);
        Client.appendQuery(uri, "dpa_url", dpaUrl);
        Client.appendQuery(uri, "third_country_transfer", thirdCountryTransfer);
        Client.appendQuery(uri, "transfer_basis", transferBasis);
        Client.appendQuery(uri, "registry_key", registryKey);
        Client.appendQuery(uri, "logo", logo);
        Client.appendQuery(uri, "legal_basis_override", legalBasisOverride);
        Client.appendQuery(uri, "catalog_key", catalogKey);
        Client.appendQuery(uri, "catalog_version", catalogVersion);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "is_active", isActive);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Declare a vendor the catalogue does not carry. `code` and `name` are owed; `purposes` names the purpose codes it serves — a vendor with none cannot be published.
     *
     * @param {string} params.code - The vendor's fixed identity, as the Tag Manager, the visitor's cookie and every record name it. Lowercase letters, digits and '-'. For an adopted vendor it is the catalogue key.
     * @param {string} params.name - The tool as a visitor knows it.
     * @param {string} params.address - The company's postal address, as the banner names it.
     * @param {string} params.catalogKey - Provenance, set by adoption. May be echoed; it is never written through this route.
     * @param {string} params.catalogVersion - Provenance, set by adoption. May be echoed; it is never written through this route.
     * @param {string} params.category - What kind of tool this is — analytics, advertising, chat, video — as the catalogue groups it. Presentation only.
     * @param {string[]} params.chains - Other vendors this one loads in turn — Google Tag Manager loading Google Analytics — by vendor code, so the banner can name every link of the chain.
     * @param {string} params.company - The legal entity behind the tool, as the banner names it.
     * @param {string} params.country - The company's country, ISO 3166-1 alpha-2.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - What the tool does, in the banner's second layer. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {string} params.dpaUrl - Where the vendor's data processing terms are published, if anywhere.
     * @param {string[]} params.hosts - The hosts the tool contacts. A storefront blocks requests to them until the vendor is allowed; the Tag Manager checks its tags against them.
     * @param {string} params.id - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {boolean} params.isActive - Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched. Null restores the default.
     * @param {VendorCreateRequestLegalBasisOverride} params.legalBasisOverride - This vendor's own legal basis where it differs from its purpose's — a cookieless statistics tool on `legitimate_interest` while the rest of statistics waits for `consent`. Null means the purpose's basis applies. The effective basis is this ?? the purpose's.
     * @param {string} params.logo - The vendor's logo for the admin UI, as a base64 data URI of an SVG, PNG, JPEG or WebP image, at most 20480 characters. Adoption copies the catalogue's logo. Null shows the vendor's initials. It is never part of the delivered policy. Anything else is refused with 422 `invalid_logo`; an empty string clears it.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.privacyPolicyUrl - The vendor's own privacy policy, linked from the banner.
     * @param {string[]} params.purposes - The codes of the purposes this vendor serves. On an update, a list replaces the current one and `[]` clears it; null leaves the purposes as they are. A code this tenant does not keep is refused with 422.
     * @param {string} params.registryKey - The `@nuxt/scripts` registry entry the storefront loads this tool through, where one exists.
     * @param {Record<string, string> | string} params.retentionNote - How long the vendor keeps the data, as the banner states it. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {boolean} params.thirdCountryTransfer - Whether data reaches a country outside the EU/EEA. The banner says so, because a visitor is owed it before agreeing. Null restores the default.
     * @param {string} params.transferBasis - What a third-country transfer rests on, in the words the banner shows.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vendor>}
     */
    consentManagerVendorsCreate(params: { code: string, name: string, address?: string, catalogKey?: string, catalogVersion?: string, category?: string, chains?: string[], company?: string, country?: string, createdAt?: string, description?: Record<string, string> | string, dpaUrl?: string, hosts?: string[], id?: string, isActive?: boolean, legalBasisOverride?: VendorCreateRequestLegalBasisOverride, logo?: string, position?: number, privacyPolicyUrl?: string, purposes?: string[], registryKey?: string, retentionNote?: Record<string, string> | string, thirdCountryTransfer?: boolean, transferBasis?: string, updatedAt?: string, idempotencyKey?: string }): Promise<Models.Vendor> {
        Client.onlyParams(arguments, ['code', 'name', 'address', 'catalogKey', 'catalogVersion', 'category', 'chains', 'company', 'country', 'createdAt', 'description', 'dpaUrl', 'hosts', 'id', 'isActive', 'legalBasisOverride', 'logo', 'position', 'privacyPolicyUrl', 'purposes', 'registryKey', 'retentionNote', 'thirdCountryTransfer', 'transferBasis', 'updatedAt', 'idempotencyKey']);
        const code = params?.code;
        const name = params?.name;
        const address = params?.address;
        const catalogKey = params?.catalogKey;
        const catalogVersion = params?.catalogVersion;
        const category = params?.category;
        const chains = params?.chains;
        const company = params?.company;
        const country = params?.country;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const dpaUrl = params?.dpaUrl;
        const hosts = params?.hosts;
        const id = params?.id;
        const isActive = params?.isActive;
        const legalBasisOverride = params?.legalBasisOverride;
        const logo = params?.logo;
        const position = params?.position;
        const privacyPolicyUrl = params?.privacyPolicyUrl;
        const purposes = params?.purposes;
        const registryKey = params?.registryKey;
        const retentionNote = params?.retentionNote;
        const thirdCountryTransfer = params?.thirdCountryTransfer;
        const transferBasis = params?.transferBasis;
        const updatedAt = params?.updatedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/consent-manager/vendors';
        const apiPayload: Payload = {};
        if (typeof address !== 'undefined') {
            apiPayload['address'] = address;
        }
        if (typeof catalogKey !== 'undefined') {
            apiPayload['catalog_key'] = catalogKey;
        }
        if (typeof catalogVersion !== 'undefined') {
            apiPayload['catalog_version'] = catalogVersion;
        }
        if (typeof category !== 'undefined') {
            apiPayload['category'] = category;
        }
        if (typeof chains !== 'undefined') {
            apiPayload['chains'] = chains;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof company !== 'undefined') {
            apiPayload['company'] = company;
        }
        if (typeof country !== 'undefined') {
            apiPayload['country'] = country;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof dpaUrl !== 'undefined') {
            apiPayload['dpa_url'] = dpaUrl;
        }
        if (typeof hosts !== 'undefined') {
            apiPayload['hosts'] = hosts;
        }
        if (typeof id !== 'undefined') {
            apiPayload['id'] = id;
        }
        if (typeof isActive !== 'undefined') {
            apiPayload['is_active'] = isActive;
        }
        if (typeof legalBasisOverride !== 'undefined') {
            apiPayload['legal_basis_override'] = legalBasisOverride;
        }
        if (typeof logo !== 'undefined') {
            apiPayload['logo'] = logo;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof privacyPolicyUrl !== 'undefined') {
            apiPayload['privacy_policy_url'] = privacyPolicyUrl;
        }
        if (typeof purposes !== 'undefined') {
            apiPayload['purposes'] = purposes;
        }
        if (typeof registryKey !== 'undefined') {
            apiPayload['registry_key'] = registryKey;
        }
        if (typeof retentionNote !== 'undefined') {
            apiPayload['retention_note'] = retentionNote;
        }
        if (typeof thirdCountryTransfer !== 'undefined') {
            apiPayload['third_country_transfer'] = thirdCountryTransfer;
        }
        if (typeof transferBasis !== 'undefined') {
            apiPayload['transfer_basis'] = transferBasis;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
     * Removes the vendor, its cookies and its purpose links. Published versions keep naming it — they are frozen.
     *
     * @param {string} params.id - The vendor.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    consentManagerVendorsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/vendors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One vendor, with the codes of the purposes it serves, its cookies and any newer catalogue entry.
     *
     * @param {string} params.id - The vendor.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vendor>}
     */
    consentManagerVendorsGet(params: { id: string }): Promise<Models.Vendor> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/vendors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Partial update. `purposes`, when sent as a list, replaces the vendor's purposes; null leaves them. The code may be sent only unchanged. A whole form echoed back — the stored id, timestamps and provenance included — is accepted, and a null for a field with a default restores the default.
     *
     * @param {string} params.id - The vendor.
     * @param {string} params.address - The company's postal address, as the banner names it.
     * @param {string} params.catalogKey - Provenance, set by adoption. May be echoed; it is never written through this route.
     * @param {string} params.catalogVersion - Provenance, set by adoption. May be echoed; it is never written through this route.
     * @param {string} params.category - What kind of tool this is — analytics, advertising, chat, video — as the catalogue groups it. Presentation only.
     * @param {string[]} params.chains - Other vendors this one loads in turn — Google Tag Manager loading Google Analytics — by vendor code, so the banner can name every link of the chain.
     * @param {string} params.code - The vendor's fixed identity, as the Tag Manager, the visitor's cookie and every record name it. Lowercase letters, digits and '-'. For an adopted vendor it is the catalogue key.
     * @param {string} params.company - The legal entity behind the tool, as the banner names it.
     * @param {string} params.country - The company's country, ISO 3166-1 alpha-2.
     * @param {string} params.createdAt - As a form echoes it. Ignored — server-set.
     * @param {Record<string, string> | string} params.description - What the tool does, in the banner's second layer. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {string} params.dpaUrl - Where the vendor's data processing terms are published, if anywhere.
     * @param {string[]} params.hosts - The hosts the tool contacts. A storefront blocks requests to them until the vendor is allowed; the Tag Manager checks its tags against them.
     * @param {string} params.idBody - The row's id, as a form echoes it. Dropped when it is the path's — the path names the row; another id is refused with 400 `store_owned_field`.
     * @param {boolean} params.isActive - Whether this row takes part in the next published version. Switching it off keeps the row and leaves it out of every version published afterwards; versions already published are untouched. Null restores the default.
     * @param {VendorUpdateRequestLegalBasisOverride} params.legalBasisOverride - This vendor's own legal basis where it differs from its purpose's — a cookieless statistics tool on `legitimate_interest` while the rest of statistics waits for `consent`. Null means the purpose's basis applies. The effective basis is this ?? the purpose's.
     * @param {string} params.logo - The vendor's logo for the admin UI, as a base64 data URI of an SVG, PNG, JPEG or WebP image, at most 20480 characters. Adoption copies the catalogue's logo. Null shows the vendor's initials. It is never part of the delivered policy. Anything else is refused with 422 `invalid_logo`; an empty string clears it.
     * @param {string} params.name - The tool as a visitor knows it.
     * @param {number} params.position - Where this row sorts in the order a screen and the banner show them, ascending. Presentation only. Null restores the default.
     * @param {string} params.privacyPolicyUrl - The vendor's own privacy policy, linked from the banner.
     * @param {string[]} params.purposes - The codes of the purposes this vendor serves. On an update, a list replaces the current one and `[]` clears it; null leaves the purposes as they are. A code this tenant does not keep is refused with 422.
     * @param {string} params.registryKey - The `@nuxt/scripts` registry entry the storefront loads this tool through, where one exists.
     * @param {Record<string, string> | string} params.retentionNote - How long the vendor keeps the data, as the banner states it. A text per language tag, e.g. { "de": "…", "en": "…" }.
     * @param {boolean} params.thirdCountryTransfer - Whether data reaches a country outside the EU/EEA. The banner says so, because a visitor is owed it before agreeing. Null restores the default.
     * @param {string} params.transferBasis - What a third-country transfer rests on, in the words the banner shows.
     * @param {string} params.updatedAt - As a form echoes it. Ignored — server-set.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vendor>}
     */
    consentManagerVendorsUpdate(params: { id: string, address?: string, catalogKey?: string, catalogVersion?: string, category?: string, chains?: string[], code?: string, company?: string, country?: string, createdAt?: string, description?: Record<string, string> | string, dpaUrl?: string, hosts?: string[], idBody?: string, isActive?: boolean, legalBasisOverride?: VendorUpdateRequestLegalBasisOverride, logo?: string, name?: string, position?: number, privacyPolicyUrl?: string, purposes?: string[], registryKey?: string, retentionNote?: Record<string, string> | string, thirdCountryTransfer?: boolean, transferBasis?: string, updatedAt?: string, idempotencyKey?: string }): Promise<Models.Vendor> {
        Client.onlyParams(arguments, ['id', 'address', 'catalogKey', 'catalogVersion', 'category', 'chains', 'code', 'company', 'country', 'createdAt', 'description', 'dpaUrl', 'hosts', 'idBody', 'isActive', 'legalBasisOverride', 'logo', 'name', 'position', 'privacyPolicyUrl', 'purposes', 'registryKey', 'retentionNote', 'thirdCountryTransfer', 'transferBasis', 'updatedAt', 'idempotencyKey']);
        const id = params?.id;
        const address = params?.address;
        const catalogKey = params?.catalogKey;
        const catalogVersion = params?.catalogVersion;
        const category = params?.category;
        const chains = params?.chains;
        const code = params?.code;
        const company = params?.company;
        const country = params?.country;
        const createdAt = params?.createdAt;
        const description = params?.description;
        const dpaUrl = params?.dpaUrl;
        const hosts = params?.hosts;
        const idBody = params?.idBody;
        const isActive = params?.isActive;
        const legalBasisOverride = params?.legalBasisOverride;
        const logo = params?.logo;
        const name = params?.name;
        const position = params?.position;
        const privacyPolicyUrl = params?.privacyPolicyUrl;
        const purposes = params?.purposes;
        const registryKey = params?.registryKey;
        const retentionNote = params?.retentionNote;
        const thirdCountryTransfer = params?.thirdCountryTransfer;
        const transferBasis = params?.transferBasis;
        const updatedAt = params?.updatedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/consent-manager/vendors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof address !== 'undefined') {
            apiPayload['address'] = address;
        }
        if (typeof catalogKey !== 'undefined') {
            apiPayload['catalog_key'] = catalogKey;
        }
        if (typeof catalogVersion !== 'undefined') {
            apiPayload['catalog_version'] = catalogVersion;
        }
        if (typeof category !== 'undefined') {
            apiPayload['category'] = category;
        }
        if (typeof chains !== 'undefined') {
            apiPayload['chains'] = chains;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof company !== 'undefined') {
            apiPayload['company'] = company;
        }
        if (typeof country !== 'undefined') {
            apiPayload['country'] = country;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof dpaUrl !== 'undefined') {
            apiPayload['dpa_url'] = dpaUrl;
        }
        if (typeof hosts !== 'undefined') {
            apiPayload['hosts'] = hosts;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof isActive !== 'undefined') {
            apiPayload['is_active'] = isActive;
        }
        if (typeof legalBasisOverride !== 'undefined') {
            apiPayload['legal_basis_override'] = legalBasisOverride;
        }
        if (typeof logo !== 'undefined') {
            apiPayload['logo'] = logo;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof privacyPolicyUrl !== 'undefined') {
            apiPayload['privacy_policy_url'] = privacyPolicyUrl;
        }
        if (typeof purposes !== 'undefined') {
            apiPayload['purposes'] = purposes;
        }
        if (typeof registryKey !== 'undefined') {
            apiPayload['registry_key'] = registryKey;
        }
        if (typeof retentionNote !== 'undefined') {
            apiPayload['retention_note'] = retentionNote;
        }
        if (typeof thirdCountryTransfer !== 'undefined') {
            apiPayload['third_country_transfer'] = thirdCountryTransfer;
        }
        if (typeof transferBasis !== 'undefined') {
            apiPayload['transfer_basis'] = transferBasis;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
     * The value sets this app publishes, without their values: legal-bases, cookie-kinds, record-actions, record-surfaces, banner-layouts, google-signals.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConsentVocabularyIndex>}
     */
    consentManagerVocabulariesList(): Promise<Models.ConsentVocabularyIndex> {

        const apiPath = '/v1/consent-manager/vocabularies';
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
     * One value set with every value and its German and English label. The sets are closed: a value outside one is refused by the routes that take it.
     *
     * @param {ConsentManagerVocabulariesGetName} params.name - One of legal-bases, cookie-kinds, record-actions, record-surfaces, banner-layouts, google-signals.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConsentVocabulary>}
     */
    consentManagerVocabulariesGet(params: { name: ConsentManagerVocabulariesGetName }): Promise<Models.ConsentVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/consent-manager/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
}
