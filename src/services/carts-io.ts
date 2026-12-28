import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CartExportFormat } from '../enums/cart-export-format';
import { CartIoFieldEntity } from '../enums/cart-io-field-entity';
import { CartIoFieldRole } from '../enums/cart-io-field-role';
import { CartIoDirection } from '../enums/cart-io-direction';
import { CartIoEntity } from '../enums/cart-io-entity';
import { CartIoFormat } from '../enums/cart-io-format';
import { CartIoApplyMode } from '../enums/cart-io-apply-mode';

export class CartsIo {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Renders every cart a filter selects, through one export profile, a page at a time. Each cart's document is exactly what carts.export answers for it through the same profile — as JSON `{carts: [{cart, items}, …]}`, every element importable on its own through carts.import; as CSV the lines of every cart under one header, each row led by `cart_id`. Owner, status, a creation-date range and a market narrow the selection; `filter` echoes what was applied. The call never answers "all": it scans at most `limit` carts in id order and hands back `next_cursor` until the scan is through. Because the end of the date range and the market are held against each scanned cart, a page can carry fewer carts than `limit`, even none, and still have a next one — keep calling until `next_cursor` is null. Nothing is stored and nothing about any cart changes.
     *
     * @param {string} params.contactId - Only the carts this contact owns.
     * @param {string} params.createdFrom - Only carts opened at or after this ISO date or timestamp.
     * @param {string} params.createdTo - Only carts opened at or before this ISO date or timestamp. A bare date includes the whole day.
     * @param {string} params.cursor - The `next_cursor` the previous page answered. Omit it for the first page.
     * @param {CartExportFormat} params.format - Format when no profile_id is sent. Default 'json'.
     * @param {number} params.limit - Carts scanned per call. Default 50.
     * @param {string} params.market - Only carts assigned to this market, by its code (case does not matter). A cart in no market is left out.
     * @param {string} params.profileId - The export profile every cart runs through — one of the ids `GET /carts/io/profiles?direction=export&active=true` lists, the same profile carts.export takes. Omit it for the canonical shape in `format`.
     * @param {string | (('active' | 'abandoned' | 'ordered' | 'merged')[])} params.status - Only carts in these states — one status, an array, or a comma-separated list. An unknown status is a 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CartExportPage>}
     */
    cartsExportAll(params?: { contactId?: string, createdFrom?: string, createdTo?: string, cursor?: string, format?: CartExportFormat, limit?: number, market?: string, profileId?: string, status?: string | (('active' | 'abandoned' | 'ordered' | 'merged')[]), idempotencyKey?: string }): Promise<Models.CartExportPage> {
        Client.onlyParams(arguments, ['contactId', 'createdFrom', 'createdTo', 'cursor', 'format', 'limit', 'market', 'profileId', 'status', 'idempotencyKey']);
        const contactId = params?.contactId;
        const createdFrom = params?.createdFrom;
        const createdTo = params?.createdTo;
        const cursor = params?.cursor;
        const format = params?.format;
        const limit = params?.limit;
        const market = params?.market;
        const profileId = params?.profileId;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/carts/export';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof createdFrom !== 'undefined') {
            apiPayload['created_from'] = createdFrom;
        }
        if (typeof createdTo !== 'undefined') {
            apiPayload['created_to'] = createdTo;
        }
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof profileId !== 'undefined') {
            apiPayload['profile_id'] = profileId;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * Reads a payload of lines into a cart — the bulk-order path a buyer pastes a spreadsheet into. With `target_cart_id` the lines land in that cart, which must be active, and the profile's `apply_mode` decides what happens to the lines already there: 'replace' clears them first, 'insert' and 'append' both add. Without a target a new cart is created, and an OWNER is then required — `contact_id` or `session_key` — because a cart with neither cannot exist; the new cart belongs to the market `X-Revenexx-Market` names, as carts.create decides it. `profile_id` names an IMPORT profile; without one the payload is read ad hoc, as Excel when `xlsx` is present, as CSV when `csv` is present and as JSON otherwise. The lines fold into identical product lines exactly as carts.items.create does, so `imported_lines` counts the lines READ and the cart may have gained fewer rows than that. A payload that parses to no line at all is a 400 rather than a quiet no-op. An import by a BUYER'S APP is priced as a whole before a line is cleared or a cart is opened, one line per article, and taken whole or not at all; the document's `channel_id` is not read.
     *
     * @param {string} params.sessionKey - For a call acting for a contact: the session key of a cart owned by no contact — a guest's, or a punchout visit's pSid. Such a cart answers 404 to a buyer who does not present its key. A contact's cart is never reached by a key. Ignored on a call acting for no contact.
     * @param {string} params.contactId - Owner of the cart this import creates. Ignored when target_cart_id is sent.
     * @param {string} params.csv - The CSV rows, when that is easier than putting them in `payload`. First line is the header, and its names are the ones the profile's mapping expects (the bundled quick-order template reads sku, name, quantity, unit_price). Numbers are coerced; a JSON column survives as a JSON string.
     * @param {string} params.name - Name for the cart this import creates. A name in the payload's own `cart` block wins over it; without either the cart is called 'Imported cart'.
     * @param {string} params.organizationId - The owner's company, stored on the cart this import creates. Optional. Ignored when target_cart_id is sent. A call acting for a contact that names none is filled in with that contact's own, if it has one. From a buyer's app, naming another is a 400.
     * @param {object | string} params.payload - The import itself. As an object: `{ "cart": { name, status, currency, channel_id, metadata }, "items": [ … ] }` — the same document carts.export produces, so an export round-trips. As a string: that document as raw JSON, or CSV rows when the profile is a csv one. A line with neither `name` nor `sku` is dropped, and a payload that leaves no line at all is a 400.
     * @param {string} params.profileId - The import profile to run — one of the ids `GET /carts/io/profiles?direction=import&active=true` lists. Omit it for an ad-hoc import: the payload is then read in the canonical shape, and as CSV if `csv` is what carried it.
     * @param {string} params.sessionKeyBody - Guest owner of the cart this import creates — the storefront's own session key. Ignored when target_cart_id is sent.
     * @param {string} params.targetCartId - An existing ACTIVE cart to import into. The lines are added to it (merging identical product lines), unless the profile says `apply_mode: replace`, which clears it first. Without this a new cart is created and an owner is required.
     * @param {string} params.xlsx - An Excel workbook (.xlsx), base64-encoded — read when the profile is an xlsx one, or ad hoc when no profile is named. The first sheet is read: its first non-empty row is the header, named as the profile's mapping expects (the bundled template reads sku, name, quantity, unit_price); empty rows are skipped, number cells stay numbers and date cells become ISO dates. A file that is not an .xlsx workbook, or cannot be opened, is a 400 `invalid_xlsx`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CartImport>}
     */
    cartsImport(params?: { sessionKey?: string, contactId?: string, csv?: string, name?: string, organizationId?: string, payload?: object | string, profileId?: string, sessionKeyBody?: string, targetCartId?: string, xlsx?: string, idempotencyKey?: string }): Promise<Models.CartImport> {
        Client.onlyParams(arguments, ['sessionKey', 'contactId', 'csv', 'name', 'organizationId', 'payload', 'profileId', 'sessionKeyBody', 'targetCartId', 'xlsx', 'idempotencyKey']);
        const sessionKey = params?.sessionKey;
        const contactId = params?.contactId;
        const csv = params?.csv;
        const name = params?.name;
        const organizationId = params?.organizationId;
        const payload = params?.payload;
        const profileId = params?.profileId;
        const sessionKeyBody = params?.sessionKeyBody;
        const targetCartId = params?.targetCartId;
        const xlsx = params?.xlsx;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/carts/import';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof csv !== 'undefined') {
            apiPayload['csv'] = csv;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payload !== 'undefined') {
            apiPayload['payload'] = payload;
        }
        if (typeof profileId !== 'undefined') {
            apiPayload['profile_id'] = profileId;
        }
        if (typeof sessionKeyBody !== 'undefined') {
            apiPayload['session_key'] = sessionKeyBody;
        }
        if (typeof targetCartId !== 'undefined') {
            apiPayload['target_cart_id'] = targetCartId;
        }
        if (typeof xlsx !== 'undefined') {
            apiPayload['xlsx'] = xlsx;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "session_key", sessionKey);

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
     * The fields an import/export profile's column mapping can name, for one entity — what a mapping editor offers as `mapping.columns[].from` instead of a free text box, each with its name and a label to show. A line profile (`entity=cart_items`) maps the line fields; a whole-cart profile (`entity=carts`, the default) maps the cart's own fields and its lines', because one mapping renames both. `role=key` answers only the fields a line is recognised by — the candidates for `mapping.keys`. The answer is the same for every tenant and changes only with the app.
     *
     * @param {CartIoFieldEntity} params.entity - The profile's entity. Default 'carts'.
     * @param {CartIoFieldRole} params.role - 'column' (default) for every mappable field, 'key' for the match keys only.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CartIoFields>}
     */
    cartsIoFields(params?: { entity?: CartIoFieldEntity, role?: CartIoFieldRole }): Promise<Models.CartIoFields> {
        Client.onlyParams(arguments, ['entity', 'role']);
        const entity = params?.entity;
        const role = params?.role;


        const apiPath = '/v1/carts/io/fields';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "entity", entity);
        Client.appendQuery(uri, "role", role);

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
     * The filters are what make this list usable: `?direction=export` is how a client offers the profiles that carts.export will accept, `?is_template=true` separates the six bundled templates from what a merchant wrote, and `?active=true` leaves out what a merchant switched off — a picker sends both `direction` and `active`. An unknown column is dropped rather than refused — `filter` echoes what was understood.
     *
     * @param {string} params.id - One profile, in list form.
     * @param {string} params.name - Exact profile name — how the bundled templates are addressed, since they are identified by name.
     * @param {CartIoDirection} params.direction - Import or export profiles. `?direction=export` is how a client offers exactly the profiles carts.export will accept — the other half is a 400.
     * @param {CartIoEntity} params.entity - Profiles that carry whole carts, or profiles that carry lines.
     * @param {CartIoFormat} params.format - JSON, CSV or Excel (xlsx) profiles.
     * @param {CartIoApplyMode} params.applyMode - Profiles that replace a target cart's lines, as against those that add to them.
     * @param {boolean} params.isTemplate - The six bundled templates, or everything a merchant wrote.
     * @param {boolean} params.active - Active or switched-off profiles. `?active=true` is what a picker lists, so a switched-off profile is not offered.
     * @param {string} params.createdAt - Exact instant, not a range.
     * @param {string} params.updatedAt - Exact instant, not a range.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: string; apply_mode?: 'insert' | 'append' | 'replace'; created_at?: string; direction?: 'import' | 'export'; entity?: 'carts' | 'cart_items'; format?: 'json' | 'csv' | 'xlsx'; id?: string; is_template?: string; name?: string; updated_at?: string }; items?: Models.IoProfile[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    cartsIoProfilesList(params?: { id?: string, name?: string, direction?: CartIoDirection, entity?: CartIoEntity, format?: CartIoFormat, applyMode?: CartIoApplyMode, isTemplate?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { active?: string; apply_mode?: 'insert' | 'append' | 'replace'; created_at?: string; direction?: 'import' | 'export'; entity?: 'carts' | 'cart_items'; format?: 'json' | 'csv' | 'xlsx'; id?: string; is_template?: string; name?: string; updated_at?: string }; items?: Models.IoProfile[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'name', 'direction', 'entity', 'format', 'applyMode', 'isTemplate', 'active', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const name = params?.name;
        const direction = params?.direction;
        const entity = params?.entity;
        const format = params?.format;
        const applyMode = params?.applyMode;
        const isTemplate = params?.isTemplate;
        const active = params?.active;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/carts/io/profiles';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "direction", direction);
        Client.appendQuery(uri, "entity", entity);
        Client.appendQuery(uri, "format", format);
        Client.appendQuery(uri, "apply_mode", applyMode);
        Client.appendQuery(uri, "is_template", isTemplate);
        Client.appendQuery(uri, "active", active);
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
     * Defines a new import/export profile. Two fields are required and have no default — `name`, which must be unique within the tenant, and `direction`, which fixes the one way this profile will ever run. Everything else defaults to the common case: whole carts, JSON, `apply_mode` 'insert', not a template. The uniqueness of the name is a unique index rather than a check in this app, so a reused name is a 409 no matter which route wrote the other one, including the six bundled templates. The shape is Baseline-IO-compatible, so a mapping written for another app's import reads the same way here. Creating a profile does not move any data: carts.export and carts.import are what execute one, and each refuses a profile pointed the wrong way.
     *
     * @param {CartIoDirection} params.direction - Which way this profile runs. A profile only ever runs in the direction it declares: handing an import profile to carts.export is a 400, and the other way round.
     * @param {string} params.name - What a merchant picks this profile by. Unique within the tenant — reusing a name is a 409.
     * @param {boolean} params.active - Whether this profile is offered and runs. Default true. False switches it off: the pickers leave it out and a run through it is a 422 'profile_inactive'. A bundled template can be switched off too.
     * @param {CartIoApplyMode} params.applyMode - What an import does with the lines the target cart already has: 'replace' clears them first, 'insert' and 'append' both add and behave identically today. Read only when the import names a target_cart_id. Default 'insert'.
     * @param {CartIoEntity} params.entity - What the profile carries: whole carts (the `{cart, items}` document) or bare cart lines. Default 'carts'.
     * @param {CartIoFormat} params.format - The wire format. 'json' is the canonical, re-importable document; 'csv' and 'xlsx' (an Excel workbook, base64 in the JSON body) are the spreadsheet forms, and only line fields survive them. Default 'json'.
     * @param {boolean} params.isTemplate - One of the bundled templates. Set by carts.io.profiles.defaults; a profile a merchant writes is not one.
     * @param {object} params.mapping - Baseline-IO-compatible column mapping. An empty object (or null) is identity: the full canonical shape, every field under its own name.
     * @param {{ description?: string }} params.options - Free-form options carried with the profile. The six bundled templates put one human sentence under `description` and nothing else; no other key is read by this app, so anything a merchant needs alongside a profile can live here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IoProfile>}
     */
    cartsIoProfilesCreate(params: { direction: CartIoDirection, name: string, active?: boolean, applyMode?: CartIoApplyMode, entity?: CartIoEntity, format?: CartIoFormat, isTemplate?: boolean, mapping?: object, options?: { description?: string }, idempotencyKey?: string }): Promise<Models.IoProfile> {
        Client.onlyParams(arguments, ['direction', 'name', 'active', 'applyMode', 'entity', 'format', 'isTemplate', 'mapping', 'options', 'idempotencyKey']);
        const direction = params?.direction;
        const name = params?.name;
        const active = params?.active;
        const applyMode = params?.applyMode;
        const entity = params?.entity;
        const format = params?.format;
        const isTemplate = params?.isTemplate;
        const mapping = params?.mapping;
        const options = params?.options;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof direction === 'undefined') {
            throw new RevenexxException('Missing required parameter: "direction"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/carts/io/profiles';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof applyMode !== 'undefined') {
            apiPayload['apply_mode'] = applyMode;
        }
        if (typeof direction !== 'undefined') {
            apiPayload['direction'] = direction;
        }
        if (typeof entity !== 'undefined') {
            apiPayload['entity'] = entity;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof isTemplate !== 'undefined') {
            apiPayload['is_template'] = isTemplate;
        }
        if (typeof mapping !== 'undefined') {
            apiPayload['mapping'] = mapping;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = options;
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
     * Seeds the 6 bundled templates and reports which of them it had to create — the call that gives a fresh tenant something to export through before anybody has written a profile. Idempotent and matched by NAME, so a second call answers with everything under 'existing' and writes nothing, and a template a merchant has edited is left exactly as they left it rather than reset. It also runs by itself on app.installed; call it by hand where that event cannot be relied on, and after deleting a template to get it back.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ created?: string[]; existing?: string[] }>}
     */
    cartsIoProfilesDefaults(params?: { idempotencyKey?: string }): Promise<{ created?: string[]; existing?: string[] }> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/carts/io/profiles/defaults';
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
     * Removes a profile. Nothing in this app points at one — no cart and no line stores the profile it was imported through — so no foreign key holds the delete up and nothing is orphaned by it; what breaks is the caller still holding that `profile_id`, which answers 404 on its next run. Deleting one of the six bundled templates is not permanent either: the next carts.io.profiles.defaults, and the next install of this app, seeds it again by name, in the shape it ships with rather than the shape a merchant had edited it into.
     *
     * @param {string} params.id - The import/export profile, by its id — one of the ids `GET /carts/io/profiles` lists.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    cartsIoProfilesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/carts/io/profiles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One profile by id — the id carts.export and carts.import name in `profile_id`. Read it to see what a run will do before starting one: `direction`, because a profile only ever runs the way it declares; `entity`, whole carts or bare lines; `format`, where json round-trips and csv and xlsx carry line fields only; `mapping`, what the external columns are called; and `apply_mode`, which decides what an import does with the lines a target cart already has. `is_template` says whether this is one of the six the app ships with or something a merchant wrote, and `active` whether it runs at all. Reading a profile runs nothing and changes nothing.
     *
     * @param {string} params.id - The import/export profile, by its id — one of the ids `GET /carts/io/profiles` lists.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IoProfile>}
     */
    cartsIoProfilesGet(params: { id: string }): Promise<Models.IoProfile> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/carts/io/profiles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Edits a profile in place, the six bundled templates included — seeding matches on name and never rewrites what it finds, so an edit made here survives every later call to carts.io.profiles.defaults and every reinstall of the app. The name stays unique in the tenant, so renaming onto another profile's name is a 409, and a payload carrying no updatable field answers 400 rather than storing nothing quietly. Runs that already happened are unaffected: a profile is read at the moment carts.export or carts.import executes and nothing is kept pointing back at it, so changing a mapping changes the next run and no earlier one. `active: false` switches a profile off, a bundled template as much as one a merchant wrote: it is no longer offered and a run through it is refused, until it is switched back on.
     *
     * @param {string} params.id - The import/export profile, by its id — one of the ids `GET /carts/io/profiles` lists.
     * @param {boolean} params.active - Whether this profile is offered and runs. Default true. False switches it off: the pickers leave it out and a run through it is a 422 'profile_inactive'. A bundled template can be switched off too.
     * @param {CartIoApplyMode} params.applyMode - What an import does with the lines the target cart already has: 'replace' clears them first, 'insert' and 'append' both add and behave identically today. Read only when the import names a target_cart_id. Default 'insert'.
     * @param {CartIoDirection} params.direction - Which way this profile runs. A profile only ever runs in the direction it declares: handing an import profile to carts.export is a 400, and the other way round.
     * @param {CartIoEntity} params.entity - What the profile carries: whole carts (the `{cart, items}` document) or bare cart lines. Default 'carts'.
     * @param {CartIoFormat} params.format - The wire format. 'json' is the canonical, re-importable document; 'csv' and 'xlsx' (an Excel workbook, base64 in the JSON body) are the spreadsheet forms, and only line fields survive them. Default 'json'.
     * @param {boolean} params.isTemplate - One of the bundled templates. Set by carts.io.profiles.defaults; a profile a merchant writes is not one.
     * @param {object} params.mapping - Baseline-IO-compatible column mapping. An empty object (or null) is identity: the full canonical shape, every field under its own name.
     * @param {string} params.name - What a merchant picks this profile by. Unique within the tenant — reusing a name is a 409.
     * @param {{ description?: string }} params.options - Free-form options carried with the profile. The six bundled templates put one human sentence under `description` and nothing else; no other key is read by this app, so anything a merchant needs alongside a profile can live here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IoProfile>}
     */
    cartsIoProfilesUpdate(params: { id: string, active?: boolean, applyMode?: CartIoApplyMode, direction?: CartIoDirection, entity?: CartIoEntity, format?: CartIoFormat, isTemplate?: boolean, mapping?: object, name?: string, options?: { description?: string }, idempotencyKey?: string }): Promise<Models.IoProfile> {
        Client.onlyParams(arguments, ['id', 'active', 'applyMode', 'direction', 'entity', 'format', 'isTemplate', 'mapping', 'name', 'options', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const applyMode = params?.applyMode;
        const direction = params?.direction;
        const entity = params?.entity;
        const format = params?.format;
        const isTemplate = params?.isTemplate;
        const mapping = params?.mapping;
        const name = params?.name;
        const options = params?.options;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/carts/io/profiles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof applyMode !== 'undefined') {
            apiPayload['apply_mode'] = applyMode;
        }
        if (typeof direction !== 'undefined') {
            apiPayload['direction'] = direction;
        }
        if (typeof entity !== 'undefined') {
            apiPayload['entity'] = entity;
        }
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof isTemplate !== 'undefined') {
            apiPayload['is_template'] = isTemplate;
        }
        if (typeof mapping !== 'undefined') {
            apiPayload['mapping'] = mapping;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = options;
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
     * Creates a new profile from an existing one under a new `name` — how a merchant changes one of the bundled templates without touching the template itself. The copy takes the source's `direction`, `entity`, `format`, `apply_mode`, `mapping`, `options` and `active`, and is never a template, whatever the source was. The name is unique within the tenant, so a missing name is a 400 and one another profile holds is a 409; neither writes anything. The source is left as it was, and the copy starts without a market assignment.
     *
     * @param {string} params.id - The import/export profile, by its id — one of the ids `GET /carts/io/profiles` lists.
     * @param {string} params.name - The name the copy is stored under. Unique within the tenant, so it cannot be the source's own name or any other profile's.
     * @param {string[]} params.parts - Accepted for the Cockpit's copy dialog, which always sends it. A profile is copied whole.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IoProfile>}
     */
    cartsIoProfilesCopy(params: { id: string, name: string, parts?: string[], idempotencyKey?: string }): Promise<Models.IoProfile> {
        Client.onlyParams(arguments, ['id', 'name', 'parts', 'idempotencyKey']);
        const id = params?.id;
        const name = params?.name;
        const parts = params?.parts;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/carts/io/profiles/{id}/copy'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof parts !== 'undefined') {
            apiPayload['parts'] = parts;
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
     * Renders one cart as a document somebody can take away. With `profile_id` the named EXPORT profile decides the format, the entity and the column names; handing it an import profile is a 400, because a profile only runs the way it declares. Without one the call runs ad hoc — JSON, unless `format: 'csv'` says otherwise. The JSON form is `{cart: {…}, items: […]}` and is exactly what carts.import takes back, so an export round-trips; the CSV form is the lines only, header first, and drops everything that lives on the cart rather than on a line. Nothing is stored and nothing about the cart changes — `filename` is a suggestion for a browser download, not a file this app keeps — and a cart of any status can be exported, including one already ordered.
     *
     * @param {string} params.id - The cart, by its id — the `id` every cart answer carries. A uuid: the data plane casts the segment, so a code or a slug is refused before the cart is looked up.
     * @param {string} params.sessionKey - For a call acting for a contact: the session key of a cart owned by no contact — a guest's, or a punchout visit's pSid. Such a cart answers 404 to a buyer who does not present its key. A contact's cart is never reached by a key. Ignored on a call acting for no contact.
     * @param {CartExportFormat} params.format - Format of an ad-hoc export, read only when no profile_id is sent. 'json' returns the whole `{cart, items}` document, 'csv' the lines alone, 'xlsx' the lines as an Excel workbook (base64). Default 'json'.
     * @param {string} params.profileId - The export profile to run — one of the ids `GET /carts/io/profiles?direction=export&active=true` lists. Omit it for an ad-hoc export in the canonical shape, which is what `format` is for.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CartExport>}
     */
    cartsExport(params: { id: string, sessionKey?: string, format?: CartExportFormat, profileId?: string, idempotencyKey?: string }): Promise<Models.CartExport> {
        Client.onlyParams(arguments, ['id', 'sessionKey', 'format', 'profileId', 'idempotencyKey']);
        const id = params?.id;
        const sessionKey = params?.sessionKey;
        const format = params?.format;
        const profileId = params?.profileId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/carts/{id}/export'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof format !== 'undefined') {
            apiPayload['format'] = format;
        }
        if (typeof profileId !== 'undefined') {
            apiPayload['profile_id'] = profileId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "session_key", sessionKey);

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
