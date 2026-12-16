import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Tone } from '../enums/tone';
import { CustomersVocabulariesGetName } from '../enums/customers-vocabularies-get-name';

export class CustomersValueLists {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. A fresh install is seeded with billing, shipping, and the set seeds on first read too, so the page is never empty and `addresses.type` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.AddressTypeRow[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersAddressTypesList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.AddressTypeRow[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. A fresh install is seeded with billing, shipping, and the set seeds on first read too, so the page is never empty and `addresses.type` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.AddressTypeRow[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressTypesList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.AddressTypeRow[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersAddressTypesList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.AddressTypeRow[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/address-types';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's address types set with a value of their own — the whole reason these four stopped being CHECK constraints. What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. The code is lowercase and becomes what `addresses.type` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `addresses.type` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     */
    customersAddressTypesCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.AddressTypeRow>;
    /**
     * Extends this tenant's address types set with a value of their own — the whole reason these four stopped being CHECK constraints. What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. The code is lowercase and becomes what `addresses.type` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `addresses.type` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressTypesCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.AddressTypeRow>;
    customersAddressTypesCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.AddressTypeRow> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/address-types';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the address types set. There is no foreign key behind `addresses.type` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The address type to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersAddressTypesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the address types set. There is no foreign key behind `addresses.type` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The address type to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressTypesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersAddressTypesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/address-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the address types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. Reading one value is the rare path: `GET /customers/address-types` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The address type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     */
    customersAddressTypesGet(params: { id: string }): Promise<Models.AddressTypeRow>;
    /**
     * One value of the address types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What an address is used for. Billing and shipping are what a checkout needs; a works entrance or a central accounts office is the tenant's own. Reading one value is the rare path: `GET /customers/address-types` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The address type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressTypesGet(id: string): Promise<Models.AddressTypeRow>;
    customersAddressTypesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.AddressTypeRow> {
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

        const apiPath = '/v1/customers/address-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `shipping` to wording of their own changes what people READ and nothing about what `addresses.type` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The address type to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     */
    customersAddressTypesUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.AddressTypeRow>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `shipping` to wording of their own changes what people READ and nothing about what `addresses.type` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The address type to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressTypeRow>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressTypesUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.AddressTypeRow>;
    customersAddressTypesUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.AddressTypeRow> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/address-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. A fresh install is seeded with system, note, call, email, meeting, visit, task, and the set seeds on first read too, so the page is never empty and `contact_events.kind` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactEventKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactEventKindsList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.ContactEventKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. A fresh install is seeded with system, note, call, email, meeting, visit, task, and the set seeds on first read too, so the page is never empty and `contact_events.kind` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactEventKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventKindsList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.ContactEventKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersContactEventKindsList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.ContactEventKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/contact-event-kinds';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's activity types set with a value of their own — the whole reason these four stopped being CHECK constraints. What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. The code is lowercase and becomes what `contact_events.kind` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `contact_events.kind` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     */
    customersContactEventKindsCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactEventKind>;
    /**
     * Extends this tenant's activity types set with a value of their own — the whole reason these four stopped being CHECK constraints. What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. The code is lowercase and becomes what `contact_events.kind` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `contact_events.kind` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventKindsCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactEventKind>;
    customersContactEventKindsCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactEventKind> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/contact-event-kinds';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the activity types set. There is no foreign key behind `contact_events.kind` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The activity type to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersContactEventKindsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the activity types set. There is no foreign key behind `contact_events.kind` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The activity type to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventKindsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersContactEventKindsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/contact-event-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the activity types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. Reading one value is the rare path: `GET /customers/contact-event-kinds` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The activity type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     */
    customersContactEventKindsGet(params: { id: string }): Promise<Models.ContactEventKind>;
    /**
     * One value of the activity types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What kind of entry lands on a customer timeline. 'system' is the app's own decision trail and a caller may not file one, whatever the set says. Reading one value is the rare path: `GET /customers/contact-event-kinds` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The activity type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventKindsGet(id: string): Promise<Models.ContactEventKind>;
    customersContactEventKindsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactEventKind> {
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

        const apiPath = '/v1/customers/contact-event-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `call` to wording of their own changes what people READ and nothing about what `contact_events.kind` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The activity type to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     */
    customersContactEventKindsUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactEventKind>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `call` to wording of their own changes what people READ and nothing about what `contact_events.kind` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The activity type to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEventKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventKindsUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactEventKind>;
    customersContactEventKindsUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactEventKind> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact-event-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. A fresh install is seeded with subscriber, lead, mql, sql, opportunity, customer, and the set seeds on first read too, so the page is never empty and `contacts.lifecycle_stage` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactLifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactLifecycleStagesList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.ContactLifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. A fresh install is seeded with subscriber, lead, mql, sql, opportunity, customer, and the set seeds on first read too, so the page is never empty and `contacts.lifecycle_stage` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactLifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactLifecycleStagesList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.ContactLifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersContactLifecycleStagesList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.ContactLifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/contact-lifecycle-stages';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's contact stages set with a value of their own — the whole reason these four stopped being CHECK constraints. Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. The code is lowercase and becomes what `contacts.lifecycle_stage` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `contacts.lifecycle_stage` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     */
    customersContactLifecycleStagesCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactLifecycleStage>;
    /**
     * Extends this tenant's contact stages set with a value of their own — the whole reason these four stopped being CHECK constraints. Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. The code is lowercase and becomes what `contacts.lifecycle_stage` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `contacts.lifecycle_stage` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactLifecycleStagesCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactLifecycleStage>;
    customersContactLifecycleStagesCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactLifecycleStage> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/contact-lifecycle-stages';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the contact stages set. There is no foreign key behind `contacts.lifecycle_stage` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The contact stage to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersContactLifecycleStagesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the contact stages set. There is no foreign key behind `contacts.lifecycle_stage` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The contact stage to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactLifecycleStagesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersContactLifecycleStagesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/contact-lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the contact stages set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. Reading one value is the rare path: `GET /customers/contact-lifecycle-stages` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The contact stage to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     */
    customersContactLifecycleStagesGet(params: { id: string }): Promise<Models.ContactLifecycleStage>;
    /**
     * One value of the contact stages set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Where a PERSON stands in the marketing and sales funnel, apart from the company's stage. The marketing apps name the six seeded codes; a merchant may rename them and add steps of their own. Reading one value is the rare path: `GET /customers/contact-lifecycle-stages` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The contact stage to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactLifecycleStagesGet(id: string): Promise<Models.ContactLifecycleStage>;
    customersContactLifecycleStagesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactLifecycleStage> {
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

        const apiPath = '/v1/customers/contact-lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `lead` to wording of their own changes what people READ and nothing about what `contacts.lifecycle_stage` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The contact stage to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     */
    customersContactLifecycleStagesUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactLifecycleStage>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `lead` to wording of their own changes what people READ and nothing about what `contacts.lifecycle_stage` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The contact stage to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactLifecycleStagesUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactLifecycleStage>;
    customersContactLifecycleStagesUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactLifecycleStage> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact-lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. A fresh install is seeded with invoice, order_confirmation, shipping_notice, dunning, and the set seeds on first read too, so the page is never empty. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactPointKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactPointKindsList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.ContactPointKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. A fresh install is seeded with invoice, order_confirmation, shipping_notice, dunning, and the set seeds on first read too, so the page is never empty. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.ContactPointKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointKindsList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.ContactPointKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersContactPointKindsList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.ContactPointKind[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/contact-point-kinds';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's recipient types set with a value of their own — the whole reason these four stopped being CHECK constraints. Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. The code is lowercase and becomes what `contact_points.kind` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `contact_points.kind` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     */
    customersContactPointKindsCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactPointKind>;
    /**
     * Extends this tenant's recipient types set with a value of their own — the whole reason these four stopped being CHECK constraints. Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. The code is lowercase and becomes what `contact_points.kind` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `contact_points.kind` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointKindsCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactPointKind>;
    customersContactPointKindsCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactPointKind> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/contact-point-kinds';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the recipient types set. There is no foreign key behind `contact_points.kind` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The recipient type to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersContactPointKindsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the recipient types set. There is no foreign key behind `contact_points.kind` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The recipient type to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointKindsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersContactPointKindsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/contact-point-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the recipient types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. Reading one value is the rare path: `GET /customers/contact-point-kinds` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The recipient type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     */
    customersContactPointKindsGet(params: { id: string }): Promise<Models.ContactPointKind>;
    /**
     * One value of the recipient types set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Which document a contact point receives. Four is what an ERP delivers per debtor; a merchant whose own mails a credit note or a statement separately adds theirs. Reading one value is the rare path: `GET /customers/contact-point-kinds` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The recipient type to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointKindsGet(id: string): Promise<Models.ContactPointKind>;
    customersContactPointKindsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactPointKind> {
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

        const apiPath = '/v1/customers/contact-point-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `invoice` to wording of their own changes what people READ and nothing about what `contact_points.kind` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The recipient type to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     */
    customersContactPointKindsUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.ContactPointKind>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `invoice` to wording of their own changes what people READ and nothing about what `contact_points.kind` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The recipient type to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPointKind>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointKindsUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.ContactPointKind>;
    customersContactPointKindsUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.ContactPointKind> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact-point-kinds/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. A fresh install is seeded with nothing: the set is empty until the merchant adds values, and an empty set is a real answer — a form hides the field while it is. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.CustomerGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersCustomerGroupsList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.CustomerGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. A fresh install is seeded with nothing: the set is empty until the merchant adds values, and an empty set is a real answer — a form hides the field while it is. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.CustomerGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersCustomerGroupsList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.CustomerGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersCustomerGroupsList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.CustomerGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/customer-groups';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's customer groups set with a value of their own — the whole reason these four stopped being CHECK constraints. What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. The code is lowercase and becomes what `organizations.customer_group` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `organizations.customer_group` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     */
    customersCustomerGroupsCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.CustomerGroup>;
    /**
     * Extends this tenant's customer groups set with a value of their own — the whole reason these four stopped being CHECK constraints. What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. The code is lowercase and becomes what `organizations.customer_group` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `organizations.customer_group` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersCustomerGroupsCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.CustomerGroup>;
    customersCustomerGroupsCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.CustomerGroup> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/customer-groups';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the customer groups set. There is no foreign key behind `organizations.customer_group` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code (the set itself may be emptied: nothing needs a value from it). Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The customer group to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersCustomerGroupsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the customer groups set. There is no foreign key behind `organizations.customer_group` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code (the set itself may be emptied: nothing needs a value from it). Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The customer group to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersCustomerGroupsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersCustomerGroupsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/customer-groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the customer groups set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. Reading one value is the rare path: `GET /customers/customer-groups` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The customer group to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     */
    customersCustomerGroupsGet(params: { id: string }): Promise<Models.CustomerGroup>;
    /**
     * One value of the customer groups set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. What kind of business a company is, as the merchant sorts its customers — an electrical installer, a heating engineer, a public authority. Offered at registration; a buyer picks one and the merchant moves the company afterwards. Reading one value is the rare path: `GET /customers/customer-groups` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The customer group to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersCustomerGroupsGet(id: string): Promise<Models.CustomerGroup>;
    customersCustomerGroupsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CustomerGroup> {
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

        const apiPath = '/v1/customers/customer-groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `electrical_installer` to wording of their own changes what people READ and nothing about what `organizations.customer_group` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The customer group to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     */
    customersCustomerGroupsUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.CustomerGroup>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `electrical_installer` to wording of their own changes what people READ and nothing about what `organizations.customer_group` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The customer group to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerGroup>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersCustomerGroupsUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.CustomerGroup>;
    customersCustomerGroupsUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.CustomerGroup> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/customer-groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * What the app.installed event runs. It fills all 8 of the value sets a tenant needs before anything else works — the payment terms, the address types, the lifecycle stages, the contact stages, the activity types, the recipient types, the customer groups and the legal forms — in one call. Idempotent by code: a set that already has its rows is left completely alone, so a re-delivered event and a merchant's renames both survive. A tenant installed before these tables existed is seeded lazily instead, by the first read that finds one empty.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomersDefaultsResponse>}
     */
    customersDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.CustomersDefaultsResponse>;
    /**
     * What the app.installed event runs. It fills all 8 of the value sets a tenant needs before anything else works — the payment terms, the address types, the lifecycle stages, the contact stages, the activity types, the recipient types, the customer groups and the legal forms — in one call. Idempotent by code: a set that already has its rows is left completely alone, so a re-delivered event and a merchant's renames both survive. A tenant installed before these tables existed is seeded lazily instead, by the first read that finds one empty.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomersDefaultsResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersDefaults(data: object, idempotencyKey?: string): Promise<Models.CustomersDefaultsResponse>;
    customersDefaults(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.CustomersDefaultsResponse> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/customers/defaults';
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
     * A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. A fresh install is seeded with nothing: the set is empty until the merchant adds values, and an empty set is a real answer — a form hides the field while it is. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.LegalForm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersLegalFormsList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.LegalForm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. A fresh install is seeded with nothing: the set is empty until the merchant adds values, and an empty set is a real answer — a form hides the field while it is. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.LegalForm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLegalFormsList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.LegalForm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersLegalFormsList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.LegalForm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/legal-forms';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's legal forms set with a value of their own — the whole reason these four stopped being CHECK constraints. A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. The code is lowercase and becomes what `organizations.legal_form` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `organizations.legal_form` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     */
    customersLegalFormsCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.LegalForm>;
    /**
     * Extends this tenant's legal forms set with a value of their own — the whole reason these four stopped being CHECK constraints. A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. The code is lowercase and becomes what `organizations.legal_form` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `organizations.legal_form` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLegalFormsCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.LegalForm>;
    customersLegalFormsCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.LegalForm> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/legal-forms';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the legal forms set. There is no foreign key behind `organizations.legal_form` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code (the set itself may be emptied: nothing needs a value from it). Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The legal form to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersLegalFormsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the legal forms set. There is no foreign key behind `organizations.legal_form` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code (the set itself may be emptied: nothing needs a value from it). Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The legal form to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLegalFormsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersLegalFormsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/legal-forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the legal forms set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. Reading one value is the rare path: `GET /customers/legal-forms` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The legal form to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     */
    customersLegalFormsGet(params: { id: string }): Promise<Models.LegalForm>;
    /**
     * One value of the legal forms set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. A company's legal form — GmbH, GmbH & Co. KG, sole trader. Offered at registration, and the company keeps it. Reading one value is the rare path: `GET /customers/legal-forms` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The legal form to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLegalFormsGet(id: string): Promise<Models.LegalForm>;
    customersLegalFormsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.LegalForm> {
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

        const apiPath = '/v1/customers/legal-forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `gmbh` to wording of their own changes what people READ and nothing about what `organizations.legal_form` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The legal form to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     */
    customersLegalFormsUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.LegalForm>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `gmbh` to wording of their own changes what people READ and nothing about what `organizations.legal_form` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The legal form to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LegalForm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLegalFormsUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.LegalForm>;
    customersLegalFormsUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.LegalForm> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/legal-forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. A fresh install is seeded with lead, prospect, customer, churned, and the set seeds on first read too, so the page is never empty and `organizations.lifecycle_stage` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.LifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersLifecycleStagesList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.LifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. A fresh install is seeded with lead, prospect, customer, churned, and the set seeds on first read too, so the page is never empty and `organizations.lifecycle_stage` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.LifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLifecycleStagesList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.LifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersLifecycleStagesList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.LifecycleStage[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/lifecycle-stages';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's lifecycle stages set with a value of their own — the whole reason these four stopped being CHECK constraints. Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. The code is lowercase and becomes what `organizations.lifecycle_stage` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `organizations.lifecycle_stage` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     */
    customersLifecycleStagesCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.LifecycleStage>;
    /**
     * Extends this tenant's lifecycle stages set with a value of their own — the whole reason these four stopped being CHECK constraints. Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. The code is lowercase and becomes what `organizations.lifecycle_stage` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `organizations.lifecycle_stage` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLifecycleStagesCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.LifecycleStage>;
    customersLifecycleStagesCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.LifecycleStage> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/lifecycle-stages';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the lifecycle stages set. There is no foreign key behind `organizations.lifecycle_stage` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The lifecycle stage to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersLifecycleStagesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the lifecycle stages set. There is no foreign key behind `organizations.lifecycle_stage` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The lifecycle stage to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLifecycleStagesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersLifecycleStagesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the lifecycle stages set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. Reading one value is the rare path: `GET /customers/lifecycle-stages` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The lifecycle stage to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     */
    customersLifecycleStagesGet(params: { id: string }): Promise<Models.LifecycleStage>;
    /**
     * One value of the lifecycle stages set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. Where a company stands in the sales pipeline — a separate axis from status, and one whose steps are a sales team's own. Reading one value is the rare path: `GET /customers/lifecycle-stages` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The lifecycle stage to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLifecycleStagesGet(id: string): Promise<Models.LifecycleStage>;
    customersLifecycleStagesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.LifecycleStage> {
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

        const apiPath = '/v1/customers/lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `customer` to wording of their own changes what people READ and nothing about what `organizations.lifecycle_stage` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The lifecycle stage to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     */
    customersLifecycleStagesUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.LifecycleStage>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `customer` to wording of their own changes what people READ and nothing about what `organizations.lifecycle_stage` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The lifecycle stage to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LifecycleStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersLifecycleStagesUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.LifecycleStage>;
    customersLifecycleStagesUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.LifecycleStage> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/lifecycle-stages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. A fresh install is seeded with prepayment, direct_debit, net_7, net_14, net_30, net_60, net_90, and the set seeds on first read too, so the page is never empty and `organizations.payment_terms` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} params.active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.PaymentTerm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersPaymentTermsList(params?: { active?: boolean }): Promise<{ filter?: { active?: boolean }; items?: Models.PaymentTerm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. A fresh install is seeded with prepayment, direct_debit, net_7, net_14, net_30, net_60, net_90, and the set seeds on first read too, so the page is never empty and `organizations.payment_terms` always has a value it may carry. The whole set comes back in one page in the tenant's own order — this route takes no limit/offset/order, so `page` describes the full set. Retired values are included; `?active=true` answers only the values on offer, `?active=false` only the retired ones. No other filter is taken.
     *
     * @param {boolean} active - true answers only the values still on offer (what a picker lists), false only the retired ones. Left out, every value comes back — a read never hides a retired value unless asked.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: boolean }; items?: Models.PaymentTerm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPaymentTermsList(active?: boolean): Promise<{ filter?: { active?: boolean }; items?: Models.PaymentTerm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersPaymentTermsList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<{ filter?: { active?: boolean }; items?: Models.PaymentTerm[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/customers/payment-terms';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Extends this tenant's payment terms set with a value of their own — the whole reason these four stopped being CHECK constraints. When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. The code is lowercase and becomes what `organizations.payment_terms` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} params.code - What `organizations.payment_terms` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {boolean} params.active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     */
    customersPaymentTermsCreate(params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string }): Promise<Models.PaymentTerm>;
    /**
     * Extends this tenant's payment terms set with a value of their own — the whole reason these four stopped being CHECK constraints. When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. The code is lowercase and becomes what `organizations.payment_terms` stores; it cannot be changed afterwards, because every record carrying it would be orphaned.
     *
     * @param {string} code - What `organizations.payment_terms` will store. Lowercase, starting with a letter; immutable afterwards.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {boolean} active - Whether pickers offer this value. Default true. An inactive value cannot be created as the default.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted in the same call.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending. Default 0.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPaymentTermsCreate(code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string): Promise<Models.PaymentTerm>;
    customersPaymentTermsCreate(
        paramsOrFirst: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (Tone)?, (string)?]    
    ): Promise<Models.PaymentTerm> {
        let params: { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, title: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                title: rest[0] as string,
                active: rest[1] as boolean,
                description: rest[2] as string,
                descriptions: rest[3] as Record<string, string>,
                isDefault: rest[4] as boolean,
                labels: rest[5] as Record<string, string>,
                position: rest[6] as number,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const code = params.code;
        const title = params.title;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/customers/payment-terms';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Takes a value out of the payment terms set. There is no foreign key behind `organizations.payment_terms` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} params.id - The payment term to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     */
    customersPaymentTermsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: string }>;
    /**
     * Takes a value out of the payment terms set. There is no foreign key behind `organizations.payment_terms` — one added to a table that starts empty fails the migration of every existing tenant — so this route IS the integrity: it refuses while any record still carries the code, and it refuses to empty the set. Retiring a value that is in use is therefore a two-step job: move the records onto another value first, then remove it.
     *
     * @param {string} id - The payment term to remove.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPaymentTermsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: string }>;
    customersPaymentTermsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: string }> {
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

        const apiPath = '/v1/customers/payment-terms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One value of the payment terms set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. Reading one value is the rare path: `GET /customers/payment-terms` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} params.id - The payment term to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     */
    customersPaymentTermsGet(params: { id: string }): Promise<Models.PaymentTerm>;
    /**
     * One value of the payment terms set, by its id — its code, its fallback title, the per-language `labels` an operator reads and the badge `tone` a client renders it with. When a company has to pay. A wholesaler who agrees net 45 with one customer used to need a release of this app to say so. Reading one value is the rare path: `GET /customers/payment-terms` answers the whole set in a single page, which is what a select needs.
     *
     * @param {string} id - The payment term to read. Note that records store the CODE, not this id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPaymentTermsGet(id: string): Promise<Models.PaymentTerm>;
    customersPaymentTermsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PaymentTerm> {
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

        const apiPath = '/v1/customers/payment-terms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `net_30` to wording of their own changes what people READ and nothing about what `organizations.payment_terms` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} params.id - The payment term to edit.
     * @param {boolean} params.active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} params.description - One line of help for whoever picks this value.
     * @param {Record<string, string>} params.descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} params.isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} params.labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} params.position - Where it sits in the set, ascending.
     * @param {string} params.title - The fallback name shown when no locale matches.
     * @param {Tone} params.tone - Semantic badge colour.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     */
    customersPaymentTermsUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string }): Promise<Models.PaymentTerm>;
    /**
     * Everything about a value except the value itself: its titles, its help text, its badge tone, its `position` in the select, and which one of the set is the default. The `code` is immutable, so no record carrying it is ever orphaned by an edit here — a merchant who retitles `net_30` to wording of their own changes what people READ and nothing about what `organizations.payment_terms` stores. Seeded values (`is_system`) are renameable like any other, and re-seeding leaves the rename alone.
     *
     * @param {string} id - The payment term to edit.
     * @param {boolean} active - False retires the value: records that carry it keep it, pickers stop offering it. Refused on the default — make another entry the default first.
     * @param {string} description - One line of help for whoever picks this value.
     * @param {Record<string, string>} descriptions - Localized descriptions, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `description`.
     * @param {boolean} isDefault - Promote this value; the previous default is demoted. Refused for an inactive value.
     * @param {Record<string, string>} labels - Localized titles, keyed by language tag ({ "en": …, "de": … }). Null when nobody translated this value — a client then falls back to `title`.
     * @param {number} position - Where it sits in the set, ascending.
     * @param {string} title - The fallback name shown when no locale matches.
     * @param {Tone} tone - Semantic badge colour.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentTerm>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersPaymentTermsUpdate(id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string): Promise<Models.PaymentTerm>;
    customersPaymentTermsUpdate(
        paramsOrFirst: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (Record<string, string>)?, (boolean)?, (Record<string, string>)?, (number)?, (string)?, (Tone)?, (string)?]    
    ): Promise<Models.PaymentTerm> {
        let params: { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, description?: string, descriptions?: Record<string, string>, isDefault?: boolean, labels?: Record<string, string>, position?: number, title?: string, tone?: Tone, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                description: rest[1] as string,
                descriptions: rest[2] as Record<string, string>,
                isDefault: rest[3] as boolean,
                labels: rest[4] as Record<string, string>,
                position: rest[5] as number,
                title: rest[6] as string,
                tone: rest[7] as Tone,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const description = params.description;
        const descriptions = params.descriptions;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const title = params.title;
        const tone = params.tone;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/payment-terms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tone !== 'undefined') {
            apiPayload['tone'] = tone;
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
     * Discovery for the vocabulary routes: every enum this app publishes, each as a name, a title and a description. The VALUES are deliberately left out — this is the call that says which vocabularies exist, and the detail route is the one that answers what is in them. Names: address-types, contact-event-kinds, contact-lifecycle-stages, contact-point-kinds, contact-statuses, credit-limit-modes, customer-groups, lead-sources, legal-forms, lifecycle-stages, locales, order-approval-modes, organization-statuses, payment-terms, permissions, registration-statuses, roles, rule-matches, segment-member-types, segment-sources, shipping-advice, shop-access. Fetch one with GET /customers/vocabularies/{name}; a client holding the qualified pair 'customers.<name>' builds that URL from the pair alone.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomersVocabularyIndex>}
     */
    customersVocabulariesList(): Promise<Models.CustomersVocabularyIndex> {

        const apiPath = '/v1/customers/vocabularies';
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
     * One vocabulary in full: every permitted value, each with its title, its description and the badge tone a client renders it with — enough to build a select without a second call. Two kinds of set, and 'source' says which one answered. 'schema' — the values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift; a value added to the constraint appears here even before anyone labels it, titled from its own key. 'table' — the values are the TENANT's own rows (payment terms, address types, lifecycle stages, activity types, roles), so they carry labels/descriptions per locale, is_system, is_default and active, and a merchant may add to them without a release of this app. A value the merchant retired (active: false) is not in 'values', which is what a picker offers; it is in 'inactive', in the same shape, so a screen still renders the title of a record that carries one from this one answer. 'tenant'/'defaults' are the two answers for a set the merchant configures but may not extend. Either way 'closed' is true: the set is exhaustive at this moment, so a value in neither 'values' nor 'inactive' is stale data rather than a missing label. Values come back in the order a select should offer them — lifecycle order for a status, the merchant's own position for a table. Names: address-types, contact-event-kinds, contact-lifecycle-stages, contact-point-kinds, contact-statuses, credit-limit-modes, customer-groups, lead-sources, legal-forms, lifecycle-stages, locales, order-approval-modes, organization-statuses, payment-terms, permissions, registration-statuses, roles, rule-matches, segment-member-types, segment-sources, shipping-advice, shop-access.
     *
     * @param {CustomersVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomersVocabulary>}
     */
    customersVocabulariesGet(params: { name: CustomersVocabulariesGetName }): Promise<Models.CustomersVocabulary>;
    /**
     * One vocabulary in full: every permitted value, each with its title, its description and the badge tone a client renders it with — enough to build a select without a second call. Two kinds of set, and 'source' says which one answered. 'schema' — the values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift; a value added to the constraint appears here even before anyone labels it, titled from its own key. 'table' — the values are the TENANT's own rows (payment terms, address types, lifecycle stages, activity types, roles), so they carry labels/descriptions per locale, is_system, is_default and active, and a merchant may add to them without a release of this app. A value the merchant retired (active: false) is not in 'values', which is what a picker offers; it is in 'inactive', in the same shape, so a screen still renders the title of a record that carries one from this one answer. 'tenant'/'defaults' are the two answers for a set the merchant configures but may not extend. Either way 'closed' is true: the set is exhaustive at this moment, so a value in neither 'values' nor 'inactive' is stale data rather than a missing label. Values come back in the order a select should offer them — lifecycle order for a status, the merchant's own position for a table. Names: address-types, contact-event-kinds, contact-lifecycle-stages, contact-point-kinds, contact-statuses, credit-limit-modes, customer-groups, lead-sources, legal-forms, lifecycle-stages, locales, order-approval-modes, organization-statuses, payment-terms, permissions, registration-statuses, roles, rule-matches, segment-member-types, segment-sources, shipping-advice, shop-access.
     *
     * @param {CustomersVocabulariesGetName} name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomersVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersVocabulariesGet(name: CustomersVocabulariesGetName): Promise<Models.CustomersVocabulary>;
    customersVocabulariesGet(
        paramsOrFirst: { name: CustomersVocabulariesGetName } | CustomersVocabulariesGetName    
    ): Promise<Models.CustomersVocabulary> {
        let params: { name: CustomersVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: CustomersVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as CustomersVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/customers/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
