import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PageSite } from '../enums/page-site';
import { Site } from '../enums/site';
import { PageStatus } from '../enums/page-status';
import { Deleted } from '../enums/deleted';
import { PagesSeedMode } from '../enums/pages-seed-mode';
import { PagesVocabulariesGetName } from '../enums/pages-vocabularies-get-name';

export class Pages {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The pool an editor picks a reusable block from. A library item is ONE block subtree that many pages share BY REFERENCE — edit the item and every page using it changes — which is what separates it from a template, the other reusable thing here, which copies instead and is at `GET /pages/templates`. So the two filters are the two questions the picker asks: `bundles` narrows to the block types that fit the field being filled, `text` matches the label a person gave the item.
     *
     * @param {number} params.limit - Page size (default 24, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.bundles - Comma-separated block types; an item matching any of them is returned. Note the plural — `?bundle=` (singular) is not read by this route and is ignored. Empty means no filter.
     * @param {string} params.text - Case-insensitive substring search over the item label. Runs in the query, so `page.total` counts the matches. Empty means no search.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundles?: string; deleted_at?: null; text?: string; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesLibraryList(params?: { limit?: number, offset?: number, order?: string, bundles?: string, text?: string }): Promise<{ filter?: { bundles?: string; deleted_at?: null; text?: string; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The pool an editor picks a reusable block from. A library item is ONE block subtree that many pages share BY REFERENCE — edit the item and every page using it changes — which is what separates it from a template, the other reusable thing here, which copies instead and is at `GET /pages/templates`. So the two filters are the two questions the picker asks: `bundles` narrows to the block types that fit the field being filled, `text` matches the label a person gave the item.
     *
     * @param {number} limit - Page size (default 24, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} bundles - Comma-separated block types; an item matching any of them is returned. Note the plural — `?bundle=` (singular) is not read by this route and is ignored. Empty means no filter.
     * @param {string} text - Case-insensitive substring search over the item label. Runs in the query, so `page.total` counts the matches. Empty means no search.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundles?: string; deleted_at?: null; text?: string; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesLibraryList(limit?: number, offset?: number, order?: string, bundles?: string, text?: string): Promise<{ filter?: { bundles?: string; deleted_at?: null; text?: string; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesLibraryList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, bundles?: string, text?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: { bundles?: string; deleted_at?: null; text?: string; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, bundles?: string, text?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, bundles?: string, text?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                bundles: rest[2] as string,
                text: rest[3] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const bundles = params.bundles;
        const text = params.text;


        const apiPath = '/v1/pages/library';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "bundles", bundles);
        Client.appendQuery(uri, "text", text);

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
     * Retires a reusable block. It leaves the picker and every list, but the blocks pointing at it keep their `library_item_id` — the FK's `set null` belongs to a hard delete, and this writes a tombstone. Delivery then skips the expansion for a struck item rather than failing on it, so a page that used it falls back to the block content stored in its own published revision: nothing breaks, but the pages quietly stop tracking each other. Nothing here tells you which pages those are, so establish that before striking it.
     *
     * @param {string} params.id - The library item id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesLibraryDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Retires a reusable block. It leaves the picker and every list, but the blocks pointing at it keep their `library_item_id` — the FK's `set null` belongs to a hard delete, and this writes a tombstone. Delivery then skips the expansion for a struck item rather than failing on it, so a page that used it falls back to the block content stored in its own published revision: nothing breaks, but the pages quietly stop tracking each other. Nothing here tells you which pages those are, so establish that before striking it.
     *
     * @param {string} id - The library item id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesLibraryDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesLibraryDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/pages/library/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The stored subtree behind one reusable block, so a picker can preview what dropping it into a page would produce. Because delivery expands the reference against THIS row at read time, what comes back is also what every page already using the item is currently rendering — which makes this the call to make before editing one.
     *
     * @param {string} params.id - The library item id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     */
    pagesLibraryGet(params: { id: string }): Promise<Models.LibraryItem>;
    /**
     * The stored subtree behind one reusable block, so a picker can preview what dropping it into a page would produce. Because delivery expands the reference against THIS row at read time, what comes back is also what every page already using the item is currently rendering — which makes this the call to make before editing one.
     *
     * @param {string} id - The library item id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesLibraryGet(id: string): Promise<Models.LibraryItem>;
    pagesLibraryGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.LibraryItem> {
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

        const apiPath = '/v1/pages/library/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The one write in this app whose blast radius is not a single page. Delivery expands a library reference against this row every time it serves, so replacing `tree` re-renders every page that points at the item — published ones included — without any of them being edited, republished or even touched. Nothing warns you first and no revision records it, because the pages did not change; the item did. Changing `label` or `bundle` only moves the item around the picker. Detaching one page from the item, so it keeps a copy of its own, is an editor mutation and not this route.
     *
     * @param {string} params.id - The library item id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.bundle - The block type this item instantiates. Changing it moves the item to a different part of the picker.
     * @param {string} params.label - What the item is called in the picker.
     * @param {object} params.metadata - The item's own bag, replaced wholesale. This route is the only way to write it — the library item itself is made by the `make_reusable` editor step, which writes none — so an importer creates the item and then names it here.
     * @param {object} params.tree - A block and its whole subtree, serialized. Produced by the editor when a selection is made reusable or saved as a template, and instantiated back into real blocks when one is inserted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     */
    pagesLibraryUpdate(params: { id: string, actor?: { id: string; name?: string }, bundle?: string, label?: string, metadata?: object, tree?: object, idempotencyKey?: string }): Promise<Models.LibraryItem>;
    /**
     * The one write in this app whose blast radius is not a single page. Delivery expands a library reference against this row every time it serves, so replacing `tree` re-renders every page that points at the item — published ones included — without any of them being edited, republished or even touched. Nothing warns you first and no revision records it, because the pages did not change; the item did. Changing `label` or `bundle` only moves the item around the picker. Detaching one page from the item, so it keeps a copy of its own, is an editor mutation and not this route.
     *
     * @param {string} id - The library item id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} bundle - The block type this item instantiates. Changing it moves the item to a different part of the picker.
     * @param {string} label - What the item is called in the picker.
     * @param {object} metadata - The item's own bag, replaced wholesale. This route is the only way to write it — the library item itself is made by the `make_reusable` editor step, which writes none — so an importer creates the item and then names it here.
     * @param {object} tree - A block and its whole subtree, serialized. Produced by the editor when a selection is made reusable or saved as a template, and instantiated back into real blocks when one is inserted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesLibraryUpdate(id: string, actor?: { id: string; name?: string }, bundle?: string, label?: string, metadata?: object, tree?: object, idempotencyKey?: string): Promise<Models.LibraryItem>;
    pagesLibraryUpdate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, bundle?: string, label?: string, metadata?: object, tree?: object, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (object)?, (object)?, (string)?]    
    ): Promise<Models.LibraryItem> {
        let params: { id: string, actor?: { id: string; name?: string }, bundle?: string, label?: string, metadata?: object, tree?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, bundle?: string, label?: string, metadata?: object, tree?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                bundle: rest[1] as string,
                label: rest[2] as string,
                metadata: rest[3] as object,
                tree: rest[4] as object,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const bundle = params.bundle;
        const label = params.label;
        const metadata = params.metadata;
        const tree = params.tree;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/library/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof bundle !== 'undefined') {
            apiPayload['bundle'] = bundle;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof tree !== 'undefined') {
            apiPayload['tree'] = Client.toWireKeys(tree, {"fragmentName":{"wire":"fragment_name","children":null},"propsI18n":{"wire":"props_i18n","children":null}});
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
     * The management view of the menus a tenant keeps — `main`, `footer`, `account` and whatever else the theme asks for, each with the key it is looked up by. This route reads no filter at all — a `?menu_key=` is ignored, which the empty `filter` echo shows — so fetch a page and pick, or address one by id.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {PageSite} params.site - The site whose menus are listed: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.Menu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesMenusList(params?: { limit?: number, offset?: number, order?: string, site?: PageSite }): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.Menu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The management view of the menus a tenant keeps — `main`, `footer`, `account` and whatever else the theme asks for, each with the key it is looked up by. This route reads no filter at all — a `?menu_key=` is ignored, which the empty `filter` echo shows — so fetch a page and pick, or address one by id.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {PageSite} site - The site whose menus are listed: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.Menu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesMenusList(limit?: number, offset?: number, order?: string, site?: PageSite): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.Menu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesMenusList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, site?: PageSite } | number,
        ...rest: [(number)?, (string)?, (PageSite)?]    
    ): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.Menu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, site?: PageSite };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                site: rest[2] as PageSite            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const site = params.site;


        const apiPath = '/v1/pages/menus';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "site", site);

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
     * Writes a menu by its KEY rather than by its id, which is what makes theme seeding safe to repeat: a key the tenant already has has its label and items replaced in place, a key it does not have is created. `items` is replaced wholesale and never merged, so sending an empty list empties the navigation. One caveat worth reading before you rely on the idempotence: the key's uniqueness is this route's doing and not the database's — `menu_key` carries an index but no unique constraint — so a duplicate key created any other way leaves this route updating whichever row it finds first.
     *
     * @param {string} params.label - What this menu is called for the people who edit it. Required on a create; an update keeps the label it had when this is left out.
     * @param {string} params.menuKey - The stable slot the theme asks for this menu by. Idempotency is keyed on it: sending an existing key replaces that menu instead of creating a second one.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {Models.PageMenuItem[]} params.items - The ordered navigation tree. Replaces the stored one completely. A menu of the `sales-portal` site takes typed items only: `{ type: "builtin", key, label?, hidden? }` for a screen the portal ships, `{ type: "page", pageId, label?, hidden? }` for a portal page, `{ type: "link", url, label, hidden? }` for an https address, each with an optional `id`, `icon` and one level of `children`. A label is a text or texts by language (`{ "de": "Heute", "en": "Today" }`).
     * @param {PageSite} params.site - The site the menu belongs to: `shop` (the default) or `sales-portal`. The key is unique per site.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     */
    pagesMenusUpsert(params: { label: string, menuKey: string, actor?: { id: string; name?: string }, items?: Models.PageMenuItem[], site?: PageSite, idempotencyKey?: string }): Promise<Models.Menu>;
    /**
     * Writes a menu by its KEY rather than by its id, which is what makes theme seeding safe to repeat: a key the tenant already has has its label and items replaced in place, a key it does not have is created. `items` is replaced wholesale and never merged, so sending an empty list empties the navigation. One caveat worth reading before you rely on the idempotence: the key's uniqueness is this route's doing and not the database's — `menu_key` carries an index but no unique constraint — so a duplicate key created any other way leaves this route updating whichever row it finds first.
     *
     * @param {string} label - What this menu is called for the people who edit it. Required on a create; an update keeps the label it had when this is left out.
     * @param {string} menuKey - The stable slot the theme asks for this menu by. Idempotency is keyed on it: sending an existing key replaces that menu instead of creating a second one.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {Models.PageMenuItem[]} items - The ordered navigation tree. Replaces the stored one completely. A menu of the `sales-portal` site takes typed items only: `{ type: "builtin", key, label?, hidden? }` for a screen the portal ships, `{ type: "page", pageId, label?, hidden? }` for a portal page, `{ type: "link", url, label, hidden? }` for an https address, each with an optional `id`, `icon` and one level of `children`. A label is a text or texts by language (`{ "de": "Heute", "en": "Today" }`).
     * @param {PageSite} site - The site the menu belongs to: `shop` (the default) or `sales-portal`. The key is unique per site.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesMenusUpsert(label: string, menuKey: string, actor?: { id: string; name?: string }, items?: Models.PageMenuItem[], site?: PageSite, idempotencyKey?: string): Promise<Models.Menu>;
    pagesMenusUpsert(
        paramsOrFirst: { label: string, menuKey: string, actor?: { id: string; name?: string }, items?: Models.PageMenuItem[], site?: PageSite, idempotencyKey?: string } | string,
        ...rest: [(string)?, ({ id: string; name?: string })?, (Models.PageMenuItem[])?, (PageSite)?, (string)?]    
    ): Promise<Models.Menu> {
        let params: { label: string, menuKey: string, actor?: { id: string; name?: string }, items?: Models.PageMenuItem[], site?: PageSite, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { label: string, menuKey: string, actor?: { id: string; name?: string }, items?: Models.PageMenuItem[], site?: PageSite, idempotencyKey?: string };
        } else {
            params = {
                label: paramsOrFirst as string,
                menuKey: rest[0] as string,
                actor: rest[1] as { id: string; name?: string },
                items: rest[2] as Models.PageMenuItem[],
                site: rest[3] as PageSite,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const label = params.label;
        const menuKey = params.menuKey;
        const actor = params.actor;
        const items = params.items;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof label === 'undefined') {
            throw new RevenexxException('Missing required parameter: "label"');
        }
        if (typeof menuKey === 'undefined') {
            throw new RevenexxException('Missing required parameter: "menuKey"');
        }

        const apiPath = '/v1/pages/menus';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = items;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof menuKey !== 'undefined') {
            apiPayload['menuKey'] = menuKey;
        }
        if (typeof site !== 'undefined') {
            apiPayload['site'] = site;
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
     * Writes the tombstone. The menu drops out of the management list and out of `GET /pages/delivery/menus` in the same moment, so a theme that reads its key gets nothing back and renders nothing — there is no fallback and no error a storefront could act on. The key is free immediately, which means re-seeding the theme is the way back. Check what reads the key before striking it.
     *
     * @param {string} params.id - The menu row id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesMenusDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Writes the tombstone. The menu drops out of the management list and out of `GET /pages/delivery/menus` in the same moment, so a theme that reads its key gets nothing back and renders nothing — there is no fallback and no error a storefront could act on. The key is free immediately, which means re-seeding the theme is the way back. Check what reads the key before striking it.
     *
     * @param {string} id - The menu row id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesMenusDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesMenusDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/pages/menus/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One menu and its whole item tree — the ordered links a theme renders as its header, footer or account navigation. `items` is nested, not one level, so this is the entire navigation for that key in a single read. Addressed by ROW ID here; the key a theme knows it by is `menu_key` on the body, and the route that works by key is the upsert.
     *
     * @param {string} params.id - The menu row id — not the menu key.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     */
    pagesMenusGet(params: { id: string }): Promise<Models.Menu>;
    /**
     * One menu and its whole item tree — the ordered links a theme renders as its header, footer or account navigation. `items` is nested, not one level, so this is the entire navigation for that key in a single read. Addressed by ROW ID here; the key a theme knows it by is `menu_key` on the body, and the route that works by key is the upsert.
     *
     * @param {string} id - The menu row id — not the menu key.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesMenusGet(id: string): Promise<Models.Menu>;
    pagesMenusGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Menu> {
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

        const apiPath = '/v1/pages/menus/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same write as the upsert, for a caller that already holds the row id — use this when editing a menu a person picked from a list, and the upsert when reconciling a theme's defaults. `menu_key` is deliberately not editable here: the key is the handle every theme reads the menu by, so changing it would empty whatever is rendering that key without anything reporting an error. The menu as `GET /pages/menus/{id}` answered it may be sent back whole: `menu_key` and the other fields of the read are dropped when they repeat the record and refused with 400 when they say something else (`store_owned_field` for `id` and `tenant_id`, `read_only_field` for the rest), and a body that changes nothing is answered with the menu. Any other key is refused with 400 `unknown_field`.
     *
     * @param {string} params.id - The menu row id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.createdAt - When the menu was created, as the read answered it. Dropped when it is the same instant, however it is spelled; any other is refused with 400 `read_only_field`.
     * @param {string} params.createdBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is who created the menu.
     * @param {string} params.deletedAt - The tombstone, as the read answered it — `null` on a live menu, and dropped as such. A value is refused with 400 `read_only_field`: a menu goes to the trash through DELETE.
     * @param {string} params.idBody - The menu id, as the read answered it. Dropped when it is the id in the path; any other id is refused with 400 `store_owned_field`.
     * @param {Models.PageMenuItem[]} params.items - The ordered navigation tree. Replaces the stored one completely.
     * @param {string} params.label - What this menu is called for the people who edit it.
     * @param {string} params.menuKey - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the key is the handle a theme reads the menu by; the upsert by key is where a key is chosen.
     * @param {object} params.metadata - The menu's own bag, replaced wholesale; `null`, as the read answers a menu without one, clears it. This route is the only way to write it — the upsert reads `menuKey`, `label` and `items` and nothing else — so a caller that seeds a menu by key names its metadata here afterwards.
     * @param {string} params.purgeAt - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is when a menu in the trash is deleted for good, set by the delete and the nightly purge.
     * @param {string} params.purgeBlockedReason - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is why the nightly purge could not delete a menu in the trash.
     * @param {string} params.tenantId - The tenant. A read no longer answers it; a body that still carries it has it dropped when it is the menu's own, and any other is refused with 400 `store_owned_field`.
     * @param {string} params.updatedAt - When the record last changed, as the read answered it. Always dropped: the change time is stamped by every write, and a cached read carries an older one.
     * @param {Site} params.site - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — a menu stays in the site it was created in.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     */
    pagesMenusUpdate(params: { id: string, actor?: { id: string; name?: string }, createdAt?: string, createdBy?: string, deletedAt?: string, idBody?: string, items?: Models.PageMenuItem[], label?: string, menuKey?: string, metadata?: object, purgeAt?: string, purgeBlockedReason?: string, tenantId?: string, updatedAt?: string, site?: Site, idempotencyKey?: string }): Promise<Models.Menu>;
    /**
     * The same write as the upsert, for a caller that already holds the row id — use this when editing a menu a person picked from a list, and the upsert when reconciling a theme's defaults. `menu_key` is deliberately not editable here: the key is the handle every theme reads the menu by, so changing it would empty whatever is rendering that key without anything reporting an error. The menu as `GET /pages/menus/{id}` answered it may be sent back whole: `menu_key` and the other fields of the read are dropped when they repeat the record and refused with 400 when they say something else (`store_owned_field` for `id` and `tenant_id`, `read_only_field` for the rest), and a body that changes nothing is answered with the menu. Any other key is refused with 400 `unknown_field`.
     *
     * @param {string} id - The menu row id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} createdAt - When the menu was created, as the read answered it. Dropped when it is the same instant, however it is spelled; any other is refused with 400 `read_only_field`.
     * @param {string} createdBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is who created the menu.
     * @param {string} deletedAt - The tombstone, as the read answered it — `null` on a live menu, and dropped as such. A value is refused with 400 `read_only_field`: a menu goes to the trash through DELETE.
     * @param {string} idBody - The menu id, as the read answered it. Dropped when it is the id in the path; any other id is refused with 400 `store_owned_field`.
     * @param {Models.PageMenuItem[]} items - The ordered navigation tree. Replaces the stored one completely.
     * @param {string} label - What this menu is called for the people who edit it.
     * @param {string} menuKey - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the key is the handle a theme reads the menu by; the upsert by key is where a key is chosen.
     * @param {object} metadata - The menu's own bag, replaced wholesale; `null`, as the read answers a menu without one, clears it. This route is the only way to write it — the upsert reads `menuKey`, `label` and `items` and nothing else — so a caller that seeds a menu by key names its metadata here afterwards.
     * @param {string} purgeAt - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is when a menu in the trash is deleted for good, set by the delete and the nightly purge.
     * @param {string} purgeBlockedReason - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is why the nightly purge could not delete a menu in the trash.
     * @param {string} tenantId - The tenant. A read no longer answers it; a body that still carries it has it dropped when it is the menu's own, and any other is refused with 400 `store_owned_field`.
     * @param {string} updatedAt - When the record last changed, as the read answered it. Always dropped: the change time is stamped by every write, and a cached read carries an older one.
     * @param {Site} site - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — a menu stays in the site it was created in.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Menu>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesMenusUpdate(id: string, actor?: { id: string; name?: string }, createdAt?: string, createdBy?: string, deletedAt?: string, idBody?: string, items?: Models.PageMenuItem[], label?: string, menuKey?: string, metadata?: object, purgeAt?: string, purgeBlockedReason?: string, tenantId?: string, updatedAt?: string, site?: Site, idempotencyKey?: string): Promise<Models.Menu>;
    pagesMenusUpdate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, createdAt?: string, createdBy?: string, deletedAt?: string, idBody?: string, items?: Models.PageMenuItem[], label?: string, menuKey?: string, metadata?: object, purgeAt?: string, purgeBlockedReason?: string, tenantId?: string, updatedAt?: string, site?: Site, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (string)?, (string)?, (Models.PageMenuItem[])?, (string)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (Site)?, (string)?]    
    ): Promise<Models.Menu> {
        let params: { id: string, actor?: { id: string; name?: string }, createdAt?: string, createdBy?: string, deletedAt?: string, idBody?: string, items?: Models.PageMenuItem[], label?: string, menuKey?: string, metadata?: object, purgeAt?: string, purgeBlockedReason?: string, tenantId?: string, updatedAt?: string, site?: Site, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, createdAt?: string, createdBy?: string, deletedAt?: string, idBody?: string, items?: Models.PageMenuItem[], label?: string, menuKey?: string, metadata?: object, purgeAt?: string, purgeBlockedReason?: string, tenantId?: string, updatedAt?: string, site?: Site, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                createdAt: rest[1] as string,
                createdBy: rest[2] as string,
                deletedAt: rest[3] as string,
                idBody: rest[4] as string,
                items: rest[5] as Models.PageMenuItem[],
                label: rest[6] as string,
                menuKey: rest[7] as string,
                metadata: rest[8] as object,
                purgeAt: rest[9] as string,
                purgeBlockedReason: rest[10] as string,
                tenantId: rest[11] as string,
                updatedAt: rest[12] as string,
                site: rest[13] as Site,
                idempotencyKey: rest[14] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const createdAt = params.createdAt;
        const createdBy = params.createdBy;
        const deletedAt = params.deletedAt;
        const idBody = params.idBody;
        const items = params.items;
        const label = params.label;
        const menuKey = params.menuKey;
        const metadata = params.metadata;
        const purgeAt = params.purgeAt;
        const purgeBlockedReason = params.purgeBlockedReason;
        const tenantId = params.tenantId;
        const updatedAt = params.updatedAt;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/menus/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof createdBy !== 'undefined') {
            apiPayload['created_by'] = createdBy;
        }
        if (typeof deletedAt !== 'undefined') {
            apiPayload['deleted_at'] = deletedAt;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = items;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof menuKey !== 'undefined') {
            apiPayload['menu_key'] = menuKey;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof purgeAt !== 'undefined') {
            apiPayload['purge_at'] = purgeAt;
        }
        if (typeof purgeBlockedReason !== 'undefined') {
            apiPayload['purge_blocked_reason'] = purgeBlockedReason;
        }
        if (typeof site !== 'undefined') {
            apiPayload['site'] = site;
        }
        if (typeof tenantId !== 'undefined') {
            apiPayload['tenant_id'] = tenantId;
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
     * The EDITORIAL index — every live page of the tenant, whatever its status, newest change first. This is the list the Cockpit shows a person: drafts and archived pages are in it, and a row here says nothing about whether a visitor can see the page, because a published status without a published revision still delivers nothing. A storefront wants `GET /pages/delivery/pages` instead, which answers only what is actually servable. Soft-deleted pages are not returned unless `?deleted=only` asks for the trash instead: then ONLY soft-deleted pages come back, most recently deleted first, each carrying its `deleted_at`, and `POST /pages/pages/{id}/restore` brings one back. The two collections never mix in one answer.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.bundle - Exact page type. The value set belongs to the active theme, so this app constrains it to a non-empty string and nothing more.
     * @param {PageStatus} params.status - Exact lifecycle status.
     * @param {string} params.q - Case-insensitive substring search over the page title and the slug: a page matches when either holds it. `%`, `_` and a backslash match themselves; an asterisk matches any one character, itself included. Runs in the query, so `page.total` counts the matches. Empty means no search.
     * @param {Deleted} params.deleted - Send `only` for the trash: soft-deleted pages instead of live ones, default order `deleted_at.desc`. Every other filter, the search and `order` apply as on the live list. Any other value is refused with 400.
     * @param {PageSite} params.site - The site whose pages are listed: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; deleted?: 'only'; deleted_at?: null; q?: string; site?: 'shop' | 'sales-portal'; status?: 'draft' | 'published' | 'archived'; [key: string]: any }; items?: Models.Page[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesPagesList(params?: { limit?: number, offset?: number, order?: string, bundle?: string, status?: PageStatus, q?: string, deleted?: Deleted, site?: PageSite }): Promise<{ filter?: { bundle?: string; deleted?: 'only'; deleted_at?: null; q?: string; site?: 'shop' | 'sales-portal'; status?: 'draft' | 'published' | 'archived'; [key: string]: any }; items?: Models.Page[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The EDITORIAL index — every live page of the tenant, whatever its status, newest change first. This is the list the Cockpit shows a person: drafts and archived pages are in it, and a row here says nothing about whether a visitor can see the page, because a published status without a published revision still delivers nothing. A storefront wants `GET /pages/delivery/pages` instead, which answers only what is actually servable. Soft-deleted pages are not returned unless `?deleted=only` asks for the trash instead: then ONLY soft-deleted pages come back, most recently deleted first, each carrying its `deleted_at`, and `POST /pages/pages/{id}/restore` brings one back. The two collections never mix in one answer.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} bundle - Exact page type. The value set belongs to the active theme, so this app constrains it to a non-empty string and nothing more.
     * @param {PageStatus} status - Exact lifecycle status.
     * @param {string} q - Case-insensitive substring search over the page title and the slug: a page matches when either holds it. `%`, `_` and a backslash match themselves; an asterisk matches any one character, itself included. Runs in the query, so `page.total` counts the matches. Empty means no search.
     * @param {Deleted} deleted - Send `only` for the trash: soft-deleted pages instead of live ones, default order `deleted_at.desc`. Every other filter, the search and `order` apply as on the live list. Any other value is refused with 400.
     * @param {PageSite} site - The site whose pages are listed: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; deleted?: 'only'; deleted_at?: null; q?: string; site?: 'shop' | 'sales-portal'; status?: 'draft' | 'published' | 'archived'; [key: string]: any }; items?: Models.Page[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesList(limit?: number, offset?: number, order?: string, bundle?: string, status?: PageStatus, q?: string, deleted?: Deleted, site?: PageSite): Promise<{ filter?: { bundle?: string; deleted?: 'only'; deleted_at?: null; q?: string; site?: 'shop' | 'sales-portal'; status?: 'draft' | 'published' | 'archived'; [key: string]: any }; items?: Models.Page[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesPagesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, bundle?: string, status?: PageStatus, q?: string, deleted?: Deleted, site?: PageSite } | number,
        ...rest: [(number)?, (string)?, (string)?, (PageStatus)?, (string)?, (Deleted)?, (PageSite)?]    
    ): Promise<{ filter?: { bundle?: string; deleted?: 'only'; deleted_at?: null; q?: string; site?: 'shop' | 'sales-portal'; status?: 'draft' | 'published' | 'archived'; [key: string]: any }; items?: Models.Page[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, bundle?: string, status?: PageStatus, q?: string, deleted?: Deleted, site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, bundle?: string, status?: PageStatus, q?: string, deleted?: Deleted, site?: PageSite };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                bundle: rest[2] as string,
                status: rest[3] as PageStatus,
                q: rest[4] as string,
                deleted: rest[5] as Deleted,
                site: rest[6] as PageSite            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const bundle = params.bundle;
        const status = params.status;
        const q = params.q;
        const deleted = params.deleted;
        const site = params.site;


        const apiPath = '/v1/pages/pages';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "bundle", bundle);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "deleted", deleted);
        Client.appendQuery(uri, "site", site);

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
     * Writes two rows, not one: the page itself and the translation row for its source language, so a page is never without the language it was authored in and `GET /pages/delivery/page?slug=` can match a localized URL from the first moment. Everything the caller leaves out comes from the tenant's settings, not from a literal in this app: `bundle` from default_page_bundle, `sourceLanguage` from default_source_language (resolved for the request's market), and the status of both the page and its source translation from default_page_status (draft | published).
     *
     * @param {string} params.title - What the page is called, in its source language. Shown in the editorial list and searched by `?q=`.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.bundle - The page type. Omit to take the default_page_bundle setting.
     * @param {object} params.hostOptions - Page-level blökkli display options as a flat `option key → value` map. Theme-defined; usually left out and set later from the editor.
     * @param {object} params.meta - The page's metadata bag (SEO and social fields). Stored and handed back untouched — this app reads no key of it, so the theme decides what goes in.
     * @param {string} params.route - The storefront route the page is served at, when it is not served at its own slug — `/` for the home. Omit or send null for a page served at its slug. A path starting with `/`, without spaces, `?` or `#`; anything else is refused with 400.
     * @param {string} params.slug - The path segment the storefront routes it under, without a leading slash. Unique per tenant among live pages; omit or send null for a page reached only by id. Nothing here derives one from the title.
     * @param {string} params.sourceLanguage - The language you are authoring in, and the fallback for every later translation. Omit to take the default_source_language setting for the request market.
     * @param {string} params.templateId - Start from a template instead of an empty page: its blocks become the page's blocks, with new ids, in the template's `field_name` (or `content` when it has none), and the page takes the template's `page_bundle` as its type. Nothing is published — the page starts at default_page_status like any other. `GET /pages/templates?page_bundle=` lists the templates for a type, and `is_page_default` marks the one to offer first. Omit or send null for an empty page — the starting point of the type is a suggestion for the dialog and is not applied by itself.
     * @param {PageSite} params.site - The site the page belongs to: `shop` (the default) or `sales-portal`. Fixed from now on — slug and route are unique within it, and only its own delivery reads answer the page.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     */
    pagesPagesCreate(params: { title: string, actor?: { id: string; name?: string }, bundle?: string, hostOptions?: object, meta?: object, route?: string, slug?: string, sourceLanguage?: string, templateId?: string, site?: PageSite, idempotencyKey?: string }): Promise<Models.Page>;
    /**
     * Writes two rows, not one: the page itself and the translation row for its source language, so a page is never without the language it was authored in and `GET /pages/delivery/page?slug=` can match a localized URL from the first moment. Everything the caller leaves out comes from the tenant's settings, not from a literal in this app: `bundle` from default_page_bundle, `sourceLanguage` from default_source_language (resolved for the request's market), and the status of both the page and its source translation from default_page_status (draft | published).
     *
     * @param {string} title - What the page is called, in its source language. Shown in the editorial list and searched by `?q=`.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} bundle - The page type. Omit to take the default_page_bundle setting.
     * @param {object} hostOptions - Page-level blökkli display options as a flat `option key → value` map. Theme-defined; usually left out and set later from the editor.
     * @param {object} meta - The page's metadata bag (SEO and social fields). Stored and handed back untouched — this app reads no key of it, so the theme decides what goes in.
     * @param {string} route - The storefront route the page is served at, when it is not served at its own slug — `/` for the home. Omit or send null for a page served at its slug. A path starting with `/`, without spaces, `?` or `#`; anything else is refused with 400.
     * @param {string} slug - The path segment the storefront routes it under, without a leading slash. Unique per tenant among live pages; omit or send null for a page reached only by id. Nothing here derives one from the title.
     * @param {string} sourceLanguage - The language you are authoring in, and the fallback for every later translation. Omit to take the default_source_language setting for the request market.
     * @param {string} templateId - Start from a template instead of an empty page: its blocks become the page's blocks, with new ids, in the template's `field_name` (or `content` when it has none), and the page takes the template's `page_bundle` as its type. Nothing is published — the page starts at default_page_status like any other. `GET /pages/templates?page_bundle=` lists the templates for a type, and `is_page_default` marks the one to offer first. Omit or send null for an empty page — the starting point of the type is a suggestion for the dialog and is not applied by itself.
     * @param {PageSite} site - The site the page belongs to: `shop` (the default) or `sales-portal`. Fixed from now on — slug and route are unique within it, and only its own delivery reads answer the page.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesCreate(title: string, actor?: { id: string; name?: string }, bundle?: string, hostOptions?: object, meta?: object, route?: string, slug?: string, sourceLanguage?: string, templateId?: string, site?: PageSite, idempotencyKey?: string): Promise<Models.Page>;
    pagesPagesCreate(
        paramsOrFirst: { title: string, actor?: { id: string; name?: string }, bundle?: string, hostOptions?: object, meta?: object, route?: string, slug?: string, sourceLanguage?: string, templateId?: string, site?: PageSite, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (object)?, (object)?, (string)?, (string)?, (string)?, (string)?, (PageSite)?, (string)?]    
    ): Promise<Models.Page> {
        let params: { title: string, actor?: { id: string; name?: string }, bundle?: string, hostOptions?: object, meta?: object, route?: string, slug?: string, sourceLanguage?: string, templateId?: string, site?: PageSite, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { title: string, actor?: { id: string; name?: string }, bundle?: string, hostOptions?: object, meta?: object, route?: string, slug?: string, sourceLanguage?: string, templateId?: string, site?: PageSite, idempotencyKey?: string };
        } else {
            params = {
                title: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                bundle: rest[1] as string,
                hostOptions: rest[2] as object,
                meta: rest[3] as object,
                route: rest[4] as string,
                slug: rest[5] as string,
                sourceLanguage: rest[6] as string,
                templateId: rest[7] as string,
                site: rest[8] as PageSite,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const title = params.title;
        const actor = params.actor;
        const bundle = params.bundle;
        const hostOptions = params.hostOptions;
        const meta = params.meta;
        const route = params.route;
        const slug = params.slug;
        const sourceLanguage = params.sourceLanguage;
        const templateId = params.templateId;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/pages/pages';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof bundle !== 'undefined') {
            apiPayload['bundle'] = bundle;
        }
        if (typeof hostOptions !== 'undefined') {
            apiPayload['hostOptions'] = hostOptions;
        }
        if (typeof meta !== 'undefined') {
            apiPayload['meta'] = meta;
        }
        if (typeof route !== 'undefined') {
            apiPayload['route'] = route;
        }
        if (typeof site !== 'undefined') {
            apiPayload['site'] = site;
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof sourceLanguage !== 'undefined') {
            apiPayload['sourceLanguage'] = sourceLanguage;
        }
        if (typeof templateId !== 'undefined') {
            apiPayload['templateId'] = templateId;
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
     * Every page type at least one live page has, with how many pages have it — what a type filter on the editorial list offers. The value set belongs to the active theme and is never published by this app, so this is the only place a client learns which types a tenant actually uses. A type whose last page was deleted is not listed. With `?deleted=only` the same answer is given over the trash. Sorted by type; `bundle` is the value `GET /pages/pages?bundle=` filters by.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {Deleted} params.deleted - Send `only` for the types in the trash instead of the live pages. Any other value is refused with 400.
     * @param {PageSite} params.site - The site whose page types are counted: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted?: 'only'; deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.PageBundleCount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesPagesBundles(params?: { limit?: number, offset?: number, deleted?: Deleted, site?: PageSite }): Promise<{ filter?: { deleted?: 'only'; deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.PageBundleCount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every page type at least one live page has, with how many pages have it — what a type filter on the editorial list offers. The value set belongs to the active theme and is never published by this app, so this is the only place a client learns which types a tenant actually uses. A type whose last page was deleted is not listed. With `?deleted=only` the same answer is given over the trash. Sorted by type; `bundle` is the value `GET /pages/pages?bundle=` filters by.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {Deleted} deleted - Send `only` for the types in the trash instead of the live pages. Any other value is refused with 400.
     * @param {PageSite} site - The site whose page types are counted: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted?: 'only'; deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.PageBundleCount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesBundles(limit?: number, offset?: number, deleted?: Deleted, site?: PageSite): Promise<{ filter?: { deleted?: 'only'; deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.PageBundleCount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesPagesBundles(
        paramsOrFirst?: { limit?: number, offset?: number, deleted?: Deleted, site?: PageSite } | number,
        ...rest: [(number)?, (Deleted)?, (PageSite)?]    
    ): Promise<{ filter?: { deleted?: 'only'; deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.PageBundleCount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, deleted?: Deleted, site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, deleted?: Deleted, site?: PageSite };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                deleted: rest[1] as Deleted,
                site: rest[2] as PageSite            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const deleted = params.deleted;
        const site = params.site;


        const apiPath = '/v1/pages/pages/bundles';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "deleted", deleted);
        Client.appendQuery(uri, "site", site);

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
     * A one-off repair for pages published before version 1.0.1. A publish then kept the status the page's own language was created with, so `GET /pages/delivery/pages` listed a live page's source language as `draft` with no `published_at`. A publish now marks it published; this route does the same for every live, published page whose source language is not, and creates the entry where a page has none. No other language is touched and nothing is published. Each changed page has its `updated_at` stamped, so a reader of the delivery list with `updated_since` picks the change up. A dry run — the default — writes nothing and answers what a real run would change; a second real run finds nothing to change.
     *
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {boolean} params.dryRun - True (the default) answers what would change and writes nothing. False writes it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublishSourceTranslationsResult>}
     */
    pagesPagesPublishSourceTranslations(params?: { actor?: { id: string; name?: string }, dryRun?: boolean, idempotencyKey?: string }): Promise<Models.PublishSourceTranslationsResult>;
    /**
     * A one-off repair for pages published before version 1.0.1. A publish then kept the status the page's own language was created with, so `GET /pages/delivery/pages` listed a live page's source language as `draft` with no `published_at`. A publish now marks it published; this route does the same for every live, published page whose source language is not, and creates the entry where a page has none. No other language is touched and nothing is published. Each changed page has its `updated_at` stamped, so a reader of the delivery list with `updated_since` picks the change up. A dry run — the default — writes nothing and answers what a real run would change; a second real run finds nothing to change.
     *
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {boolean} dryRun - True (the default) answers what would change and writes nothing. False writes it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublishSourceTranslationsResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesPublishSourceTranslations(actor?: { id: string; name?: string }, dryRun?: boolean, idempotencyKey?: string): Promise<Models.PublishSourceTranslationsResult>;
    pagesPagesPublishSourceTranslations(
        paramsOrFirst?: { actor?: { id: string; name?: string }, dryRun?: boolean, idempotencyKey?: string } | { id: string; name?: string },
        ...rest: [(boolean)?, (string)?]    
    ): Promise<Models.PublishSourceTranslationsResult> {
        let params: { actor?: { id: string; name?: string }, dryRun?: boolean, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('actor' in paramsOrFirst || 'dryRun' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { actor?: { id: string; name?: string }, dryRun?: boolean, idempotencyKey?: string };
        } else {
            params = {
                actor: paramsOrFirst as { id: string; name?: string },
                dryRun: rest[0] as boolean,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const actor = params.actor;
        const dryRun = params.dryRun;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/pages/pages/publish-source-translations';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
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
     * Deletes every page in the trash for good, longest deleted first and at most fifty per call. A page deleted for good takes everything that hangs off it — its translations, blocks, edit state and its log, revisions, comments and preview grants — and cannot be restored; each one is announced as `page.deleted`. Live pages are never touched. A page the data backend refuses to remove stays in the trash and is listed in `blocked` with the reason. POST again while `more` is true. The back office's right, never a buyer's.
     *
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTrashEmptyResult>}
     */
    pagesPagesTrashEmpty(params?: { actor?: { id: string; name?: string }, idempotencyKey?: string }): Promise<Models.PageTrashEmptyResult>;
    /**
     * Deletes every page in the trash for good, longest deleted first and at most fifty per call. A page deleted for good takes everything that hangs off it — its translations, blocks, edit state and its log, revisions, comments and preview grants — and cannot be restored; each one is announced as `page.deleted`. Live pages are never touched. A page the data backend refuses to remove stays in the trash and is listed in `blocked` with the reason. POST again while `more` is true. The back office's right, never a buyer's.
     *
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesTrashEmpty(actor?: { id: string; name?: string }, idempotencyKey?: string): Promise<Models.PageTrashEmptyResult>;
    pagesPagesTrashEmpty(
        paramsOrFirst?: { actor?: { id: string; name?: string }, idempotencyKey?: string } | { id: string; name?: string },
        ...rest: [(string)?]    
    ): Promise<Models.PageTrashEmptyResult> {
        let params: { actor?: { id: string; name?: string }, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('actor' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { actor?: { id: string; name?: string }, idempotencyKey?: string };
        } else {
            params = {
                actor: paramsOrFirst as { id: string; name?: string },
                idempotencyKey: rest[0] as string            
            };
        }
        
        const actor = params.actor;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/pages/pages/trash/empty';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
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
     * Writes a tombstone. The page leaves every list, every read and all delivery at once, and its slug is immediately free for another page — the unique index counts live rows only. Nothing is erased: the translations, blocks, edit state, revisions, comments and preview grants that hang off the page all keep their rows, because their `on delete cascade` belongs to a hard delete and this is not one. So a page comes back intact through `POST /pages/pages/{id}/restore`, and until then it is listed in the trash at `GET /pages/pages?deleted=only`; `POST /pages/pages/{id}/purge` or `POST /pages/pages/trash/empty` deletes it for good. Announced as `page.trashed`, with the page id as `topic_id`.
     *
     * @param {string} params.id - The page id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesPagesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Writes a tombstone. The page leaves every list, every read and all delivery at once, and its slug is immediately free for another page — the unique index counts live rows only. Nothing is erased: the translations, blocks, edit state, revisions, comments and preview grants that hang off the page all keep their rows, because their `on delete cascade` belongs to a hard delete and this is not one. So a page comes back intact through `POST /pages/pages/{id}/restore`, and until then it is listed in the trash at `GET /pages/pages?deleted=only`; `POST /pages/pages/{id}/purge` or `POST /pages/pages/trash/empty` deletes it for good. Announced as `page.trashed`, with the page id as `topic_id`.
     *
     * @param {string} id - The page id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesPagesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/pages/pages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One page RECORD: what it is called, where it routes, what type it is, which revision is live. Not its content — the blocks are not on this row and no expansion here returns them. The editor reads them with `GET /pages/editor/{page_id}/state`, a renderer with `GET /pages/delivery/page`. A soft-deleted page answers 404 exactly like one that never existed, so this is also the check for whether an id is still good.
     *
     * @param {string} params.id - The page id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     */
    pagesPagesGet(params: { id: string }): Promise<Models.Page>;
    /**
     * One page RECORD: what it is called, where it routes, what type it is, which revision is live. Not its content — the blocks are not on this row and no expansion here returns them. The editor reads them with `GET /pages/editor/{page_id}/state`, a renderer with `GET /pages/delivery/page`. A soft-deleted page answers 404 exactly like one that never existed, so this is also the check for whether an id is still good.
     *
     * @param {string} id - The page id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesGet(id: string): Promise<Models.Page>;
    pagesPagesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Page> {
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

        const apiPath = '/v1/pages/pages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Corrects the page RECORD — the six fields an editor changes without opening the visual editor, which are `title`, `slug`, `route`, `status`, `meta` and `bundle`, and no others. The page as `GET /pages/pages/{id}` answered it may be sent back whole with some of those changed: every other field of the read is dropped when it repeats the record and refused with 400 when it says something else (`store_owned_field` for `id` and `tenant_id`, `read_only_field` for the rest, `details.field` naming it), and a body that changes nothing is answered with the record and writes nothing. A key that is neither one of the six nor a field of the read is refused with 400 (`unknown_field`, naming the keys) and nothing is written — only `_actor` and `at`, which every write may carry, are accepted besides. The block tree is unreachable from here by design: content moves only through the editor's mutation log, so a caller cannot half-edit a page behind the undo history's back. Two consequences worth knowing before you call it: a slug and a route are each unique among live pages, so claiming one that is held answers 409; and a page becomes published only through `POST /pages/editor/{page_id}/publish`, which writes the revision delivery serves — writing `status: published` here onto a page that is not published is refused with 400, while a published page may be sent the status it already has. Setting a published page back to draft announces `page.unpublished`, and archiving a page announces `page.archived`.
     *
     * @param {string} params.id - The page id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string[]} params.analyzeIgnored - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — ignored findings change through the editor's `set_ignored_analyze` step.
     * @param {string} params.bundle - The page type. Changing it changes which template the theme renders.
     * @param {string} params.createdAt - When the page was created, as the read answered it. Dropped when it is the same instant, however it is spelled; any other is refused with 400 `read_only_field`.
     * @param {string} params.createdBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is who created the page.
     * @param {string} params.deletedAt - The tombstone, as the read answered it — `null` on a live page, and dropped as such. A value is refused with 400 `read_only_field`: a page goes to the trash through DELETE.
     * @param {object} params.hostOptions - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — display options change through the editor's `update_host_options` step.
     * @param {string} params.idBody - The page id, as the read answered it. Dropped when it is the id in the path; any other id is refused with 400 `store_owned_field`.
     * @param {object} params.meta - The page's metadata bag. Replaced wholesale, not merged.
     * @param {string} params.publishedRevisionId - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — only `POST /pages/editor/{page_id}/publish` moves the live revision.
     * @param {string} params.purgeAt - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is when a page in the trash is deleted for good, set by the delete and the nightly purge.
     * @param {string} params.purgeBlockedReason - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is why the nightly purge could not delete a page in the trash.
     * @param {string} params.route - The storefront route the page is served at — `/` makes it the home. A route another live page holds answers 409 naming that page; null or an empty string clears it, and the page is served at its slug again. A path starting with `/`, without spaces, `?` or `#`; anything else is refused with 400.
     * @param {string} params.searchText - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the database computes it from the title and the slug.
     * @param {string} params.slug - The path segment the storefront routes it under. Sending a slug another live page holds answers 409; sending null makes the page unreachable by path.
     * @param {string} params.sourceLanguage - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the language a page is authored in is chosen when it is created.
     * @param {PageStatus} params.status - The lifecycle status. `draft` and `archived` take a page off the storefront. `published` is refused unless the page already is published — only `POST /pages/editor/{page_id}/publish` makes a page published, because it writes the revision delivery serves.
     * @param {string} params.tenantId - The tenant. A read no longer answers it; a body that still carries it has it dropped when it is the page's own, and any other is refused with 400 `store_owned_field`.
     * @param {string} params.title - The page title in its source language.
     * @param {string} params.updatedAt - When the record last changed, as the read answered it. Always dropped: the change time is stamped by every write, and a cached read carries an older one.
     * @param {string} params.updatedBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is stamped from the person acting.
     * @param {Site} params.site - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — a page stays in the site it was created in.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     */
    pagesPagesUpdate(params: { id: string, actor?: { id: string; name?: string }, analyzeIgnored?: string[], bundle?: string, createdAt?: string, createdBy?: string, deletedAt?: string, hostOptions?: object, idBody?: string, meta?: object, publishedRevisionId?: string, purgeAt?: string, purgeBlockedReason?: string, route?: string, searchText?: string, slug?: string, sourceLanguage?: string, status?: PageStatus, tenantId?: string, title?: string, updatedAt?: string, updatedBy?: string, site?: Site, idempotencyKey?: string }): Promise<Models.Page>;
    /**
     * Corrects the page RECORD — the six fields an editor changes without opening the visual editor, which are `title`, `slug`, `route`, `status`, `meta` and `bundle`, and no others. The page as `GET /pages/pages/{id}` answered it may be sent back whole with some of those changed: every other field of the read is dropped when it repeats the record and refused with 400 when it says something else (`store_owned_field` for `id` and `tenant_id`, `read_only_field` for the rest, `details.field` naming it), and a body that changes nothing is answered with the record and writes nothing. A key that is neither one of the six nor a field of the read is refused with 400 (`unknown_field`, naming the keys) and nothing is written — only `_actor` and `at`, which every write may carry, are accepted besides. The block tree is unreachable from here by design: content moves only through the editor's mutation log, so a caller cannot half-edit a page behind the undo history's back. Two consequences worth knowing before you call it: a slug and a route are each unique among live pages, so claiming one that is held answers 409; and a page becomes published only through `POST /pages/editor/{page_id}/publish`, which writes the revision delivery serves — writing `status: published` here onto a page that is not published is refused with 400, while a published page may be sent the status it already has. Setting a published page back to draft announces `page.unpublished`, and archiving a page announces `page.archived`.
     *
     * @param {string} id - The page id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string[]} analyzeIgnored - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — ignored findings change through the editor's `set_ignored_analyze` step.
     * @param {string} bundle - The page type. Changing it changes which template the theme renders.
     * @param {string} createdAt - When the page was created, as the read answered it. Dropped when it is the same instant, however it is spelled; any other is refused with 400 `read_only_field`.
     * @param {string} createdBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is who created the page.
     * @param {string} deletedAt - The tombstone, as the read answered it — `null` on a live page, and dropped as such. A value is refused with 400 `read_only_field`: a page goes to the trash through DELETE.
     * @param {object} hostOptions - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — display options change through the editor's `update_host_options` step.
     * @param {string} idBody - The page id, as the read answered it. Dropped when it is the id in the path; any other id is refused with 400 `store_owned_field`.
     * @param {object} meta - The page's metadata bag. Replaced wholesale, not merged.
     * @param {string} publishedRevisionId - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — only `POST /pages/editor/{page_id}/publish` moves the live revision.
     * @param {string} purgeAt - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is when a page in the trash is deleted for good, set by the delete and the nightly purge.
     * @param {string} purgeBlockedReason - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is why the nightly purge could not delete a page in the trash.
     * @param {string} route - The storefront route the page is served at — `/` makes it the home. A route another live page holds answers 409 naming that page; null or an empty string clears it, and the page is served at its slug again. A path starting with `/`, without spaces, `?` or `#`; anything else is refused with 400.
     * @param {string} searchText - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the database computes it from the title and the slug.
     * @param {string} slug - The path segment the storefront routes it under. Sending a slug another live page holds answers 409; sending null makes the page unreachable by path.
     * @param {string} sourceLanguage - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — the language a page is authored in is chosen when it is created.
     * @param {PageStatus} status - The lifecycle status. `draft` and `archived` take a page off the storefront. `published` is refused unless the page already is published — only `POST /pages/editor/{page_id}/publish` makes a page published, because it writes the revision delivery serves.
     * @param {string} tenantId - The tenant. A read no longer answers it; a body that still carries it has it dropped when it is the page's own, and any other is refused with 400 `store_owned_field`.
     * @param {string} title - The page title in its source language.
     * @param {string} updatedAt - When the record last changed, as the read answered it. Always dropped: the change time is stamped by every write, and a cached read carries an older one.
     * @param {string} updatedBy - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — it is stamped from the person acting.
     * @param {Site} site - As the read answered it. Dropped when it repeats the record; any other value is refused with 400 `read_only_field` — a page stays in the site it was created in.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesUpdate(id: string, actor?: { id: string; name?: string }, analyzeIgnored?: string[], bundle?: string, createdAt?: string, createdBy?: string, deletedAt?: string, hostOptions?: object, idBody?: string, meta?: object, publishedRevisionId?: string, purgeAt?: string, purgeBlockedReason?: string, route?: string, searchText?: string, slug?: string, sourceLanguage?: string, status?: PageStatus, tenantId?: string, title?: string, updatedAt?: string, updatedBy?: string, site?: Site, idempotencyKey?: string): Promise<Models.Page>;
    pagesPagesUpdate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, analyzeIgnored?: string[], bundle?: string, createdAt?: string, createdBy?: string, deletedAt?: string, hostOptions?: object, idBody?: string, meta?: object, publishedRevisionId?: string, purgeAt?: string, purgeBlockedReason?: string, route?: string, searchText?: string, slug?: string, sourceLanguage?: string, status?: PageStatus, tenantId?: string, title?: string, updatedAt?: string, updatedBy?: string, site?: Site, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string[])?, (string)?, (string)?, (string)?, (string)?, (object)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (PageStatus)?, (string)?, (string)?, (string)?, (string)?, (Site)?, (string)?]    
    ): Promise<Models.Page> {
        let params: { id: string, actor?: { id: string; name?: string }, analyzeIgnored?: string[], bundle?: string, createdAt?: string, createdBy?: string, deletedAt?: string, hostOptions?: object, idBody?: string, meta?: object, publishedRevisionId?: string, purgeAt?: string, purgeBlockedReason?: string, route?: string, searchText?: string, slug?: string, sourceLanguage?: string, status?: PageStatus, tenantId?: string, title?: string, updatedAt?: string, updatedBy?: string, site?: Site, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, analyzeIgnored?: string[], bundle?: string, createdAt?: string, createdBy?: string, deletedAt?: string, hostOptions?: object, idBody?: string, meta?: object, publishedRevisionId?: string, purgeAt?: string, purgeBlockedReason?: string, route?: string, searchText?: string, slug?: string, sourceLanguage?: string, status?: PageStatus, tenantId?: string, title?: string, updatedAt?: string, updatedBy?: string, site?: Site, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                analyzeIgnored: rest[1] as string[],
                bundle: rest[2] as string,
                createdAt: rest[3] as string,
                createdBy: rest[4] as string,
                deletedAt: rest[5] as string,
                hostOptions: rest[6] as object,
                idBody: rest[7] as string,
                meta: rest[8] as object,
                publishedRevisionId: rest[9] as string,
                purgeAt: rest[10] as string,
                purgeBlockedReason: rest[11] as string,
                route: rest[12] as string,
                searchText: rest[13] as string,
                slug: rest[14] as string,
                sourceLanguage: rest[15] as string,
                status: rest[16] as PageStatus,
                tenantId: rest[17] as string,
                title: rest[18] as string,
                updatedAt: rest[19] as string,
                updatedBy: rest[20] as string,
                site: rest[21] as Site,
                idempotencyKey: rest[22] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const analyzeIgnored = params.analyzeIgnored;
        const bundle = params.bundle;
        const createdAt = params.createdAt;
        const createdBy = params.createdBy;
        const deletedAt = params.deletedAt;
        const hostOptions = params.hostOptions;
        const idBody = params.idBody;
        const meta = params.meta;
        const publishedRevisionId = params.publishedRevisionId;
        const purgeAt = params.purgeAt;
        const purgeBlockedReason = params.purgeBlockedReason;
        const route = params.route;
        const searchText = params.searchText;
        const slug = params.slug;
        const sourceLanguage = params.sourceLanguage;
        const status = params.status;
        const tenantId = params.tenantId;
        const title = params.title;
        const updatedAt = params.updatedAt;
        const updatedBy = params.updatedBy;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/pages/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof analyzeIgnored !== 'undefined') {
            apiPayload['analyze_ignored'] = analyzeIgnored;
        }
        if (typeof bundle !== 'undefined') {
            apiPayload['bundle'] = bundle;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof createdBy !== 'undefined') {
            apiPayload['created_by'] = createdBy;
        }
        if (typeof deletedAt !== 'undefined') {
            apiPayload['deleted_at'] = deletedAt;
        }
        if (typeof hostOptions !== 'undefined') {
            apiPayload['host_options'] = hostOptions;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof meta !== 'undefined') {
            apiPayload['meta'] = meta;
        }
        if (typeof publishedRevisionId !== 'undefined') {
            apiPayload['published_revision_id'] = publishedRevisionId;
        }
        if (typeof purgeAt !== 'undefined') {
            apiPayload['purge_at'] = purgeAt;
        }
        if (typeof purgeBlockedReason !== 'undefined') {
            apiPayload['purge_blocked_reason'] = purgeBlockedReason;
        }
        if (typeof route !== 'undefined') {
            apiPayload['route'] = route;
        }
        if (typeof searchText !== 'undefined') {
            apiPayload['search_text'] = searchText;
        }
        if (typeof site !== 'undefined') {
            apiPayload['site'] = site;
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof sourceLanguage !== 'undefined') {
            apiPayload['source_language'] = sourceLanguage;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof tenantId !== 'undefined') {
            apiPayload['tenant_id'] = tenantId;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
        }
        if (typeof updatedBy !== 'undefined') {
            apiPayload['updated_by'] = updatedBy;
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
     * Creates a new page from what the source SHOWS: its blocks as they stand, which after a publish are the live tree, every language's title, its type, language, display options and metadata. An open draft on the source is not copied — it lives in the source's edit state, not in its blocks. Every block of the copy gets a new id, so editing the copy never touches the source, while a block that references a library item keeps referencing it. The copy is unpublished, has no revisions and no edit state, and starts at default_page_status. With an empty body (`{}`) its title is the source's plus a copy suffix in the source language and it has no slug, so it collides with nothing.
     *
     * @param {string} params.id - The page to copy.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.slug - The path segment to route the copy under. Omit or send null for none — the source's slug stays the source's. One another live page or a live page's translation holds answers 409.
     * @param {string} params.title - The copy's title in its source language. Omit for the source title plus `(Kopie)` / `(copy)`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     */
    pagesPagesDuplicate(params: { id: string, actor?: { id: string; name?: string }, slug?: string, title?: string, idempotencyKey?: string }): Promise<Models.Page>;
    /**
     * Creates a new page from what the source SHOWS: its blocks as they stand, which after a publish are the live tree, every language's title, its type, language, display options and metadata. An open draft on the source is not copied — it lives in the source's edit state, not in its blocks. Every block of the copy gets a new id, so editing the copy never touches the source, while a block that references a library item keeps referencing it. The copy is unpublished, has no revisions and no edit state, and starts at default_page_status. With an empty body (`{}`) its title is the source's plus a copy suffix in the source language and it has no slug, so it collides with nothing.
     *
     * @param {string} id - The page to copy.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} slug - The path segment to route the copy under. Omit or send null for none — the source's slug stays the source's. One another live page or a live page's translation holds answers 409.
     * @param {string} title - The copy's title in its source language. Omit for the source title plus `(Kopie)` / `(copy)`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesDuplicate(id: string, actor?: { id: string; name?: string }, slug?: string, title?: string, idempotencyKey?: string): Promise<Models.Page>;
    pagesPagesDuplicate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, slug?: string, title?: string, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Page> {
        let params: { id: string, actor?: { id: string; name?: string }, slug?: string, title?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, slug?: string, title?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                slug: rest[1] as string,
                title: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const slug = params.slug;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/pages/{id}/duplicate'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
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
     * Deletes one page in the trash for good, with everything that hangs off it — its translations, blocks, edit state and its log, revisions, comments and preview grants. It cannot be restored afterwards, and it is announced as `page.deleted`. Only a page already in the trash: a live page is refused with 409, so destroying one always takes a DELETE first. The back office's right, never a buyer's.
     *
     * @param {string} params.id - The page in the trash, as `GET /pages/pages?deleted=only` lists it.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PagePurgeResult>}
     */
    pagesPagesPurge(params: { id: string, actor?: { id: string; name?: string }, idempotencyKey?: string }): Promise<Models.PagePurgeResult>;
    /**
     * Deletes one page in the trash for good, with everything that hangs off it — its translations, blocks, edit state and its log, revisions, comments and preview grants. It cannot be restored afterwards, and it is announced as `page.deleted`. Only a page already in the trash: a live page is refused with 409, so destroying one always takes a DELETE first. The back office's right, never a buyer's.
     *
     * @param {string} id - The page in the trash, as `GET /pages/pages?deleted=only` lists it.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PagePurgeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesPurge(id: string, actor?: { id: string; name?: string }, idempotencyKey?: string): Promise<Models.PagePurgeResult>;
    pagesPagesPurge(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?]    
    ): Promise<Models.PagePurgeResult> {
        let params: { id: string, actor?: { id: string; name?: string }, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/pages/{id}/purge'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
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
     * Clears the tombstone, and that is the whole restore: a soft delete never touched the translations, blocks, edit state, revisions, comments or preview grants, so the page returns to every list, read and delivery exactly as it was, including its published revision. Only the slug and the route can have moved on — deleting freed both, so another live page may hold one now. Then the page stays in the trash and the call answers 409; free or change the other page's slug or route and restore again. A restore is announced as `page.restored`.
     *
     * @param {string} params.id - The deleted page, as the trash lists it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     */
    pagesPagesRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.Page>;
    /**
     * Clears the tombstone, and that is the whole restore: a soft delete never touched the translations, blocks, edit state, revisions, comments or preview grants, so the page returns to every list, read and delivery exactly as it was, including its published revision. Only the slug and the route can have moved on — deleting freed both, so another live page may hold one now. Then the page stays in the trash and the call answers 409; free or change the other page's slug or route and restore again. A restore is announced as `page.restored`.
     *
     * @param {string} id - The deleted page, as the trash lists it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Page>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesRestore(id: string, idempotencyKey?: string): Promise<Models.Page>;
    pagesPagesRestore(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Page> {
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

        const apiPath = '/v1/pages/pages/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One entry per publication, newest first, which is the order a history is read in and the one this route sorts by unless `order` says otherwise. The `snapshot` — the whole published page, in every language — is deliberately not in the index: it is page-sized, and nothing that renders a history needs it.
     *
     * @param {string} params.id - The page whose history to read.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.label - Exact revision label — the name a publication was made under. An equality, not a search.
     * @param {string} params.createdBy - Exact user id of whoever published.
     * @param {string} params.createdByName - Exact display name recorded at publish time.
     * @param {string} params.createdAt - Exact publication timestamp, RFC 3339. Equality only — this data plane has no range operator, so walk the history with `order=created_at.desc` and `limit` instead.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; created_by?: string; created_by_name?: string; label?: string; page_id?: string; [key: string]: any }; items?: Models.PageRevisionRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesPagesRevisions(params: { id: string, limit?: number, offset?: number, order?: string, label?: string, createdBy?: string, createdByName?: string, createdAt?: string }): Promise<{ filter?: { created_at?: string; created_by?: string; created_by_name?: string; label?: string; page_id?: string; [key: string]: any }; items?: Models.PageRevisionRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * One entry per publication, newest first, which is the order a history is read in and the one this route sorts by unless `order` says otherwise. The `snapshot` — the whole published page, in every language — is deliberately not in the index: it is page-sized, and nothing that renders a history needs it.
     *
     * @param {string} id - The page whose history to read.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} label - Exact revision label — the name a publication was made under. An equality, not a search.
     * @param {string} createdBy - Exact user id of whoever published.
     * @param {string} createdByName - Exact display name recorded at publish time.
     * @param {string} createdAt - Exact publication timestamp, RFC 3339. Equality only — this data plane has no range operator, so walk the history with `order=created_at.desc` and `limit` instead.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; created_by?: string; created_by_name?: string; label?: string; page_id?: string; [key: string]: any }; items?: Models.PageRevisionRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPagesRevisions(id: string, limit?: number, offset?: number, order?: string, label?: string, createdBy?: string, createdByName?: string, createdAt?: string): Promise<{ filter?: { created_at?: string; created_by?: string; created_by_name?: string; label?: string; page_id?: string; [key: string]: any }; items?: Models.PageRevisionRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesPagesRevisions(
        paramsOrFirst: { id: string, limit?: number, offset?: number, order?: string, label?: string, createdBy?: string, createdByName?: string, createdAt?: string } | string,
        ...rest: [(number)?, (number)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: { created_at?: string; created_by?: string; created_by_name?: string; label?: string; page_id?: string; [key: string]: any }; items?: Models.PageRevisionRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id: string, limit?: number, offset?: number, order?: string, label?: string, createdBy?: string, createdByName?: string, createdAt?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, limit?: number, offset?: number, order?: string, label?: string, createdBy?: string, createdByName?: string, createdAt?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                limit: rest[0] as number,
                offset: rest[1] as number,
                order: rest[2] as string,
                label: rest[3] as string,
                createdBy: rest[4] as string,
                createdByName: rest[5] as string,
                createdAt: rest[6] as string            
            };
        }
        
        const id = params.id;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const label = params.label;
        const createdBy = params.createdBy;
        const createdByName = params.createdByName;
        const createdAt = params.createdAt;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/pages/{id}/revisions'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "label", label);
        Client.appendQuery(uri, "created_by", createdBy);
        Client.appendQuery(uri, "created_by_name", createdByName);
        Client.appendQuery(uri, "created_at", createdAt);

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
     * The library items of the bundle `popup` — the Cockpit list, and the read the campaigns calendar makes for one campaign (`?campaign_ref=`). Never a soft-deleted one.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.campaignRef - Only the pop-ups one campaign claimed.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; campaign_ref?: string; deleted_at?: null; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesPopupsList(params?: { limit?: number, offset?: number, order?: string, campaignRef?: string }): Promise<{ filter?: { bundle?: string; campaign_ref?: string; deleted_at?: null; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The library items of the bundle `popup` — the Cockpit list, and the read the campaigns calendar makes for one campaign (`?campaign_ref=`). Never a soft-deleted one.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} campaignRef - Only the pop-ups one campaign claimed.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; campaign_ref?: string; deleted_at?: null; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPopupsList(limit?: number, offset?: number, order?: string, campaignRef?: string): Promise<{ filter?: { bundle?: string; campaign_ref?: string; deleted_at?: null; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesPopupsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, campaignRef?: string } | number,
        ...rest: [(number)?, (string)?, (string)?]    
    ): Promise<{ filter?: { bundle?: string; campaign_ref?: string; deleted_at?: null; [key: string]: any }; items?: Models.LibraryItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, campaignRef?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, campaignRef?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                campaignRef: rest[2] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const campaignRef = params.campaignRef;


        const apiPath = '/v1/pages/popups';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "campaign_ref", campaignRef);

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
     * A pop-up is a library item of the bundle `popup`: `tree` is its content (edited like any library item), `popup` how it appears, `campaign_ref` the campaign it counts for. The settings are checked here; the storefront reads the live ones from `GET /pages/delivery/popups`.
     *
     * @param {string} params.label - What the pop-up is called in the library.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.campaignRef - The campaign it belongs to.
     * @param {object} params.metadata - The item's own bag, stored as given.
     * @param {object} params.popup - How a pop-up appears. Unknown keys are refused (400 `invalid_popup`).
     * @param {object} params.tree - The content as a block tree `{ bundle, props, props_i18n, children }`. Default an empty `popup` block.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     */
    pagesPopupsCreate(params: { label: string, actor?: { id: string; name?: string }, campaignRef?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string }): Promise<Models.LibraryItem>;
    /**
     * A pop-up is a library item of the bundle `popup`: `tree` is its content (edited like any library item), `popup` how it appears, `campaign_ref` the campaign it counts for. The settings are checked here; the storefront reads the live ones from `GET /pages/delivery/popups`.
     *
     * @param {string} label - What the pop-up is called in the library.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} campaignRef - The campaign it belongs to.
     * @param {object} metadata - The item's own bag, stored as given.
     * @param {object} popup - How a pop-up appears. Unknown keys are refused (400 `invalid_popup`).
     * @param {object} tree - The content as a block tree `{ bundle, props, props_i18n, children }`. Default an empty `popup` block.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPopupsCreate(label: string, actor?: { id: string; name?: string }, campaignRef?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string): Promise<Models.LibraryItem>;
    pagesPopupsCreate(
        paramsOrFirst: { label: string, actor?: { id: string; name?: string }, campaignRef?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (object)?, (object)?, (object)?, (string)?]    
    ): Promise<Models.LibraryItem> {
        let params: { label: string, actor?: { id: string; name?: string }, campaignRef?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { label: string, actor?: { id: string; name?: string }, campaignRef?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string };
        } else {
            params = {
                label: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                campaignRef: rest[1] as string,
                metadata: rest[2] as object,
                popup: rest[3] as object,
                tree: rest[4] as object,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const label = params.label;
        const actor = params.actor;
        const campaignRef = params.campaignRef;
        const metadata = params.metadata;
        const popup = params.popup;
        const tree = params.tree;
        const idempotencyKey = params.idempotencyKey;

        if (typeof label === 'undefined') {
            throw new RevenexxException('Missing required parameter: "label"');
        }

        const apiPath = '/v1/pages/popups';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof popup !== 'undefined') {
            apiPayload['popup'] = Client.toWireKeys(popup, {"delaySeconds":{"wire":"delay_seconds","children":null},"endsAt":{"wire":"ends_at","children":null},"formId":{"wire":"form_id","children":null},"scrollPercent":{"wire":"scroll_percent","children":null},"startsAt":{"wire":"starts_at","children":null},"visibility":{"wire":"visibility","children":{"consentPurpose":{"wire":"consent_purpose","children":null},"excludeAudiences":{"wire":"exclude_audiences","children":null}}}});
        }
        if (typeof tree !== 'undefined') {
            apiPayload['tree'] = tree;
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
     * Partial update. `popup` is merged over what is stored and then checked whole, so a caller may send only what it changes; `campaign_ref: null` releases it from its campaign.
     *
     * @param {string} params.id - The pop-up (library item) id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.campaignRef - Claim for a campaign, or null to release.
     * @param {string} params.label - A new name.
     * @param {object} params.metadata - Replace the bag.
     * @param {object} params.popup - What changes; merged over the stored settings and checked whole.
     * @param {object} params.tree - Replace the content.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     */
    pagesPopupsUpdate(params: { id: string, actor?: { id: string; name?: string }, campaignRef?: string, label?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string }): Promise<Models.LibraryItem>;
    /**
     * Partial update. `popup` is merged over what is stored and then checked whole, so a caller may send only what it changes; `campaign_ref: null` releases it from its campaign.
     *
     * @param {string} id - The pop-up (library item) id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} campaignRef - Claim for a campaign, or null to release.
     * @param {string} label - A new name.
     * @param {object} metadata - Replace the bag.
     * @param {object} popup - What changes; merged over the stored settings and checked whole.
     * @param {object} tree - Replace the content.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LibraryItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesPopupsUpdate(id: string, actor?: { id: string; name?: string }, campaignRef?: string, label?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string): Promise<Models.LibraryItem>;
    pagesPopupsUpdate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, campaignRef?: string, label?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (object)?, (object)?, (object)?, (string)?]    
    ): Promise<Models.LibraryItem> {
        let params: { id: string, actor?: { id: string; name?: string }, campaignRef?: string, label?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, campaignRef?: string, label?: string, metadata?: object, popup?: object, tree?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                campaignRef: rest[1] as string,
                label: rest[2] as string,
                metadata: rest[3] as object,
                popup: rest[4] as object,
                tree: rest[5] as object,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const campaignRef = params.campaignRef;
        const label = params.label;
        const metadata = params.metadata;
        const popup = params.popup;
        const tree = params.tree;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/popups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof popup !== 'undefined') {
            apiPayload['popup'] = Client.toWireKeys(popup, {"delaySeconds":{"wire":"delay_seconds","children":null},"endsAt":{"wire":"ends_at","children":null},"formId":{"wire":"form_id","children":null},"scrollPercent":{"wire":"scroll_percent","children":null},"startsAt":{"wire":"starts_at","children":null},"visibility":{"wire":"visibility","children":{"consentPurpose":{"wire":"consent_purpose","children":null},"excludeAudiences":{"wire":"exclude_audiences","children":null}}}});
        }
        if (typeof tree !== 'undefined') {
            apiPayload['tree'] = tree;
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
     * The target of a theme install: hand it the theme's default pages, menus, library items and site settings. In `fill` mode — the default — it creates whatever is missing and leaves everything else alone: idempotent by page `slug`, menu key, library item label and setting key, so re-running after a theme update adds only the new ones and never overwrites what an editor has since changed, and a setting the tenant has set keeps its value. In `reset` mode every section the body carries REPLACES the tenant's own content of that kind: the live pages, menus or library items are soft-deleted first, exactly as their delete does it — so they wait in the trash and can be restored — and the site settings are removed, then the section is seeded as in fill. A section the body leaves out is not touched in either mode, and nothing reaches beyond the calling tenant. A seeded page is published on the spot, immediately servable by delivery: the default_page_status setting deliberately does not apply, because a theme that activates with invisible pages looks broken.
     *
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {{ bundle?: string; label?: string; tree?: Models.PageBlockTree }[]} params.library - The reusable blocks to create. Idempotent by label among live items. One without a label or without a block tree is reported under `skipped`.
     * @param {{ id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[]} params.menus - The menus to create. One with no key or no label is reported under `skipped`.
     * @param {PagesSeedMode} params.mode - `fill` (the default) adds what is missing and keeps everything that exists. `reset` replaces every section that is sent — pages, menus and library items go to the trash first, site settings are removed — and must be asked for by name.
     * @param {({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[]} params.pages - The pages to create. One that has no `slug` or no `title` is reported under `skipped` rather than refused, so one bad entry never loses the rest.
     * @param {{ appearance?: object; customCss?: string; design?: object; [key: string]: any }} params.settings - Site settings by key — the same values `PUT /pages/settings/site/{key}` stores. In fill only keys the tenant has not set are written; in reset every existing key is removed first. A key that is not a valid setting name, an empty value or one over 128 KiB is reported under `skipped`.
     * @param {PageSite} params.site - The site the pages, menus and settings are seeded into, and the only one a reset takes anything from: `shop` (the default) or `sales-portal`. Idempotency keys are per site. The library is shared and is seeded with the shop only.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SeedResult>}
     */
    pagesSeed(params?: { actor?: { id: string; name?: string }, library?: { bundle?: string; label?: string; tree?: Models.PageBlockTree }[], menus?: { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[], mode?: PagesSeedMode, pages?: ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[], settings?: { appearance?: object; customCss?: string; design?: object; [key: string]: any }, site?: PageSite, idempotencyKey?: string }): Promise<Models.SeedResult>;
    /**
     * The target of a theme install: hand it the theme's default pages, menus, library items and site settings. In `fill` mode — the default — it creates whatever is missing and leaves everything else alone: idempotent by page `slug`, menu key, library item label and setting key, so re-running after a theme update adds only the new ones and never overwrites what an editor has since changed, and a setting the tenant has set keeps its value. In `reset` mode every section the body carries REPLACES the tenant's own content of that kind: the live pages, menus or library items are soft-deleted first, exactly as their delete does it — so they wait in the trash and can be restored — and the site settings are removed, then the section is seeded as in fill. A section the body leaves out is not touched in either mode, and nothing reaches beyond the calling tenant. A seeded page is published on the spot, immediately servable by delivery: the default_page_status setting deliberately does not apply, because a theme that activates with invisible pages looks broken.
     *
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {{ bundle?: string; label?: string; tree?: Models.PageBlockTree }[]} library - The reusable blocks to create. Idempotent by label among live items. One without a label or without a block tree is reported under `skipped`.
     * @param {{ id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[]} menus - The menus to create. One with no key or no label is reported under `skipped`.
     * @param {PagesSeedMode} mode - `fill` (the default) adds what is missing and keeps everything that exists. `reset` replaces every section that is sent — pages, menus and library items go to the trash first, site settings are removed — and must be asked for by name.
     * @param {({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[]} pages - The pages to create. One that has no `slug` or no `title` is reported under `skipped` rather than refused, so one bad entry never loses the rest.
     * @param {{ appearance?: object; customCss?: string; design?: object; [key: string]: any }} settings - Site settings by key — the same values `PUT /pages/settings/site/{key}` stores. In fill only keys the tenant has not set are written; in reset every existing key is removed first. A key that is not a valid setting name, an empty value or one over 128 KiB is reported under `skipped`.
     * @param {PageSite} site - The site the pages, menus and settings are seeded into, and the only one a reset takes anything from: `shop` (the default) or `sales-portal`. Idempotency keys are per site. The library is shared and is seeded with the shop only.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SeedResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesSeed(actor?: { id: string; name?: string }, library?: { bundle?: string; label?: string; tree?: Models.PageBlockTree }[], menus?: { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[], mode?: PagesSeedMode, pages?: ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[], settings?: { appearance?: object; customCss?: string; design?: object; [key: string]: any }, site?: PageSite, idempotencyKey?: string): Promise<Models.SeedResult>;
    pagesSeed(
        paramsOrFirst?: { actor?: { id: string; name?: string }, library?: { bundle?: string; label?: string; tree?: Models.PageBlockTree }[], menus?: { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[], mode?: PagesSeedMode, pages?: ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[], settings?: { appearance?: object; customCss?: string; design?: object; [key: string]: any }, site?: PageSite, idempotencyKey?: string } | { id: string; name?: string },
        ...rest: [({ bundle?: string; label?: string; tree?: Models.PageBlockTree }[])?, ({ id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[])?, (PagesSeedMode)?, (({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[])?, ({ appearance?: object; customCss?: string; design?: object; [key: string]: any })?, (PageSite)?, (string)?]    
    ): Promise<Models.SeedResult> {
        let params: { actor?: { id: string; name?: string }, library?: { bundle?: string; label?: string; tree?: Models.PageBlockTree }[], menus?: { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[], mode?: PagesSeedMode, pages?: ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[], settings?: { appearance?: object; customCss?: string; design?: object; [key: string]: any }, site?: PageSite, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('actor' in paramsOrFirst || 'library' in paramsOrFirst || 'menus' in paramsOrFirst || 'mode' in paramsOrFirst || 'pages' in paramsOrFirst || 'settings' in paramsOrFirst || 'site' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { actor?: { id: string; name?: string }, library?: { bundle?: string; label?: string; tree?: Models.PageBlockTree }[], menus?: { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[], mode?: PagesSeedMode, pages?: ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[], settings?: { appearance?: object; customCss?: string; design?: object; [key: string]: any }, site?: PageSite, idempotencyKey?: string };
        } else {
            params = {
                actor: paramsOrFirst as { id: string; name?: string },
                library: rest[0] as { bundle?: string; label?: string; tree?: Models.PageBlockTree }[],
                menus: rest[1] as { id?: string; items?: Models.PageMenuItem[]; label?: string; menuKey?: string }[],
                mode: rest[2] as PagesSeedMode,
                pages: rest[3] as ({ blocks?: Models.PageBlockTree[]; bundle?: string; field?: string; hostOptions?: object; meta?: object; route?: string | null; slug?: string; sourceLanguage?: string; title?: string; translations?: ({ langcode?: string; slug?: string | null; title?: string | null })[] })[],
                settings: rest[4] as { appearance?: object; customCss?: string; design?: object; [key: string]: any },
                site: rest[5] as PageSite,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const actor = params.actor;
        const library = params.library;
        const menus = params.menus;
        const mode = params.mode;
        const pages = params.pages;
        const settings = params.settings;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/pages/seed';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof library !== 'undefined') {
            apiPayload['library'] = Client.toWireKeys(library, {"tree":{"wire":"tree","children":{"fragmentName":{"wire":"fragment_name","children":null},"propsI18n":{"wire":"props_i18n","children":null}}}});
        }
        if (typeof menus !== 'undefined') {
            apiPayload['menus'] = menus;
        }
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
        }
        if (typeof pages !== 'undefined') {
            apiPayload['pages'] = Client.toWireKeys(pages, {"blocks":{"wire":"blocks","children":{"fragmentName":{"wire":"fragment_name","children":null},"propsI18n":{"wire":"props_i18n","children":null}}}});
        }
        if (typeof settings !== 'undefined') {
            apiPayload['settings'] = settings;
        }
        if (typeof site !== 'undefined') {
            apiPayload['site'] = site;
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
     * Every site setting the tenant has set, ordered by key — what a theme styles the whole storefront with: its appearance, its design tokens, its custom CSS. Not paged: a tenant holds a handful of keys, and this is the whole set in one read. A key nobody set is simply absent here; `GET /pages/delivery/site-settings` is the read that answers it as `null`.
     *
     * @param {PageSite} params.site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.SiteSetting[] }>}
     */
    pagesSettingsSiteList(params?: { site?: PageSite }): Promise<{ items?: Models.SiteSetting[] }>;
    /**
     * Every site setting the tenant has set, ordered by key — what a theme styles the whole storefront with: its appearance, its design tokens, its custom CSS. Not paged: a tenant holds a handful of keys, and this is the whole set in one read. A key nobody set is simply absent here; `GET /pages/delivery/site-settings` is the read that answers it as `null`.
     *
     * @param {PageSite} site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.SiteSetting[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesSettingsSiteList(site?: PageSite): Promise<{ items?: Models.SiteSetting[] }>;
    pagesSettingsSiteList(
        paramsOrFirst?: { site?: PageSite } | PageSite    
    ): Promise<{ items?: Models.SiteSetting[] }> {
        let params: { site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('site' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { site?: PageSite };
        } else {
            params = {
                site: paramsOrFirst as PageSite            
            };
        }
        
        const site = params.site;


        const apiPath = '/v1/pages/settings/site';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "site", site);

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
     * Takes the value away, so the key reads as unset again — absent from the list, `null` on delivery, which is where a theme falls back to its own default. Not a tombstone: there is nothing to restore, and setting the key again starts afresh.
     *
     * @param {string} params.key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {PageSite} params.site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesSettingsSiteDelete(params: { key: string, site?: PageSite, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Takes the value away, so the key reads as unset again — absent from the list, `null` on delivery, which is where a theme falls back to its own default. Not a tombstone: there is nothing to restore, and setting the key again starts afresh.
     *
     * @param {string} key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {PageSite} site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesSettingsSiteDelete(key: string, site?: PageSite, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesSettingsSiteDelete(
        paramsOrFirst: { key: string, site?: PageSite, idempotencyKey?: string } | string,
        ...rest: [(PageSite)?, (string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
        let params: { key: string, site?: PageSite, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, site?: PageSite, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                site: rest[0] as PageSite,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const key = params.key;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/pages/settings/site/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "site", site);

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
     * One key, with who set it and when. A key the tenant never set answers 404 rather than an empty value, so an editor can tell "not set" from "set to nothing".
     *
     * @param {string} params.key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {PageSite} params.site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteSetting>}
     */
    pagesSettingsSiteGet(params: { key: string, site?: PageSite }): Promise<Models.SiteSetting>;
    /**
     * One key, with who set it and when. A key the tenant never set answers 404 rather than an empty value, so an editor can tell "not set" from "set to nothing".
     *
     * @param {string} key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {PageSite} site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteSetting>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesSettingsSiteGet(key: string, site?: PageSite): Promise<Models.SiteSetting>;
    pagesSettingsSiteGet(
        paramsOrFirst: { key: string, site?: PageSite } | string,
        ...rest: [(PageSite)?]    
    ): Promise<Models.SiteSetting> {
        let params: { key: string, site?: PageSite };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, site?: PageSite };
        } else {
            params = {
                key: paramsOrFirst as string,
                site: rest[0] as PageSite            
            };
        }
        
        const key = params.key;
        const site = params.site;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/pages/settings/site/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "site", site);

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
     * Stores the value under the key, creating the key or replacing its value — both answer 200 with the stored row, because after either call the key holds exactly what was sent. The value is replaced whole, never merged. A key of the tenant's own holds any JSON; the three keys every storefront theme reads are refused in another shape — `appearance` and `design` take an object, `customCss` a string. A tenant holds at most 200 keys, the most one read answers: a new key beyond them is refused with 409, while the keys already held can always be set again. It reaches every storefront of the tenant at once, through `GET /pages/delivery/site-settings`.
     *
     * @param {string} params.key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {object | any[] | string | number | boolean} params.value - The value, as JSON. `appearance` and `design` hold objects, `customCss` a string; any other key holds whatever the theme reading it expects. Under `design`, `brand_profile` names a brand profile in Ledger, and `logo`, `favicon`, `primary` and `footer` (`phone`, `email`, `hours`) override it; null or absent follows. At most 128 KiB serialized.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {PageSite} params.site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteSetting>}
     */
    pagesSettingsSitePut(params: { key: string, value: object | any[] | string | number | boolean, actor?: { id: string; name?: string }, site?: PageSite, idempotencyKey?: string }): Promise<Models.SiteSetting>;
    /**
     * Stores the value under the key, creating the key or replacing its value — both answer 200 with the stored row, because after either call the key holds exactly what was sent. The value is replaced whole, never merged. A key of the tenant's own holds any JSON; the three keys every storefront theme reads are refused in another shape — `appearance` and `design` take an object, `customCss` a string. A tenant holds at most 200 keys, the most one read answers: a new key beyond them is refused with 409, while the keys already held can always be set again. It reaches every storefront of the tenant at once, through `GET /pages/delivery/site-settings`.
     *
     * @param {string} key - The setting key: a lower-case letter, then letters and digits, 64 characters at most. The storefront themes read `appearance`, `design` and `customCss`.
     * @param {object | any[] | string | number | boolean} value - The value, as JSON. `appearance` and `design` hold objects, `customCss` a string; any other key holds whatever the theme reading it expects. Under `design`, `brand_profile` names a brand profile in Ledger, and `logo`, `favicon`, `primary` and `footer` (`phone`, `email`, `hours`) override it; null or absent follows. At most 128 KiB serialized.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {PageSite} site - The site the setting belongs to: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteSetting>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesSettingsSitePut(key: string, value: object | any[] | string | number | boolean, actor?: { id: string; name?: string }, site?: PageSite, idempotencyKey?: string): Promise<Models.SiteSetting>;
    pagesSettingsSitePut(
        paramsOrFirst: { key: string, value: object | any[] | string | number | boolean, actor?: { id: string; name?: string }, site?: PageSite, idempotencyKey?: string } | string,
        ...rest: [(object | any[] | string | number | boolean)?, ({ id: string; name?: string })?, (PageSite)?, (string)?]    
    ): Promise<Models.SiteSetting> {
        let params: { key: string, value: object | any[] | string | number | boolean, actor?: { id: string; name?: string }, site?: PageSite, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, value: object | any[] | string | number | boolean, actor?: { id: string; name?: string }, site?: PageSite, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                value: rest[0] as object | any[] | string | number | boolean,
                actor: rest[1] as { id: string; name?: string },
                site: rest[2] as PageSite,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const key = params.key;
        const value = params.value;
        const actor = params.actor;
        const site = params.site;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof value === 'undefined') {
            throw new RevenexxException('Missing required parameter: "value"');
        }

        const apiPath = '/v1/pages/settings/site/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "site", site);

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
     * Which records render with which page: one entry per product or category that has a page of its own as its template. Every other record renders with the theme's default template, so an absent record is not an error. Filter by `resource_type` for one kind of record, by `page_slug` for everything one page is the template of.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.resourceType - Exact record type — the assignments of every product, say.
     * @param {string} params.pageSlug - Exact page slug — which records render with this page.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { page_slug?: string; resource_type?: string; [key: string]: any }; items?: Models.TemplateAssignment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesTemplateAssignmentsList(params?: { limit?: number, offset?: number, order?: string, resourceType?: string, pageSlug?: string }): Promise<{ filter?: { page_slug?: string; resource_type?: string; [key: string]: any }; items?: Models.TemplateAssignment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Which records render with which page: one entry per product or category that has a page of its own as its template. Every other record renders with the theme's default template, so an absent record is not an error. Filter by `resource_type` for one kind of record, by `page_slug` for everything one page is the template of.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} resourceType - Exact record type — the assignments of every product, say.
     * @param {string} pageSlug - Exact page slug — which records render with this page.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { page_slug?: string; resource_type?: string; [key: string]: any }; items?: Models.TemplateAssignment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplateAssignmentsList(limit?: number, offset?: number, order?: string, resourceType?: string, pageSlug?: string): Promise<{ filter?: { page_slug?: string; resource_type?: string; [key: string]: any }; items?: Models.TemplateAssignment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesTemplateAssignmentsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, resourceType?: string, pageSlug?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: { page_slug?: string; resource_type?: string; [key: string]: any }; items?: Models.TemplateAssignment[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, resourceType?: string, pageSlug?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, resourceType?: string, pageSlug?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                resourceType: rest[2] as string,
                pageSlug: rest[3] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const resourceType = params.resourceType;
        const pageSlug = params.pageSlug;


        const apiPath = '/v1/pages/template-assignments';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "resource_type", resourceType);
        Client.appendQuery(uri, "page_slug", pageSlug);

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
     * Takes the page away from the record, which then renders with the theme's default template again. The page itself is not touched. Not a tombstone: the assignment is gone, and assigning a page again starts afresh.
     *
     * @param {string} params.resourceType - The kind of record: `product`, `category`, … Lower case.
     * @param {string} params.resourceId - The record's id in the app that owns it. This app never looks it up.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesTemplateAssignmentsDelete(params: { resourceType: string, resourceId: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Takes the page away from the record, which then renders with the theme's default template again. The page itself is not touched. Not a tombstone: the assignment is gone, and assigning a page again starts afresh.
     *
     * @param {string} resourceType - The kind of record: `product`, `category`, … Lower case.
     * @param {string} resourceId - The record's id in the app that owns it. This app never looks it up.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplateAssignmentsDelete(resourceType: string, resourceId: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesTemplateAssignmentsDelete(
        paramsOrFirst: { resourceType: string, resourceId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
        let params: { resourceType: string, resourceId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { resourceType: string, resourceId: string, idempotencyKey?: string };
        } else {
            params = {
                resourceType: paramsOrFirst as string,
                resourceId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof resourceType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "resourceType"');
        }
        if (typeof resourceId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "resourceId"');
        }

        const apiPath = '/v1/pages/template-assignments/{resource_type}/{resource_id}'.replace('{resource_type}', encodeURIComponent(Client.simpleValue(resourceType))).replace('{resource_id}', encodeURIComponent(Client.simpleValue(resourceId)));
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
     * Makes a page the template one record renders with, replacing any page assigned before — the record is the address, so a second PUT moves it rather than adding another. The page is named by its slug and has to be a live page when the call is made; it need not be published yet, but the storefront only uses it once it is. Answers 200 with the stored assignment either way.
     *
     * @param {string} params.resourceType - The kind of record: `product`, `category`, … Lower case.
     * @param {string} params.resourceId - The record's id in the app that owns it. This app never looks it up.
     * @param {string} params.pageSlug - The slug of the page that renders as this record's template.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TemplateAssignment>}
     */
    pagesTemplateAssignmentsPut(params: { resourceType: string, resourceId: string, pageSlug: string, actor?: { id: string; name?: string }, idempotencyKey?: string }): Promise<Models.TemplateAssignment>;
    /**
     * Makes a page the template one record renders with, replacing any page assigned before — the record is the address, so a second PUT moves it rather than adding another. The page is named by its slug and has to be a live page when the call is made; it need not be published yet, but the storefront only uses it once it is. Answers 200 with the stored assignment either way.
     *
     * @param {string} resourceType - The kind of record: `product`, `category`, … Lower case.
     * @param {string} resourceId - The record's id in the app that owns it. This app never looks it up.
     * @param {string} pageSlug - The slug of the page that renders as this record's template.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TemplateAssignment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplateAssignmentsPut(resourceType: string, resourceId: string, pageSlug: string, actor?: { id: string; name?: string }, idempotencyKey?: string): Promise<Models.TemplateAssignment>;
    pagesTemplateAssignmentsPut(
        paramsOrFirst: { resourceType: string, resourceId: string, pageSlug: string, actor?: { id: string; name?: string }, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, ({ id: string; name?: string })?, (string)?]    
    ): Promise<Models.TemplateAssignment> {
        let params: { resourceType: string, resourceId: string, pageSlug: string, actor?: { id: string; name?: string }, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { resourceType: string, resourceId: string, pageSlug: string, actor?: { id: string; name?: string }, idempotencyKey?: string };
        } else {
            params = {
                resourceType: paramsOrFirst as string,
                resourceId: rest[0] as string,
                pageSlug: rest[1] as string,
                actor: rest[2] as { id: string; name?: string },
                idempotencyKey: rest[3] as string            
            };
        }
        
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const pageSlug = params.pageSlug;
        const actor = params.actor;
        const idempotencyKey = params.idempotencyKey;

        if (typeof resourceType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "resourceType"');
        }
        if (typeof resourceId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "resourceId"');
        }
        if (typeof pageSlug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "pageSlug"');
        }

        const apiPath = '/v1/pages/template-assignments/{resource_type}/{resource_id}'.replace('{resource_type}', encodeURIComponent(Client.simpleValue(resourceType))).replace('{resource_id}', encodeURIComponent(Client.simpleValue(resourceId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof pageSlug !== 'undefined') {
            apiPayload['pageSlug'] = pageSlug;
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
     * The filters are the ones listed here and no others — any other query key is refused with 400 (`unknown_filter`), the blocks (`tree`) among them. Each is an exact match: `?page_bundle=standard&field_name=content` is how a picker asks for the templates offered in one place, and `?page_bundle=standard&is_page_default=true` is how a "new page" flow finds the one to suggest — at most one per type. `?is_default=true` lists the editor's block defaults, which are never a page's starting point.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.id - Exact template id.
     * @param {string} params.label - Exact label. An equality, not a search — there is no substring search on this route.
     * @param {string} params.description - Exact description text. An equality, so it is the round-trip of the value a picker already showed, not a search.
     * @param {string} params.pageBundle - Exact page type the template is offered on. A template offered everywhere has no page_bundle and is not returned by this filter.
     * @param {string} params.fieldName - Exact field the template is offered in.
     * @param {boolean} params.isDefault - Whether the template is the page editor's block default: auto-applied when a block of its type is added. Says nothing about new pages.
     * @param {boolean} params.isPageDefault - Whether the template is the starting point for new pages of its page_bundle. With `page_bundle`, it answers at most one template.
     * @param {string} params.createdBy - Exact user id of whoever saved the template.
     * @param {string} params.createdAt - Exact creation timestamp, RFC 3339. Equality only — there is no range operator here, so walk the list with `order` instead.
     * @param {string} params.updatedAt - Exact last-change timestamp, RFC 3339. Equality only.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; created_by?: string; description?: string; field_name?: string; id?: string; is_default?: boolean; is_page_default?: boolean; label?: string; page_bundle?: string; updated_at?: string; [key: string]: any }; items?: Models.PageTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesTemplatesList(params?: { limit?: number, offset?: number, order?: string, id?: string, label?: string, description?: string, pageBundle?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, createdBy?: string, createdAt?: string, updatedAt?: string }): Promise<{ filter?: { created_at?: string; created_by?: string; description?: string; field_name?: string; id?: string; is_default?: boolean; is_page_default?: boolean; label?: string; page_bundle?: string; updated_at?: string; [key: string]: any }; items?: Models.PageTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The filters are the ones listed here and no others — any other query key is refused with 400 (`unknown_filter`), the blocks (`tree`) among them. Each is an exact match: `?page_bundle=standard&field_name=content` is how a picker asks for the templates offered in one place, and `?page_bundle=standard&is_page_default=true` is how a "new page" flow finds the one to suggest — at most one per type. `?is_default=true` lists the editor's block defaults, which are never a page's starting point.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} id - Exact template id.
     * @param {string} label - Exact label. An equality, not a search — there is no substring search on this route.
     * @param {string} description - Exact description text. An equality, so it is the round-trip of the value a picker already showed, not a search.
     * @param {string} pageBundle - Exact page type the template is offered on. A template offered everywhere has no page_bundle and is not returned by this filter.
     * @param {string} fieldName - Exact field the template is offered in.
     * @param {boolean} isDefault - Whether the template is the page editor's block default: auto-applied when a block of its type is added. Says nothing about new pages.
     * @param {boolean} isPageDefault - Whether the template is the starting point for new pages of its page_bundle. With `page_bundle`, it answers at most one template.
     * @param {string} createdBy - Exact user id of whoever saved the template.
     * @param {string} createdAt - Exact creation timestamp, RFC 3339. Equality only — there is no range operator here, so walk the list with `order` instead.
     * @param {string} updatedAt - Exact last-change timestamp, RFC 3339. Equality only.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; created_by?: string; description?: string; field_name?: string; id?: string; is_default?: boolean; is_page_default?: boolean; label?: string; page_bundle?: string; updated_at?: string; [key: string]: any }; items?: Models.PageTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplatesList(limit?: number, offset?: number, order?: string, id?: string, label?: string, description?: string, pageBundle?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, createdBy?: string, createdAt?: string, updatedAt?: string): Promise<{ filter?: { created_at?: string; created_by?: string; description?: string; field_name?: string; id?: string; is_default?: boolean; is_page_default?: boolean; label?: string; page_bundle?: string; updated_at?: string; [key: string]: any }; items?: Models.PageTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesTemplatesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, label?: string, description?: string, pageBundle?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, createdBy?: string, createdAt?: string, updatedAt?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: { created_at?: string; created_by?: string; description?: string; field_name?: string; id?: string; is_default?: boolean; is_page_default?: boolean; label?: string; page_bundle?: string; updated_at?: string; [key: string]: any }; items?: Models.PageTemplate[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, label?: string, description?: string, pageBundle?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, createdBy?: string, createdAt?: string, updatedAt?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, label?: string, description?: string, pageBundle?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, createdBy?: string, createdAt?: string, updatedAt?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                label: rest[3] as string,
                description: rest[4] as string,
                pageBundle: rest[5] as string,
                fieldName: rest[6] as string,
                isDefault: rest[7] as boolean,
                isPageDefault: rest[8] as boolean,
                createdBy: rest[9] as string,
                createdAt: rest[10] as string,
                updatedAt: rest[11] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const label = params.label;
        const description = params.description;
        const pageBundle = params.pageBundle;
        const fieldName = params.fieldName;
        const isDefault = params.isDefault;
        const isPageDefault = params.isPageDefault;
        const createdBy = params.createdBy;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;


        const apiPath = '/v1/pages/templates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "label", label);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "page_bundle", pageBundle);
        Client.appendQuery(uri, "field_name", fieldName);
        Client.appendQuery(uri, "is_default", isDefault);
        Client.appendQuery(uri, "is_page_default", isPageDefault);
        Client.appendQuery(uri, "created_by", createdBy);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);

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
     * Removes the template row outright. This is the one delete in the app that is not a tombstone — `templates` carries no `deleted_at` — so it cannot be undone and the id will not come back. Nothing else breaks by it: pages built from the template hold their own copy of the blocks and never referenced the row.
     *
     * @param {string} params.id - The template id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    pagesTemplatesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Removes the template row outright. This is the one delete in the app that is not a tombstone — `templates` carries no `deleted_at` — so it cannot be undone and the id will not come back. Nothing else breaks by it: pages built from the template hold their own copy of the blocks and never referenced the row.
     *
     * @param {string} id - The template id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplatesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    pagesTemplatesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/pages/templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The blocks a page would START from if an editor picked this template — read it to preview the insert. A template is a COPY source, the opposite of a library item: nothing links back from the pages already built from it, so this tells you what future pages get and nothing about existing ones.
     *
     * @param {string} params.id - The template id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     */
    pagesTemplatesGet(params: { id: string }): Promise<Models.PageTemplate>;
    /**
     * The blocks a page would START from if an editor picked this template — read it to preview the insert. A template is a COPY source, the opposite of a library item: nothing links back from the pages already built from it, so this tells you what future pages get and nothing about existing ones.
     *
     * @param {string} id - The template id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplatesGet(id: string): Promise<Models.PageTemplate>;
    pagesTemplatesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PageTemplate> {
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

        const apiPath = '/v1/pages/templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Edits what a future page will start from. Because templates copy rather than share, this reaches nothing that already exists — pages built from it keep the blocks they were handed, which is exactly the property that makes a template safe to edit and a library item dangerous. Two fields mark a template, and they mean different things: `is_default` is the page editor's block default (auto-applied when a block of its type is added, so only for a single-block template), and `is_page_default` is the starting point a "new page" dialog suggests for its `page_bundle`. A type has at most one starting point: naming a second answers 409 with the one in the way in `details.existing`, so unset it there first.
     *
     * @param {string} params.id - The template id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.description - A sentence about when to reach for it, shown next to the label.
     * @param {string} params.fieldName - The field this template is offered in. Null offers it in every field.
     * @param {boolean} params.isDefault - The page editor's block default: auto-apply this template when a block of its type is added. Only for a single-block template; true on a template of several blocks answers 400.
     * @param {boolean} params.isPageDefault - Make this template the starting point a "new page" dialog suggests for its `page_bundle`, or stop it being one. Null means false. Needs a `page_bundle`; a second starting point for the same type answers 409.
     * @param {string} params.label - What the template is called in the picker.
     * @param {string} params.pageBundle - The page type this template is offered on. Null offers it on every page type — refused while the template is the starting point of its type.
     * @param {Models.PageBlockTree[]} params.tree - The blocks the template inserts, in order. Replaces the stored tree completely.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     */
    pagesTemplatesPatch(params: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string }): Promise<Models.PageTemplate>;
    /**
     * Edits what a future page will start from. Because templates copy rather than share, this reaches nothing that already exists — pages built from it keep the blocks they were handed, which is exactly the property that makes a template safe to edit and a library item dangerous. Two fields mark a template, and they mean different things: `is_default` is the page editor's block default (auto-applied when a block of its type is added, so only for a single-block template), and `is_page_default` is the starting point a "new page" dialog suggests for its `page_bundle`. A type has at most one starting point: naming a second answers 409 with the one in the way in `details.existing`, so unset it there first.
     *
     * @param {string} id - The template id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} description - A sentence about when to reach for it, shown next to the label.
     * @param {string} fieldName - The field this template is offered in. Null offers it in every field.
     * @param {boolean} isDefault - The page editor's block default: auto-apply this template when a block of its type is added. Only for a single-block template; true on a template of several blocks answers 400.
     * @param {boolean} isPageDefault - Make this template the starting point a "new page" dialog suggests for its `page_bundle`, or stop it being one. Null means false. Needs a `page_bundle`; a second starting point for the same type answers 409.
     * @param {string} label - What the template is called in the picker.
     * @param {string} pageBundle - The page type this template is offered on. Null offers it on every page type — refused while the template is the starting point of its type.
     * @param {Models.PageBlockTree[]} tree - The blocks the template inserts, in order. Replaces the stored tree completely.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplatesPatch(id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string): Promise<Models.PageTemplate>;
    pagesTemplatesPatch(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (boolean)?, (boolean)?, (string)?, (string)?, (Models.PageBlockTree[])?, (string)?]    
    ): Promise<Models.PageTemplate> {
        let params: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                description: rest[1] as string,
                fieldName: rest[2] as string,
                isDefault: rest[3] as boolean,
                isPageDefault: rest[4] as boolean,
                label: rest[5] as string,
                pageBundle: rest[6] as string,
                tree: rest[7] as Models.PageBlockTree[],
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const description = params.description;
        const fieldName = params.fieldName;
        const isDefault = params.isDefault;
        const isPageDefault = params.isPageDefault;
        const label = params.label;
        const pageBundle = params.pageBundle;
        const tree = params.tree;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof fieldName !== 'undefined') {
            apiPayload['field_name'] = fieldName;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof isPageDefault !== 'undefined') {
            apiPayload['is_page_default'] = isPageDefault;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof pageBundle !== 'undefined') {
            apiPayload['page_bundle'] = pageBundle;
        }
        if (typeof tree !== 'undefined') {
            apiPayload['tree'] = Client.toWireKeys(tree, {"fragmentName":{"wire":"fragment_name","children":null},"propsI18n":{"wire":"props_i18n","children":null}});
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
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Edits what a future page will start from. Because templates copy rather than share, this reaches nothing that already exists — pages built from it keep the blocks they were handed, which is exactly the property that makes a template safe to edit and a library item dangerous. Two fields mark a template, and they mean different things: `is_default` is the page editor's block default (auto-applied when a block of its type is added, so only for a single-block template), and `is_page_default` is the starting point a "new page" dialog suggests for its `page_bundle`. A type has at most one starting point: naming a second answers 409 with the one in the way in `details.existing`, so unset it there first.
     *
     * @param {string} params.id - The template id.
     * @param {{ id: string; name?: string }} params.actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} params.description - A sentence about when to reach for it, shown next to the label.
     * @param {string} params.fieldName - The field this template is offered in. Null offers it in every field.
     * @param {boolean} params.isDefault - The page editor's block default: auto-apply this template when a block of its type is added. Only for a single-block template; true on a template of several blocks answers 400.
     * @param {boolean} params.isPageDefault - Make this template the starting point a "new page" dialog suggests for its `page_bundle`, or stop it being one. Null means false. Needs a `page_bundle`; a second starting point for the same type answers 409.
     * @param {string} params.label - What the template is called in the picker.
     * @param {string} params.pageBundle - The page type this template is offered on. Null offers it on every page type — refused while the template is the starting point of its type.
     * @param {Models.PageBlockTree[]} params.tree - The blocks the template inserts, in order. Replaces the stored tree completely.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     */
    pagesTemplatesUpdate(params: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string }): Promise<Models.PageTemplate>;
    /**
     * Edits what a future page will start from. Because templates copy rather than share, this reaches nothing that already exists — pages built from it keep the blocks they were handed, which is exactly the property that makes a template safe to edit and a library item dangerous. Two fields mark a template, and they mean different things: `is_default` is the page editor's block default (auto-applied when a block of its type is added, so only for a single-block template), and `is_page_default` is the starting point a "new page" dialog suggests for its `page_bundle`. A type has at most one starting point: naming a second answers 409 with the one in the way in `details.existing`, so unset it there first.
     *
     * @param {string} id - The template id.
     * @param {{ id: string; name?: string }} actor - Optional. The person a server acts for, so steps, comments and edit states carry their name. Attribution, not a credential: when the gateway names the acting person, that person wins and `_actor` only lends a name to the same id; otherwise `_actor` names the actor; without either, the actor is the identity the call was made with. A caller that presents the person's own token names the same id as that token's subject, so reads, which have no body, resolve to the same person.
     * @param {string} description - A sentence about when to reach for it, shown next to the label.
     * @param {string} fieldName - The field this template is offered in. Null offers it in every field.
     * @param {boolean} isDefault - The page editor's block default: auto-apply this template when a block of its type is added. Only for a single-block template; true on a template of several blocks answers 400.
     * @param {boolean} isPageDefault - Make this template the starting point a "new page" dialog suggests for its `page_bundle`, or stop it being one. Null means false. Needs a `page_bundle`; a second starting point for the same type answers 409.
     * @param {string} label - What the template is called in the picker.
     * @param {string} pageBundle - The page type this template is offered on. Null offers it on every page type — refused while the template is the starting point of its type.
     * @param {Models.PageBlockTree[]} tree - The blocks the template inserts, in order. Replaces the stored tree completely.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PageTemplate>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesTemplatesUpdate(id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string): Promise<Models.PageTemplate>;
    pagesTemplatesUpdate(
        paramsOrFirst: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string } | string,
        ...rest: [({ id: string; name?: string })?, (string)?, (string)?, (boolean)?, (boolean)?, (string)?, (string)?, (Models.PageBlockTree[])?, (string)?]    
    ): Promise<Models.PageTemplate> {
        let params: { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: { id: string; name?: string }, description?: string, fieldName?: string, isDefault?: boolean, isPageDefault?: boolean, label?: string, pageBundle?: string, tree?: Models.PageBlockTree[], idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as { id: string; name?: string },
                description: rest[1] as string,
                fieldName: rest[2] as string,
                isDefault: rest[3] as boolean,
                isPageDefault: rest[4] as boolean,
                label: rest[5] as string,
                pageBundle: rest[6] as string,
                tree: rest[7] as Models.PageBlockTree[],
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const description = params.description;
        const fieldName = params.fieldName;
        const isDefault = params.isDefault;
        const isPageDefault = params.isPageDefault;
        const label = params.label;
        const pageBundle = params.pageBundle;
        const tree = params.tree;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pages/templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['_actor'] = actor;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof fieldName !== 'undefined') {
            apiPayload['field_name'] = fieldName;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof isPageDefault !== 'undefined') {
            apiPayload['is_page_default'] = isPageDefault;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof pageBundle !== 'undefined') {
            apiPayload['page_bundle'] = pageBundle;
        }
        if (typeof tree !== 'undefined') {
            apiPayload['tree'] = Client.toWireKeys(tree, {"fragmentName":{"wire":"fragment_name","children":null},"propsI18n":{"wire":"props_i18n","children":null}});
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
     * Discovery for the vocabulary routes: the enums this app publishes, each with its name, its title and what it is for, and none of them unpacked — the permitted values are not on this route, only on the one that serves a single vocabulary. Names: edit-state-statuses, page-statuses, sites, translation-statuses. Fetch one with GET /pages/vocabularies/{name}; a client holding the qualified pair 'pages.<name>' builds that URL from the pair alone.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.PagesVocabularyIndex>}
     */
    pagesVocabulariesList(): Promise<Models.PagesVocabularyIndex> {

        const apiPath = '/v1/pages/vocabularies';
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
     * One vocabulary unpacked: every value the column permits, each with the title to show for it, the sentence explaining it and the badge tone to render it in — everything a select or a status pill needs, so nothing downstream keeps its own copy of the labels. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is the order a select should offer. 'closed' says the set is exhaustive, so a value outside it is stale data rather than a missing label. Names: edit-state-statuses, page-statuses, sites, translation-statuses.
     *
     * @param {PagesVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PagesVocabulary>}
     */
    pagesVocabulariesGet(params: { name: PagesVocabulariesGetName }): Promise<Models.PagesVocabulary>;
    /**
     * One vocabulary unpacked: every value the column permits, each with the title to show for it, the sentence explaining it and the badge tone to render it in — everything a select or a status pill needs, so nothing downstream keeps its own copy of the labels. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is the order a select should offer. 'closed' says the set is exhaustive, so a value outside it is stale data rather than a missing label. Names: edit-state-statuses, page-statuses, sites, translation-statuses.
     *
     * @param {PagesVocabulariesGetName} name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PagesVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesVocabulariesGet(name: PagesVocabulariesGetName): Promise<Models.PagesVocabulary>;
    pagesVocabulariesGet(
        paramsOrFirst: { name: PagesVocabulariesGetName } | PagesVocabulariesGetName    
    ): Promise<Models.PagesVocabulary> {
        let params: { name: PagesVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: PagesVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as PagesVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/pages/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
