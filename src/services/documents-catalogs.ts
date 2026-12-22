import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Audience } from '../enums/audience';
import { CatalogTrashedMode } from '../enums/catalog-trashed-mode';
import { CatalogAccess } from '../enums/catalog-access';

export class DocumentsCatalogs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * A profile says how a merchant prints article numbers, so they are found in a catalogue. `### ### ##` finds "088 345 00" and reads it as 08834500.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogProfileList>}
     */
    documentsCatalogProfilesList(): Promise<Models.CatalogProfileList> {

        const apiPath = '/v1/documents/catalog-profiles';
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
     * A profile says how a merchant prints article numbers, so they are found in a catalogue. `### ### ##` finds "088 345 00" and reads it as 08834500.
     *
     * @param {string[]} params.patterns - How the numbers are printed, one pattern each: `#` is a digit, `@` a letter, everything else itself. After `=>` stands how the shop writes the number; without it the groups are joined. At least four places.
     * @param {string} params.title - What the merchant calls the profile. Required.
     * @param {boolean} params.isDefault - The profile for every catalogue that names none. One at most; the first profile becomes it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogProfile>}
     */
    documentsCatalogProfilesCreate(params: { patterns: string[], title: string, isDefault?: boolean, idempotencyKey?: string }): Promise<Models.CatalogProfile> {
        Client.onlyParams(arguments, ['patterns', 'title', 'isDefault', 'idempotencyKey']);
        const patterns = params?.patterns;
        const title = params?.title;
        const isDefault = params?.isDefault;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof patterns === 'undefined') {
            throw new RevenexxException('Missing required parameter: "patterns"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/documents/catalog-profiles';
        const apiPayload: Payload = {};
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof patterns !== 'undefined') {
            apiPayload['patterns'] = patterns;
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
     * Deletes a profile no catalogue names.
     *
     * @param {string} params.id - The profile to delete.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogProfileDeleteResult>}
     */
    documentsCatalogProfilesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.CatalogProfileDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalog-profiles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A profile says how a merchant prints article numbers, so they are found in a catalogue. `### ### ##` finds "088 345 00" and reads it as 08834500. Catalogues already searched keep their marks until they are searched again.
     *
     * @param {string} params.id - The profile to edit.
     * @param {boolean} params.isDefault - The profile for every catalogue that names none. One at most; the first profile becomes it.
     * @param {string[]} params.patterns - How the numbers are printed, one pattern each: `#` is a digit, `@` a letter, everything else itself. After `=>` stands how the shop writes the number; without it the groups are joined. At least four places.
     * @param {string} params.title - What the merchant calls the profile. Required.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogProfile>}
     */
    documentsCatalogProfilesUpdate(params: { id: string, isDefault?: boolean, patterns?: string[], title?: string, idempotencyKey?: string }): Promise<Models.CatalogProfile> {
        Client.onlyParams(arguments, ['id', 'isDefault', 'patterns', 'title', 'idempotencyKey']);
        const id = params?.id;
        const isDefault = params?.isDefault;
        const patterns = params?.patterns;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalog-profiles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof patterns !== 'undefined') {
            apiPayload['patterns'] = patterns;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A catalogue is a printed catalogue a reader turns page by page in the shop. It keeps its address while its file comes in versions. The list a portal shows, ordered by `position` and then by title. A STOREFRONT CALLER (one acting for a buyer, or one asking with `?audience=customer`) is answered only catalogues that are shown to them: active, inside their days, with a published version, and open to everybody, to signed-in buyers or to the buyer's customer group. Anything else is as absent as a catalogue that does not exist. They read `id`, `title`, `slug`, `description`, `section`, `position`, `valid_from`, `valid_until`, `print_order_sku` and `current_version`; the rest is the merchant's.
     *
     * @param {string} params.slug - The catalogue at this address.
     * @param {string} params.section - The catalogues of one part of the portal.
     * @param {Audience} params.audience - Ask to be answered as a storefront caller. A shop has to send it for a visitor who is not signed in, or it is answered as the merchant. It only ever narrows.
     * @param {CatalogTrashedMode} params.trashed - Whether the trash is in the answer. A storefront caller never sees it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogList>}
     */
    documentsCatalogsList(params?: { slug?: string, section?: string, audience?: Audience, trashed?: CatalogTrashedMode, limit?: number, offset?: number }): Promise<Models.CatalogList> {
        Client.onlyParams(arguments, ['slug', 'section', 'audience', 'trashed', 'limit', 'offset']);
        const slug = params?.slug;
        const section = params?.section;
        const audience = params?.audience;
        const trashed = params?.trashed;
        const limit = params?.limit;
        const offset = params?.offset;


        const apiPath = '/v1/documents/catalogs';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "slug", slug);
        Client.appendQuery(uri, "section", section);
        Client.appendQuery(uri, "audience", audience);
        Client.appendQuery(uri, "trashed", trashed);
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
     * A catalogue is a printed catalogue a reader turns page by page in the shop. It keeps its address while its file comes in versions. Creating one gives it its address and its place. It is shown once a version is published: add the file with POST /documents/catalogs/{id}/versions.
     *
     * @param {string} params.title - What a reader sees in the portal. Required.
     * @param {CatalogAccess} params.access - Who may see it. `public`: everybody. `signed_in`: every buyer who is signed in. `groups`: signed-in buyers whose organization is in one of `customer_groups`. Defaults to 'public'.
     * @param {boolean} params.active - Whether the catalogue is shown at all. `false` takes it out of the shop whatever its dates and its access say. Defaults to `true`.
     * @param {string[]} params.customerGroups - The customer groups that see the catalogue, by the code the customers app keeps them under. Used only while `access` is `groups`, and then at least one is required.
     * @param {string} params.description - A sentence or two for the portal. Null when there is nothing to add.
     * @param {object} params.metadata - Anything the merchant's own systems want to keep beside the row. Not read by this app and not filterable.
     * @param {number} params.position - Order within the portal, lowest first. Defaults to 0.
     * @param {string} params.printOrderSku - The article a reader orders to get the printed catalogue. Null when it is not handed out.
     * @param {string} params.profileId - How the numbers in this catalogue are printed, as a profile of GET /documents/catalog-profiles. Null for the default profile.
     * @param {string} params.section - The part of the portal the catalogue stands in. Free text: catalogues with the same value stand together. Null for none.
     * @param {string} params.slug - The catalogue's address in the shop: lower-case letters, digits and single hyphens, unique per tenant. Made from the title when none is sent. It stays the same when a new version is published.
     * @param {string} params.validFrom - First day the catalogue is shown, inclusive. Null for no start.
     * @param {string} params.validUntil - Last day the catalogue is shown, inclusive. Null for no end.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentsCatalog>}
     */
    documentsCatalogsCreate(params: { title: string, access?: CatalogAccess, active?: boolean, customerGroups?: string[], description?: string, metadata?: object, position?: number, printOrderSku?: string, profileId?: string, section?: string, slug?: string, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.DocumentsCatalog> {
        Client.onlyParams(arguments, ['title', 'access', 'active', 'customerGroups', 'description', 'metadata', 'position', 'printOrderSku', 'profileId', 'section', 'slug', 'validFrom', 'validUntil', 'idempotencyKey']);
        const title = params?.title;
        const access = params?.access;
        const active = params?.active;
        const customerGroups = params?.customerGroups;
        const description = params?.description;
        const metadata = params?.metadata;
        const position = params?.position;
        const printOrderSku = params?.printOrderSku;
        const profileId = params?.profileId;
        const section = params?.section;
        const slug = params?.slug;
        const validFrom = params?.validFrom;
        const validUntil = params?.validUntil;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/documents/catalogs';
        const apiPayload: Payload = {};
        if (typeof access !== 'undefined') {
            apiPayload['access'] = access;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof customerGroups !== 'undefined') {
            apiPayload['customer_groups'] = customerGroups;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof printOrderSku !== 'undefined') {
            apiPayload['print_order_sku'] = printOrderSku;
        }
        if (typeof profileId !== 'undefined') {
            apiPayload['profile_id'] = profileId;
        }
        if (typeof section !== 'undefined') {
            apiPayload['section'] = section;
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * For the page of a product: which catalogues show it, and on which pages. Looks at published versions only. A STOREFRONT CALLER (one acting for a buyer, or one asking with `?audience=customer`) is answered only catalogues that are shown to them: active, inside their days, with a published version, and open to everybody, to signed-in buyers or to the buyer's customer group. Anything else is as absent as a catalogue that does not exist. They read `id`, `title`, `slug`, `description`, `section`, `position`, `valid_from`, `valid_until`, `print_order_sku` and `current_version`; the rest is the merchant's.
     *
     * @param {string} params.sku - The article number, as the shop writes it.
     * @param {Audience} params.audience - Ask to be answered as a storefront caller. A shop has to send it for a visitor who is not signed in, or it is answered as the merchant. It only ever narrows.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogArticleList>}
     */
    documentsCatalogsBySku(params: { sku: string, audience?: Audience }): Promise<Models.CatalogArticleList> {
        Client.onlyParams(arguments, ['sku', 'audience']);
        const sku = params?.sku;
        const audience = params?.audience;

        if (typeof sku === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sku"');
        }

        const apiPath = '/v1/documents/catalogs/by-sku/{sku}'.replace('{sku}', encodeURIComponent(Client.simpleValue(sku)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "audience", audience);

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
     * Removes every catalogue in the trash for good, with its versions.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentEmptyTrashResult>}
     */
    documentsCatalogsEmptyTrash(params: { data: object, idempotencyKey?: string }): Promise<Models.DocumentEmptyTrashResult> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/documents/catalogs/trash/empty';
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
     * What the nightly schedule runs, callable by hand.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentPurgeResult>}
     */
    documentsCatalogsPurge(params: { data: object, idempotencyKey?: string }): Promise<Models.DocumentPurgeResult> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/documents/catalogs/trash/purge';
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
     * A live catalogue goes into the trash and out of the shop, and its files are made private. Deleting it once more removes it and its versions for good. The PDFs stay in storage.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentTrashResult>}
     */
    documentsCatalogsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DocumentTrashResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A catalogue is a printed catalogue a reader turns page by page in the shop. It keeps its address while its file comes in versions. A STOREFRONT CALLER (one acting for a buyer, or one asking with `?audience=customer`) is answered only catalogues that are shown to them: active, inside their days, with a published version, and open to everybody, to signed-in buyers or to the buyer's customer group. Anything else is as absent as a catalogue that does not exist. They read `id`, `title`, `slug`, `description`, `section`, `position`, `valid_from`, `valid_until`, `print_order_sku` and `current_version`; the rest is the merchant's.
     *
     * @param {string} params.id - The catalogue to read.
     * @param {Audience} params.audience - Ask to be answered as a storefront caller. A shop has to send it for a visitor who is not signed in, or it is answered as the merchant. It only ever narrows.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentsCatalog>}
     */
    documentsCatalogsGet(params: { id: string, audience?: Audience }): Promise<Models.DocumentsCatalog> {
        Client.onlyParams(arguments, ['id', 'audience']);
        const id = params?.id;
        const audience = params?.audience;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "audience", audience);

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
     * A catalogue is a printed catalogue a reader turns page by page in the shop. It keeps its address while its file comes in versions. A partial update. When the catalogue stops being open to everybody, its files are made private before anything is saved, so an address handed out earlier stops working. Copies a cache already holds can outlive that for a while.
     *
     * @param {string} params.id - The catalogue to edit.
     * @param {CatalogAccess} params.access - Who may see it. `public`: everybody. `signed_in`: every buyer who is signed in. `groups`: signed-in buyers whose organization is in one of `customer_groups`. Defaults to 'public'.
     * @param {boolean} params.active - Whether the catalogue is shown at all. `false` takes it out of the shop whatever its dates and its access say. Defaults to `true`.
     * @param {string[]} params.customerGroups - The customer groups that see the catalogue, by the code the customers app keeps them under. Used only while `access` is `groups`, and then at least one is required.
     * @param {string} params.description - A sentence or two for the portal. Null when there is nothing to add.
     * @param {object} params.metadata - Anything the merchant's own systems want to keep beside the row. Not read by this app and not filterable.
     * @param {number} params.position - Order within the portal, lowest first. Defaults to 0.
     * @param {string} params.printOrderSku - The article a reader orders to get the printed catalogue. Null when it is not handed out.
     * @param {string} params.profileId - How the numbers in this catalogue are printed, as a profile of GET /documents/catalog-profiles. Null for the default profile.
     * @param {string} params.section - The part of the portal the catalogue stands in. Free text: catalogues with the same value stand together. Null for none.
     * @param {string} params.slug - The catalogue's address in the shop: lower-case letters, digits and single hyphens, unique per tenant. Made from the title when none is sent. It stays the same when a new version is published.
     * @param {string} params.title - What a reader sees in the portal. Required.
     * @param {string} params.validFrom - First day the catalogue is shown, inclusive. Null for no start.
     * @param {string} params.validUntil - Last day the catalogue is shown, inclusive. Null for no end.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentsCatalog>}
     */
    documentsCatalogsUpdate(params: { id: string, access?: CatalogAccess, active?: boolean, customerGroups?: string[], description?: string, metadata?: object, position?: number, printOrderSku?: string, profileId?: string, section?: string, slug?: string, title?: string, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.DocumentsCatalog> {
        Client.onlyParams(arguments, ['id', 'access', 'active', 'customerGroups', 'description', 'metadata', 'position', 'printOrderSku', 'profileId', 'section', 'slug', 'title', 'validFrom', 'validUntil', 'idempotencyKey']);
        const id = params?.id;
        const access = params?.access;
        const active = params?.active;
        const customerGroups = params?.customerGroups;
        const description = params?.description;
        const metadata = params?.metadata;
        const position = params?.position;
        const printOrderSku = params?.printOrderSku;
        const profileId = params?.profileId;
        const section = params?.section;
        const slug = params?.slug;
        const title = params?.title;
        const validFrom = params?.validFrom;
        const validUntil = params?.validUntil;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof access !== 'undefined') {
            apiPayload['access'] = access;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof customerGroups !== 'undefined') {
            apiPayload['customer_groups'] = customerGroups;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof printOrderSku !== 'undefined') {
            apiPayload['print_order_sku'] = printOrderSku;
        }
        if (typeof profileId !== 'undefined') {
            apiPayload['profile_id'] = profileId;
        }
        if (typeof section !== 'undefined') {
            apiPayload['section'] = section;
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * The address of the published version, for the `src` of a viewer. A catalogue open to everybody has a lasting address every reader shares. Any other has a signed one that works for an hour; ask again when it ran out. A STOREFRONT CALLER (one acting for a buyer, or one asking with `?audience=customer`) is answered only catalogues that are shown to them: active, inside their days, with a published version, and open to everybody, to signed-in buyers or to the buyer's customer group. Anything else is as absent as a catalogue that does not exist. They read `id`, `title`, `slug`, `description`, `section`, `position`, `valid_from`, `valid_until`, `print_order_sku` and `current_version`; the rest is the merchant's.
     *
     * @param {string} params.id - The catalogue to read.
     * @param {Audience} params.audience - Ask to be answered as a storefront caller. A shop has to send it for a visitor who is not signed in, or it is answered as the merchant. It only ever narrows.
     * @param {string} params.versionId - A version other than the published one, to look at before publishing. Operators only.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogLink>}
     */
    documentsCatalogsLink(params: { id: string, audience?: Audience, versionId?: string, idempotencyKey?: string }): Promise<Models.CatalogLink> {
        Client.onlyParams(arguments, ['id', 'audience', 'versionId', 'idempotencyKey']);
        const id = params?.id;
        const audience = params?.audience;
        const versionId = params?.versionId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/link'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof versionId !== 'undefined') {
            apiPayload['version_id'] = versionId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "audience", audience);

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
     * What a viewer draws over the pages of the published version: the article numbers a product carries, with their place. A STOREFRONT CALLER (one acting for a buyer, or one asking with `?audience=customer`) is answered only catalogues that are shown to them: active, inside their days, with a published version, and open to everybody, to signed-in buyers or to the buyer's customer group. Anything else is as absent as a catalogue that does not exist. They read `id`, `title`, `slug`, `description`, `section`, `position`, `valid_from`, `valid_until`, `print_order_sku` and `current_version`; the rest is the merchant's.
     *
     * @param {string} params.id - The catalogue to read.
     * @param {string} params.pages - The pages to read, as `50`, `50-53` or `50,51,60`. At most 50.
     * @param {Audience} params.audience - Ask to be answered as a storefront caller. A shop has to send it for a visitor who is not signed in, or it is answered as the merchant. It only ever narrows.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogMarkList>}
     */
    documentsCatalogsMarks(params: { id: string, pages: string, audience?: Audience }): Promise<Models.CatalogMarkList> {
        Client.onlyParams(arguments, ['id', 'pages', 'audience']);
        const id = params?.id;
        const pages = params?.pages;
        const audience = params?.audience;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof pages === 'undefined') {
            throw new RevenexxException('Missing required parameter: "pages"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/marks'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "pages", pages);
        Client.appendQuery(uri, "audience", audience);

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
     * The catalogue is back as it was, published version included.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentRestoreResult>}
     */
    documentsCatalogsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.DocumentRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Every file of one catalogue, the newest first, with the progress of the one being rendered. For the merchant: a storefront caller is answered 404 and reads `current_version` on the catalogue instead.
     *
     * @param {string} params.id - The catalogue.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogVersionList>}
     */
    documentsCatalogVersionsList(params: { id: string }): Promise<Models.CatalogVersionList> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Upload the PDF to storage first (`POST /v1/storage/uploads` for a large one) and send its id. The file is made private and its pages are rendered, which takes minutes for a large catalogue. What is shown does not change until the new version is published.
     *
     * @param {string} params.id - The catalogue the file belongs to.
     * @param {string} params.storageAssetId - The PDF in this tenant's storage, as the `ast_…` id the upload answered.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogVersion>}
     */
    documentsCatalogVersionsCreate(params: { id: string, storageAssetId: string, idempotencyKey?: string }): Promise<Models.CatalogVersion> {
        Client.onlyParams(arguments, ['id', 'storageAssetId', 'idempotencyKey']);
        const id = params?.id;
        const storageAssetId = params?.storageAssetId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof storageAssetId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "storageAssetId"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof storageAssetId !== 'undefined') {
            apiPayload['storage_asset_id'] = storageAssetId;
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
     * One entry per page that was searched, to find the pages that need a look.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.versionId - The version.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogPageSummaryList>}
     */
    documentsCatalogPagesList(params: { id: string, versionId: string }): Promise<Models.CatalogPageSummaryList> {
        Client.onlyParams(arguments, ['id', 'versionId']);
        const id = params?.id;
        const versionId = params?.versionId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof versionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "versionId"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions/{version_id}/pages'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{version_id}', encodeURIComponent(Client.simpleValue(versionId)));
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
     * For the merchant, unknown numbers included. A page without marks answers an empty list.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.versionId - The version.
     * @param {number} params.page - The page, counted from 1.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogPageMarks>}
     */
    documentsCatalogPagesGet(params: { id: string, versionId: string, page: number }): Promise<Models.CatalogPageMarks> {
        Client.onlyParams(arguments, ['id', 'versionId', 'page']);
        const id = params?.id;
        const versionId = params?.versionId;
        const page = params?.page;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof versionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "versionId"');
        }
        if (typeof page === 'undefined') {
            throw new RevenexxException('Missing required parameter: "page"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions/{version_id}/pages/{page}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{version_id}', encodeURIComponent(Client.simpleValue(versionId))).replace('{page}', encodeURIComponent(Client.simpleValue(page)));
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
     * Send every mark the page should have. One that is left out is removed, one without a known `id` is added, and one that changed counts as both. On a published version readers see the correction at once.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.versionId - The version.
     * @param {number} params.page - The page, counted from 1.
     * @param {({ h: number; id?: string | null; sku: string; w: number; x: number; y: number })[]} params.marks - Every mark the page should have.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogPageMarks>}
     */
    documentsCatalogPagesUpdate(params: { id: string, versionId: string, page: number, marks: ({ h: number; id?: string | null; sku: string; w: number; x: number; y: number })[], idempotencyKey?: string }): Promise<Models.CatalogPageMarks> {
        Client.onlyParams(arguments, ['id', 'versionId', 'page', 'marks', 'idempotencyKey']);
        const id = params?.id;
        const versionId = params?.versionId;
        const page = params?.page;
        const marks = params?.marks;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof versionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "versionId"');
        }
        if (typeof page === 'undefined') {
            throw new RevenexxException('Missing required parameter: "page"');
        }
        if (typeof marks === 'undefined') {
            throw new RevenexxException('Missing required parameter: "marks"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions/{version_id}/pages/{page}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{version_id}', encodeURIComponent(Client.simpleValue(versionId))).replace('{page}', encodeURIComponent(Client.simpleValue(page)));
        const apiPayload: Payload = {};
        if (typeof marks !== 'undefined') {
            apiPayload['marks'] = marks;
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
     * From now on the catalogue shows this version, at the address it has always had. An older version can be published again.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.versionId - The version to show.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DocumentsCatalog>}
     */
    documentsCatalogVersionsPublish(params: { id: string, versionId: string, data: object, idempotencyKey?: string }): Promise<Models.DocumentsCatalog> {
        Client.onlyParams(arguments, ['id', 'versionId', 'data', 'idempotencyKey']);
        const id = params?.id;
        const versionId = params?.versionId;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof versionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "versionId"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions/{version_id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{version_id}', encodeURIComponent(Client.simpleValue(versionId)));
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
     * Runs by itself when the pages of a new file are ready. Call it after a profile changed or products were added. The marks shown now stay until the new search is done. Corrections stay: a mark a person added is kept, one a person removed does not come back.
     *
     * @param {string} params.id - The catalogue.
     * @param {string} params.versionId - The version.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CatalogVersion>}
     */
    documentsCatalogVersionsRecognize(params: { id: string, versionId: string, data: object, idempotencyKey?: string }): Promise<Models.CatalogVersion> {
        Client.onlyParams(arguments, ['id', 'versionId', 'data', 'idempotencyKey']);
        const id = params?.id;
        const versionId = params?.versionId;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof versionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "versionId"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/documents/catalogs/{id}/versions/{version_id}/recognize'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{version_id}', encodeURIComponent(Client.simpleValue(versionId)));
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
}
