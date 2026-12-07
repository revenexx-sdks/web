import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class PagesDelivery {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * One call gives a theme its whole chrome: header, footer and account navigation, each under the key the theme looks it up by. This route reads no filter — fetch all of them once and index by `id`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    pagesDeliveryMenus(params?: { limit?: number, offset?: number, order?: string }): Promise<{}>;
    /**
     * One call gives a theme its whole chrome: header, footer and account navigation, each under the key the theme looks it up by. This route reads no filter — fetch all of them once and index by `id`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryMenus(limit?: number, offset?: number, order?: string): Promise<{}>;
    pagesDeliveryMenus(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{}> {
        let params: { limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/pages/delivery/menus';
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        if (typeof order !== 'undefined') {
            apiPayload['order'] = order;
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
     * What a storefront calls to render a URL: `GET /pages/delivery/page?slug=about-us&langcode=de`. Send exactly one selector — `slug` or `id`. `slug` is matched against the page and then against its translations, so a localized URL resolves to its page. Only the PUBLISHED revision is served, so an edit in progress never leaks. What comes back is finished rather than raw: `langcode` is resolved field by field with the page's source language behind it, blocks whose publish window has not opened or has already closed are left out, and every library reference is expanded into the subtree it points at — so a renderer walks the tree it is given and makes no second call for any of it.
     *
     * @param {string} params.slug - The page slug, or the slug of one of its translations, without a leading slash — the path segment the storefront routes. Either this or `id`.
     * @param {string} params.id - The page id, for a storefront that already holds one (from `GET /pages/delivery/pages`). Either this or `slug`.
     * @param {string} params.langcode - Language to resolve the tree for, e.g. `de`. Falls back to the page's source language per field, so a partly translated page still renders whole.
     * @param {string} params.audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} params.consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     */
    pagesDeliveryPage(params?: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string }): Promise<Models.DeliveryPage>;
    /**
     * What a storefront calls to render a URL: `GET /pages/delivery/page?slug=about-us&langcode=de`. Send exactly one selector — `slug` or `id`. `slug` is matched against the page and then against its translations, so a localized URL resolves to its page. Only the PUBLISHED revision is served, so an edit in progress never leaks. What comes back is finished rather than raw: `langcode` is resolved field by field with the page's source language behind it, blocks whose publish window has not opened or has already closed are left out, and every library reference is expanded into the subtree it points at — so a renderer walks the tree it is given and makes no second call for any of it.
     *
     * @param {string} slug - The page slug, or the slug of one of its translations, without a leading slash — the path segment the storefront routes. Either this or `id`.
     * @param {string} id - The page id, for a storefront that already holds one (from `GET /pages/delivery/pages`). Either this or `slug`.
     * @param {string} langcode - Language to resolve the tree for, e.g. `de`. Falls back to the page's source language per field, so a partly translated page still renders whole.
     * @param {string} audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPage(slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string): Promise<Models.DeliveryPage>;
    pagesDeliveryPage(
        paramsOrFirst?: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.DeliveryPage> {
        let params: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string };
        } else {
            params = {
                slug: paramsOrFirst as string,
                id: rest[0] as string,
                langcode: rest[1] as string,
                audiences: rest[2] as string,
                consents: rest[3] as string            
            };
        }
        
        const slug = params.slug;
        const id = params.id;
        const langcode = params.langcode;
        const audiences = params.audiences;
        const consents = params.consents;


        const apiPath = '/v1/pages/delivery/page';
        const apiPayload: Payload = {};
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof id !== 'undefined') {
            apiPayload['id'] = id;
        }
        if (typeof langcode !== 'undefined') {
            apiPayload['langcode'] = langcode;
        }
        if (typeof audiences !== 'undefined') {
            apiPayload['audiences'] = audiences;
        }
        if (typeof consents !== 'undefined') {
            apiPayload['consents'] = consents;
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
     * The route a sitemap, a static build or a link picker is generated from. Only pages that can be delivered — published AND pointing at the revision a publish wrote, so a page created under a "published" default and never published is not listed — and never a soft-deleted one; `filter` echoes the predicates the route applies on its own. A `?status=` of your own is ignored: this route is the published view by definition. Each page comes with its addresses in every language, the storefront route it is served at when that is not its slug, when it went live, whether it may be indexed, and whether it renders as another record's template. `?updated_since=` keeps a rebuild to the pages that changed. A page that stops being published drops out of this list; that is announced as `page.unpublished`, `page.archived` or `page.trashed`, and a page deleted outright as `page.deleted`, each with the page id as `topic_id`.
     *
     * @param {number} params.limit - Page size (default 100, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.bundle - Exact page type — how a theme asks for just its landing pages. The value set belongs to the active theme.
     * @param {string} params.updatedSince - Only pages whose record changed at or after this moment (`updated_at`). A publish, a status change and a restore all change it. Anything that is not an ISO 8601 date-time is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    pagesDeliveryPages(params?: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string }): Promise<{}>;
    /**
     * The route a sitemap, a static build or a link picker is generated from. Only pages that can be delivered — published AND pointing at the revision a publish wrote, so a page created under a "published" default and never published is not listed — and never a soft-deleted one; `filter` echoes the predicates the route applies on its own. A `?status=` of your own is ignored: this route is the published view by definition. Each page comes with its addresses in every language, the storefront route it is served at when that is not its slug, when it went live, whether it may be indexed, and whether it renders as another record's template. `?updated_since=` keeps a rebuild to the pages that changed. A page that stops being published drops out of this list; that is announced as `page.unpublished`, `page.archived` or `page.trashed`, and a page deleted outright as `page.deleted`, each with the page id as `topic_id`.
     *
     * @param {number} limit - Page size (default 100, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} bundle - Exact page type — how a theme asks for just its landing pages. The value set belongs to the active theme.
     * @param {string} updatedSince - Only pages whose record changed at or after this moment (`updated_at`). A publish, a status change and a restore all change it. Anything that is not an ISO 8601 date-time is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPages(limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string): Promise<{}>;
    pagesDeliveryPages(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?]    
    ): Promise<{}> {
        let params: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                bundle: rest[2] as string,
                updatedSince: rest[3] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const bundle = params.bundle;
        const updatedSince = params.updatedSince;


        const apiPath = '/v1/pages/delivery/pages';
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        if (typeof order !== 'undefined') {
            apiPayload['order'] = order;
        }
        if (typeof bundle !== 'undefined') {
            apiPayload['bundle'] = bundle;
        }
        if (typeof updatedSince !== 'undefined') {
            apiPayload['updated_since'] = updatedSince;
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
     * What a storefront asks on every page: the pop-ups switched on, inside their window and visible to this visitor — `audiences` and `consents` as for a page; anonymous sees only those naming no audience — with their content resolved in `langcode`. The storefront applies the trigger and the frequency and posts impressions and clicks to the campaigns app (`POST /v1/campaigns/touches`).
     *
     * @param {string} params.langcode - Language to resolve the content for. Falls back to the source language.
     * @param {string} params.audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} params.consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPopups>}
     */
    pagesDeliveryPopups(params?: { langcode?: string, audiences?: string, consents?: string }): Promise<Models.DeliveryPopups>;
    /**
     * What a storefront asks on every page: the pop-ups switched on, inside their window and visible to this visitor — `audiences` and `consents` as for a page; anonymous sees only those naming no audience — with their content resolved in `langcode`. The storefront applies the trigger and the frequency and posts impressions and clicks to the campaigns app (`POST /v1/campaigns/touches`).
     *
     * @param {string} langcode - Language to resolve the content for. Falls back to the source language.
     * @param {string} audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPopups>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPopups(langcode?: string, audiences?: string, consents?: string): Promise<Models.DeliveryPopups>;
    pagesDeliveryPopups(
        paramsOrFirst?: { langcode?: string, audiences?: string, consents?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.DeliveryPopups> {
        let params: { langcode?: string, audiences?: string, consents?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { langcode?: string, audiences?: string, consents?: string };
        } else {
            params = {
                langcode: paramsOrFirst as string,
                audiences: rest[0] as string,
                consents: rest[1] as string            
            };
        }
        
        const langcode = params.langcode;
        const audiences = params.audiences;
        const consents = params.consents;


        const apiPath = '/v1/pages/delivery/popups';
        const apiPayload: Payload = {};
        if (typeof langcode !== 'undefined') {
            apiPayload['langcode'] = langcode;
        }
        if (typeof audiences !== 'undefined') {
            apiPayload['audiences'] = audiences;
        }
        if (typeof consents !== 'undefined') {
            apiPayload['consents'] = consents;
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
     * The same shape `GET /pages/delivery/page` answers, built from the UNPUBLISHED working copy instead of the published revision — so a reviewer without an editor account sees exactly what the storefront would render.
     *
     * @param {string} params.token - The token handed out by POST /pages/editor/{page_id}/preview-grant.
     * @param {string} params.langcode - Language to resolve the tree for. Falls back to the page's source language, per field.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     */
    pagesDeliveryPreview(params: { token: string, langcode?: string }): Promise<Models.DeliveryPage>;
    /**
     * The same shape `GET /pages/delivery/page` answers, built from the UNPUBLISHED working copy instead of the published revision — so a reviewer without an editor account sees exactly what the storefront would render.
     *
     * @param {string} token - The token handed out by POST /pages/editor/{page_id}/preview-grant.
     * @param {string} langcode - Language to resolve the tree for. Falls back to the page's source language, per field.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPreview(token: string, langcode?: string): Promise<Models.DeliveryPage>;
    pagesDeliveryPreview(
        paramsOrFirst: { token: string, langcode?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.DeliveryPage> {
        let params: { token: string, langcode?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { token: string, langcode?: string };
        } else {
            params = {
                token: paramsOrFirst as string,
                langcode: rest[0] as string            
            };
        }
        
        const token = params.token;
        const langcode = params.langcode;

        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/pages/delivery/preview/{token}'.replace('{token}', String(token));
        const apiPayload: Payload = {};
        if (typeof langcode !== 'undefined') {
            apiPayload['langcode'] = langcode;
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
     * What a theme styles the whole storefront with, in one object keyed by setting name. `appearance`, `design` and `customCss` are always present — `null` when the tenant has not set them, which is the theme's cue to use its own default — and any other key the tenant set is answered alongside them.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultDeliverySiteSettings>}
     */
    pagesDeliverySiteSettings(): Promise<Models.DefaultDeliverySiteSettings> {

        const apiPath = '/v1/pages/delivery/site-settings';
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
     * Which page a product or a category renders with: `GET /pages/delivery/template?type=product&id=5137` answers `{ "slug": "product-detail" }`, and the theme then renders that page through `GET /pages/delivery/page`. 404 means "use the default template" — no page is assigned, or the one assigned is hidden or not published, so a visitor is never sent to a page delivery would refuse.
     *
     * @param {string} params.type - The kind of record: `product`, `category`, …
     * @param {string} params.id - The record's id in the app that owns it.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryTemplate>}
     */
    pagesDeliveryTemplate(params?: { type?: string, id?: string }): Promise<Models.DeliveryTemplate>;
    /**
     * Which page a product or a category renders with: `GET /pages/delivery/template?type=product&id=5137` answers `{ "slug": "product-detail" }`, and the theme then renders that page through `GET /pages/delivery/page`. 404 means "use the default template" — no page is assigned, or the one assigned is hidden or not published, so a visitor is never sent to a page delivery would refuse.
     *
     * @param {string} type - The kind of record: `product`, `category`, …
     * @param {string} id - The record's id in the app that owns it.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryTemplate>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryTemplate(type?: string, id?: string): Promise<Models.DeliveryTemplate>;
    pagesDeliveryTemplate(
        paramsOrFirst?: { type?: string, id?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.DeliveryTemplate> {
        let params: { type?: string, id?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { type?: string, id?: string };
        } else {
            params = {
                type: paramsOrFirst as string,
                id: rest[0] as string            
            };
        }
        
        const type = params.type;
        const id = params.id;


        const apiPath = '/v1/pages/delivery/template';
        const apiPayload: Payload = {};
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof id !== 'undefined') {
            apiPayload['id'] = id;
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
     * One value that changes after every write that could change what the other delivery reads answer: a publish, a page hidden or deleted, a menu, a library item, a site setting or a template assignment written. A storefront that keeps delivery answers in its own memory polls this every few seconds and drops them when the value changes. Editor steps short of publishing leave it as it was. `"0"` until the tenant first wrote anything.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryVersion>}
     */
    pagesDeliveryVersion(): Promise<Models.DeliveryVersion> {

        const apiPath = '/v1/pages/delivery/version';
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
}
