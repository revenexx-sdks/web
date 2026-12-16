import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PageSite } from '../enums/page-site';

export class PagesDelivery {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * One call gives a theme its whole chrome: header, footer and account navigation, each under the key the theme looks it up by — of one site, the shop unless `site` says `sales-portal`. Fetch all of them once and index by `id`. A Sales Portal menu answers its typed items: a `page` item carries `page` (`id`, `title`, `slug`, `route`) while that page is published in the portal and is left out while it is not; `builtin` and `link` items come as stored, `hidden` included, so the portal shows its screens in the tenant's order and leaves out the hidden ones. A tenant without a `main` menu gets no entry, which is the portal's cue to show its own default navigation.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {PageSite} params.site - The site whose menus are answered: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.DeliveryMenu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesDeliveryMenus(params?: { limit?: number, offset?: number, order?: string, site?: PageSite }): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.DeliveryMenu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * One call gives a theme its whole chrome: header, footer and account navigation, each under the key the theme looks it up by — of one site, the shop unless `site` says `sales-portal`. Fetch all of them once and index by `id`. A Sales Portal menu answers its typed items: a `page` item carries `page` (`id`, `title`, `slug`, `route`) while that page is published in the portal and is left out while it is not; `builtin` and `link` items come as stored, `hidden` included, so the portal shows its screens in the tenant's order and leaves out the hidden ones. A tenant without a `main` menu gets no entry, which is the portal's cue to show its own default navigation.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {PageSite} site - The site whose menus are answered: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.DeliveryMenu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryMenus(limit?: number, offset?: number, order?: string, site?: PageSite): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.DeliveryMenu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesDeliveryMenus(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, site?: PageSite } | number,
        ...rest: [(number)?, (string)?, (PageSite)?]    
    ): Promise<{ filter?: { deleted_at?: null; site?: 'shop' | 'sales-portal'; [key: string]: any }; items?: Models.DeliveryMenu[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/pages/delivery/menus';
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
     * What a storefront calls to render a URL: `GET /pages/delivery/page?slug=about-us&langcode=de`. Send exactly one selector — `slug`, `route` or `id`. `slug` is matched against the page and then against its translations, so a localized URL resolves to its page; `route` finds the page served at a route, `/` being the home. Only pages of one site are answered — the shop unless `site` says `sales-portal` — so the shop never serves a portal page, by any selector. The portal reads its home page "Heute" as `?site=sales-portal&route=/`; its block fields are the regions the tenant edits around the fixed parts of that screen. Only the PUBLISHED revision is served, so an edit in progress never leaks. What comes back is finished rather than raw: `langcode` is resolved field by field with the page's source language behind it, blocks whose publish window has not opened or has already closed are left out, and every library reference is expanded into the subtree it points at — so a renderer walks the tree it is given and makes no second call for any of it.
     *
     * @param {string} params.slug - The page slug, or the slug of one of its translations, without a leading slash — the path segment the storefront routes. Either this or `id`.
     * @param {string} params.id - The page id, for a storefront that already holds one (from `GET /pages/delivery/pages`). Either this or `slug`.
     * @param {string} params.langcode - Language to resolve the tree for, e.g. `de`. Falls back to the page's source language per field, so a partly translated page still renders whole.
     * @param {string} params.audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} params.consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @param {string} params.route - The route the page is served at — `/` for the home, as `route` on the page says. Either this, `slug` or `id`.
     * @param {PageSite} params.site - The site the page is read from: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     */
    pagesDeliveryPage(params?: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string, route?: string, site?: PageSite }): Promise<Models.DeliveryPage>;
    /**
     * What a storefront calls to render a URL: `GET /pages/delivery/page?slug=about-us&langcode=de`. Send exactly one selector — `slug`, `route` or `id`. `slug` is matched against the page and then against its translations, so a localized URL resolves to its page; `route` finds the page served at a route, `/` being the home. Only pages of one site are answered — the shop unless `site` says `sales-portal` — so the shop never serves a portal page, by any selector. The portal reads its home page "Heute" as `?site=sales-portal&route=/`; its block fields are the regions the tenant edits around the fixed parts of that screen. Only the PUBLISHED revision is served, so an edit in progress never leaks. What comes back is finished rather than raw: `langcode` is resolved field by field with the page's source language behind it, blocks whose publish window has not opened or has already closed are left out, and every library reference is expanded into the subtree it points at — so a renderer walks the tree it is given and makes no second call for any of it.
     *
     * @param {string} slug - The page slug, or the slug of one of its translations, without a leading slash — the path segment the storefront routes. Either this or `id`.
     * @param {string} id - The page id, for a storefront that already holds one (from `GET /pages/delivery/pages`). Either this or `slug`.
     * @param {string} langcode - Language to resolve the tree for, e.g. `de`. Falls back to the page's source language per field, so a partly translated page still renders whole.
     * @param {string} audiences - Comma-separated audience codes the visitor belongs to, as the storefront resolved them for a signed-in contact (`POST /v1/audiences/memberships`). Absent means an anonymous visitor: only blocks naming no audience are shown.
     * @param {string} consents - Comma-separated consent purposes the consent manager holds for the visitor. A block or pop-up that names a `consent_purpose` is shown only when it is in this list.
     * @param {string} route - The route the page is served at — `/` for the home, as `route` on the page says. Either this, `slug` or `id`.
     * @param {PageSite} site - The site the page is read from: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeliveryPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPage(slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string, route?: string, site?: PageSite): Promise<Models.DeliveryPage>;
    pagesDeliveryPage(
        paramsOrFirst?: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string, route?: string, site?: PageSite } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (PageSite)?]    
    ): Promise<Models.DeliveryPage> {
        let params: { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string, route?: string, site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug?: string, id?: string, langcode?: string, audiences?: string, consents?: string, route?: string, site?: PageSite };
        } else {
            params = {
                slug: paramsOrFirst as string,
                id: rest[0] as string,
                langcode: rest[1] as string,
                audiences: rest[2] as string,
                consents: rest[3] as string,
                route: rest[4] as string,
                site: rest[5] as PageSite            
            };
        }
        
        const slug = params.slug;
        const id = params.id;
        const langcode = params.langcode;
        const audiences = params.audiences;
        const consents = params.consents;
        const route = params.route;
        const site = params.site;


        const apiPath = '/v1/pages/delivery/page';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "slug", slug);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "route", route);
        Client.appendQuery(uri, "site", site);
        Client.appendQuery(uri, "langcode", langcode);
        Client.appendQuery(uri, "audiences", audiences);
        Client.appendQuery(uri, "consents", consents);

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
     * The route a sitemap, a static build or a link picker is generated from. Only pages that can be delivered — published AND pointing at the revision a publish wrote, so a page created under a "published" default and never published is not listed — and never a soft-deleted one; `filter` echoes the predicates the route applies on its own. A `?status=` of your own is ignored: this route is the published view by definition. Each page comes with its addresses in every language, the storefront route it is served at when that is not its slug, when it went live, whether it may be indexed, and whether it renders as another record's template. `?updated_since=` keeps a rebuild to the pages that changed. A page that stops being published drops out of this list; that is announced as `page.unpublished`, `page.archived` or `page.trashed`, and a page deleted outright as `page.deleted`, each with the page id as `topic_id`.
     *
     * @param {number} params.limit - Page size (default 100, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} params.bundle - Exact page type — how a theme asks for just its landing pages. The value set belongs to the active theme.
     * @param {string} params.updatedSince - Only pages whose record changed at or after this moment (`updated_at`). A publish, a status change and a restore all change it. Anything that is not an ISO 8601 date-time is refused with 400.
     * @param {PageSite} params.site - The site whose published pages are listed — a shop sitemap leaves it out and lists the shop only: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; deleted_at?: null; site?: 'shop' | 'sales-portal'; status?: 'published'; updated_since?: string; [key: string]: any }; items?: Models.DeliveryPageRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    pagesDeliveryPages(params?: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string, site?: PageSite }): Promise<{ filter?: { bundle?: string; deleted_at?: null; site?: 'shop' | 'sales-portal'; status?: 'published'; updated_since?: string; [key: string]: any }; items?: Models.DeliveryPageRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The route a sitemap, a static build or a link picker is generated from. Only pages that can be delivered — published AND pointing at the revision a publish wrote, so a page created under a "published" default and never published is not listed — and never a soft-deleted one; `filter` echoes the predicates the route applies on its own. A `?status=` of your own is ignored: this route is the published view by definition. Each page comes with its addresses in every language, the storefront route it is served at when that is not its slug, when it went live, whether it may be indexed, and whether it renders as another record's template. `?updated_since=` keeps a rebuild to the pages that changed. A page that stops being published drops out of this list; that is announced as `page.unpublished`, `page.archived` or `page.trashed`, and a page deleted outright as `page.deleted`, each with the page id as `topic_id`.
     *
     * @param {number} limit - Page size (default 100, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. A column this entity does not have, or any other shape, is refused with 400.
     * @param {string} bundle - Exact page type — how a theme asks for just its landing pages. The value set belongs to the active theme.
     * @param {string} updatedSince - Only pages whose record changed at or after this moment (`updated_at`). A publish, a status change and a restore all change it. Anything that is not an ISO 8601 date-time is refused with 400.
     * @param {PageSite} site - The site whose published pages are listed — a shop sitemap leaves it out and lists the shop only: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { bundle?: string; deleted_at?: null; site?: 'shop' | 'sales-portal'; status?: 'published'; updated_since?: string; [key: string]: any }; items?: Models.DeliveryPageRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliveryPages(limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string, site?: PageSite): Promise<{ filter?: { bundle?: string; deleted_at?: null; site?: 'shop' | 'sales-portal'; status?: 'published'; updated_since?: string; [key: string]: any }; items?: Models.DeliveryPageRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    pagesDeliveryPages(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string, site?: PageSite } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (PageSite)?]    
    ): Promise<{ filter?: { bundle?: string; deleted_at?: null; site?: 'shop' | 'sales-portal'; status?: 'published'; updated_since?: string; [key: string]: any }; items?: Models.DeliveryPageRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string, site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, bundle?: string, updatedSince?: string, site?: PageSite };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                bundle: rest[2] as string,
                updatedSince: rest[3] as string,
                site: rest[4] as PageSite            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const bundle = params.bundle;
        const updatedSince = params.updatedSince;
        const site = params.site;


        const apiPath = '/v1/pages/delivery/pages';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "bundle", bundle);
        Client.appendQuery(uri, "updated_since", updatedSince);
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
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "langcode", langcode);
        Client.appendQuery(uri, "audiences", audiences);
        Client.appendQuery(uri, "consents", consents);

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

        const apiPath = '/v1/pages/delivery/preview/{token}'.replace('{token}', encodeURIComponent(Client.simpleValue(token)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "langcode", langcode);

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
     * What a theme styles the whole storefront with, in one object keyed by setting name, for one site — the shop unless `site` says `sales-portal`. `appearance`, `design` and `customCss` are always present — `null` when the tenant has not set them, which is the theme's cue to use its own default — and any other key the tenant set is answered alongside them.
     *
     * @param {PageSite} params.site - The site whose settings are answered: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultDeliverySiteSettings>}
     */
    pagesDeliverySiteSettings(params?: { site?: PageSite }): Promise<Models.DefaultDeliverySiteSettings>;
    /**
     * What a theme styles the whole storefront with, in one object keyed by setting name, for one site — the shop unless `site` says `sales-portal`. `appearance`, `design` and `customCss` are always present — `null` when the tenant has not set them, which is the theme's cue to use its own default — and any other key the tenant set is answered alongside them.
     *
     * @param {PageSite} site - The site whose settings are answered: `shop` (the default) or `sales-portal`. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DefaultDeliverySiteSettings>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pagesDeliverySiteSettings(site?: PageSite): Promise<Models.DefaultDeliverySiteSettings>;
    pagesDeliverySiteSettings(
        paramsOrFirst?: { site?: PageSite } | PageSite    
    ): Promise<Models.DefaultDeliverySiteSettings> {
        let params: { site?: PageSite };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('site' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { site?: PageSite };
        } else {
            params = {
                site: paramsOrFirst as PageSite            
            };
        }
        
        const site = params.site;


        const apiPath = '/v1/pages/delivery/site-settings';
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
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "type", type);
        Client.appendQuery(uri, "id", id);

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
