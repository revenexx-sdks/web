import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { NewsAnnouncementsListState } from '../enums/news-announcements-list-state';
import { NewsAnnouncementsListKind } from '../enums/news-announcements-list-kind';
import { Purpose } from '../enums/purpose';
import { Priority } from '../enums/priority';

export class NewsAnnouncements {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * A Cockpit user lists every announcement and message; a sales user their own, and those waiting for a release they may give. Filter by `state`, `kind`, `purpose`; a Cockpit user also by `author`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {NewsAnnouncementsListState} params.state - Only this state.
     * @param {NewsAnnouncementsListKind} params.kind - Only announcements or only messages.
     * @param {Purpose} params.purpose - Only service texts or only marketing.
     * @param {string} params.author - Cockpit users: only this author reference.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AnnouncementPage>}
     */
    newsAnnouncementsList(params?: { limit?: number, offset?: number, state?: NewsAnnouncementsListState, kind?: NewsAnnouncementsListKind, purpose?: Purpose, author?: string }): Promise<Models.AnnouncementPage>;
    /**
     * A Cockpit user lists every announcement and message; a sales user their own, and those waiting for a release they may give. Filter by `state`, `kind`, `purpose`; a Cockpit user also by `author`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {NewsAnnouncementsListState} state - Only this state.
     * @param {NewsAnnouncementsListKind} kind - Only announcements or only messages.
     * @param {Purpose} purpose - Only service texts or only marketing.
     * @param {string} author - Cockpit users: only this author reference.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AnnouncementPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsList(limit?: number, offset?: number, state?: NewsAnnouncementsListState, kind?: NewsAnnouncementsListKind, purpose?: Purpose, author?: string): Promise<Models.AnnouncementPage>;
    newsAnnouncementsList(
        paramsOrFirst?: { limit?: number, offset?: number, state?: NewsAnnouncementsListState, kind?: NewsAnnouncementsListKind, purpose?: Purpose, author?: string } | number,
        ...rest: [(number)?, (NewsAnnouncementsListState)?, (NewsAnnouncementsListKind)?, (Purpose)?, (string)?]    
    ): Promise<Models.AnnouncementPage> {
        let params: { limit?: number, offset?: number, state?: NewsAnnouncementsListState, kind?: NewsAnnouncementsListKind, purpose?: Purpose, author?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, state?: NewsAnnouncementsListState, kind?: NewsAnnouncementsListKind, purpose?: Purpose, author?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                state: rest[1] as NewsAnnouncementsListState,
                kind: rest[2] as NewsAnnouncementsListKind,
                purpose: rest[3] as Purpose,
                author: rest[4] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const state = params.state;
        const kind = params.kind;
        const purpose = params.purpose;
        const author = params.author;


        const apiPath = '/v1/news/announcements';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "purpose", purpose);
        Client.appendQuery(uri, "author", author);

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
     * A draft nobody else sees. A sales user names their own customers only and needs revenexx.news.announcements.manage; push or e-mail needs revenexx.news.announcements.notify; marketing is for Cockpit users. The author is recorded as `rep:<code>` or `operator:<subject>`.
     *
     * @param {string} params.title - The headline.
     * @param {{ name?: string; url: string }[]} params.attachments - 
     * @param {({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[]} params.audience - Whom it addresses.
     * @param {string} params.body - The text.
     * @param {string} params.imageUrl - A picture, as an https address.
     * @param {string} params.locale - The language it is written in.
     * @param {boolean} params.notifyEmail - E-mail on publication. Off by default; marketing e-mail is handed to the mailings app.
     * @param {boolean} params.notifyPush - Push on publication. Off by default; a sales user needs revenexx.news.announcements.notify.
     * @param {string} params.pinnedUntil - 
     * @param {Priority} params.priority - 
     * @param {string[]} params.productIds - Up to six products, in order.
     * @param {string} params.publishAt - Publish at this time instead of at once.
     * @param {Purpose} params.purpose - Marketing is published by Cockpit users only. Default service.
     * @param {boolean} params.requiresAck - Ask the reader to acknowledge it. Such an announcement shows in the inbox even when its category is muted.
     * @param {Record<string, { body?: string; title?: string }>} params.translations - Title and text per further language.
     * @param {string} params.validFrom - 
     * @param {string} params.validUntil - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsCreate(params: { title: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.Announcement>;
    /**
     * A draft nobody else sees. A sales user names their own customers only and needs revenexx.news.announcements.manage; push or e-mail needs revenexx.news.announcements.notify; marketing is for Cockpit users. The author is recorded as `rep:<code>` or `operator:<subject>`.
     *
     * @param {string} title - The headline.
     * @param {{ name?: string; url: string }[]} attachments - 
     * @param {({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[]} audience - Whom it addresses.
     * @param {string} body - The text.
     * @param {string} imageUrl - A picture, as an https address.
     * @param {string} locale - The language it is written in.
     * @param {boolean} notifyEmail - E-mail on publication. Off by default; marketing e-mail is handed to the mailings app.
     * @param {boolean} notifyPush - Push on publication. Off by default; a sales user needs revenexx.news.announcements.notify.
     * @param {string} pinnedUntil - 
     * @param {Priority} priority - 
     * @param {string[]} productIds - Up to six products, in order.
     * @param {string} publishAt - Publish at this time instead of at once.
     * @param {Purpose} purpose - Marketing is published by Cockpit users only. Default service.
     * @param {boolean} requiresAck - Ask the reader to acknowledge it. Such an announcement shows in the inbox even when its category is muted.
     * @param {Record<string, { body?: string; title?: string }>} translations - Title and text per further language.
     * @param {string} validFrom - 
     * @param {string} validUntil - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsCreate(title: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.Announcement>;
    newsAnnouncementsCreate(
        paramsOrFirst: { title: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [({ name?: string; url: string }[])?, (({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[])?, (string)?, (string)?, (string)?, (boolean)?, (boolean)?, (string)?, (Priority)?, (string[])?, (string)?, (Purpose)?, (boolean)?, (Record<string, { body?: string; title?: string }>)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Announcement> {
        let params: { title: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { title: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                title: paramsOrFirst as string,
                attachments: rest[0] as { name?: string; url: string }[],
                audience: rest[1] as ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[],
                body: rest[2] as string,
                imageUrl: rest[3] as string,
                locale: rest[4] as string,
                notifyEmail: rest[5] as boolean,
                notifyPush: rest[6] as boolean,
                pinnedUntil: rest[7] as string,
                priority: rest[8] as Priority,
                productIds: rest[9] as string[],
                publishAt: rest[10] as string,
                purpose: rest[11] as Purpose,
                requiresAck: rest[12] as boolean,
                translations: rest[13] as Record<string, { body?: string; title?: string }>,
                validFrom: rest[14] as string,
                validUntil: rest[15] as string,
                idempotencyKey: rest[16] as string            
            };
        }
        
        const title = params.title;
        const attachments = params.attachments;
        const audience = params.audience;
        const body = params.body;
        const imageUrl = params.imageUrl;
        const locale = params.locale;
        const notifyEmail = params.notifyEmail;
        const notifyPush = params.notifyPush;
        const pinnedUntil = params.pinnedUntil;
        const priority = params.priority;
        const productIds = params.productIds;
        const publishAt = params.publishAt;
        const purpose = params.purpose;
        const requiresAck = params.requiresAck;
        const translations = params.translations;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/news/announcements';
        const apiPayload: Payload = {};
        if (typeof attachments !== 'undefined') {
            apiPayload['attachments'] = attachments;
        }
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof imageUrl !== 'undefined') {
            apiPayload['image_url'] = imageUrl;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof notifyEmail !== 'undefined') {
            apiPayload['notify_email'] = notifyEmail;
        }
        if (typeof notifyPush !== 'undefined') {
            apiPayload['notify_push'] = notifyPush;
        }
        if (typeof pinnedUntil !== 'undefined') {
            apiPayload['pinned_until'] = pinnedUntil;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
        }
        if (typeof publishAt !== 'undefined') {
            apiPayload['publish_at'] = publishAt;
        }
        if (typeof purpose !== 'undefined') {
            apiPayload['purpose'] = purpose;
        }
        if (typeof requiresAck !== 'undefined') {
            apiPayload['requires_ack'] = requiresAck;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof translations !== 'undefined') {
            apiPayload['translations'] = translations;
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
     * With its audience as written and its targets as fixed at publication. A sales user reads their own, and those waiting for their release.
     *
     * @param {string} params.id - The announcement's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsGet(params: { id: string }): Promise<Models.Announcement>;
    /**
     * With its audience as written and its targets as fixed at publication. A sales user reads their own, and those waiting for their release.
     *
     * @param {string} id - The announcement's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsGet(id: string): Promise<Models.Announcement>;
    newsAnnouncementsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Announcement> {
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

        const apiPath = '/v1/news/announcements/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Only what the body names changes. A published announcement keeps its audience, purpose and notifications and changes its words and display only; the log keeps the earlier text. A change to one that waits for a release or is scheduled takes it back to a draft.
     *
     * @param {string} params.id - The announcement's id.
     * @param {{ name?: string; url: string }[]} params.attachments - 
     * @param {({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[]} params.audience - Whom it addresses.
     * @param {string} params.body - The text.
     * @param {string} params.imageUrl - A picture, as an https address.
     * @param {string} params.locale - The language it is written in.
     * @param {boolean} params.notifyEmail - E-mail on publication. Off by default; marketing e-mail is handed to the mailings app.
     * @param {boolean} params.notifyPush - Push on publication. Off by default; a sales user needs revenexx.news.announcements.notify.
     * @param {string} params.pinnedUntil - 
     * @param {Priority} params.priority - 
     * @param {string[]} params.productIds - Up to six products, in order.
     * @param {string} params.publishAt - Publish at this time instead of at once.
     * @param {Purpose} params.purpose - Marketing is published by Cockpit users only. Default service.
     * @param {boolean} params.requiresAck - Ask the reader to acknowledge it. Such an announcement shows in the inbox even when its category is muted.
     * @param {string} params.title - The headline.
     * @param {Record<string, { body?: string; title?: string }>} params.translations - Title and text per further language.
     * @param {string} params.validFrom - 
     * @param {string} params.validUntil - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsUpdate(params: { id: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, title?: string, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.Announcement>;
    /**
     * Only what the body names changes. A published announcement keeps its audience, purpose and notifications and changes its words and display only; the log keeps the earlier text. A change to one that waits for a release or is scheduled takes it back to a draft.
     *
     * @param {string} id - The announcement's id.
     * @param {{ name?: string; url: string }[]} attachments - 
     * @param {({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[]} audience - Whom it addresses.
     * @param {string} body - The text.
     * @param {string} imageUrl - A picture, as an https address.
     * @param {string} locale - The language it is written in.
     * @param {boolean} notifyEmail - E-mail on publication. Off by default; marketing e-mail is handed to the mailings app.
     * @param {boolean} notifyPush - Push on publication. Off by default; a sales user needs revenexx.news.announcements.notify.
     * @param {string} pinnedUntil - 
     * @param {Priority} priority - 
     * @param {string[]} productIds - Up to six products, in order.
     * @param {string} publishAt - Publish at this time instead of at once.
     * @param {Purpose} purpose - Marketing is published by Cockpit users only. Default service.
     * @param {boolean} requiresAck - Ask the reader to acknowledge it. Such an announcement shows in the inbox even when its category is muted.
     * @param {string} title - The headline.
     * @param {Record<string, { body?: string; title?: string }>} translations - Title and text per further language.
     * @param {string} validFrom - 
     * @param {string} validUntil - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsUpdate(id: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, title?: string, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.Announcement>;
    newsAnnouncementsUpdate(
        paramsOrFirst: { id: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, title?: string, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [({ name?: string; url: string }[])?, (({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[])?, (string)?, (string)?, (string)?, (boolean)?, (boolean)?, (string)?, (Priority)?, (string[])?, (string)?, (Purpose)?, (boolean)?, (string)?, (Record<string, { body?: string; title?: string }>)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Announcement> {
        let params: { id: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, title?: string, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, attachments?: { name?: string; url: string }[], audience?: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: Priority, productIds?: string[], publishAt?: string, purpose?: Purpose, requiresAck?: boolean, title?: string, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                attachments: rest[0] as { name?: string; url: string }[],
                audience: rest[1] as ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[],
                body: rest[2] as string,
                imageUrl: rest[3] as string,
                locale: rest[4] as string,
                notifyEmail: rest[5] as boolean,
                notifyPush: rest[6] as boolean,
                pinnedUntil: rest[7] as string,
                priority: rest[8] as Priority,
                productIds: rest[9] as string[],
                publishAt: rest[10] as string,
                purpose: rest[11] as Purpose,
                requiresAck: rest[12] as boolean,
                title: rest[13] as string,
                translations: rest[14] as Record<string, { body?: string; title?: string }>,
                validFrom: rest[15] as string,
                validUntil: rest[16] as string,
                idempotencyKey: rest[17] as string            
            };
        }
        
        const id = params.id;
        const attachments = params.attachments;
        const audience = params.audience;
        const body = params.body;
        const imageUrl = params.imageUrl;
        const locale = params.locale;
        const notifyEmail = params.notifyEmail;
        const notifyPush = params.notifyPush;
        const pinnedUntil = params.pinnedUntil;
        const priority = params.priority;
        const productIds = params.productIds;
        const publishAt = params.publishAt;
        const purpose = params.purpose;
        const requiresAck = params.requiresAck;
        const title = params.title;
        const translations = params.translations;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/news/announcements/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof attachments !== 'undefined') {
            apiPayload['attachments'] = attachments;
        }
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof imageUrl !== 'undefined') {
            apiPayload['image_url'] = imageUrl;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof notifyEmail !== 'undefined') {
            apiPayload['notify_email'] = notifyEmail;
        }
        if (typeof notifyPush !== 'undefined') {
            apiPayload['notify_push'] = notifyPush;
        }
        if (typeof pinnedUntil !== 'undefined') {
            apiPayload['pinned_until'] = pinnedUntil;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
        }
        if (typeof publishAt !== 'undefined') {
            apiPayload['publish_at'] = publishAt;
        }
        if (typeof purpose !== 'undefined') {
            apiPayload['purpose'] = purpose;
        }
        if (typeof requiresAck !== 'undefined') {
            apiPayload['requires_ack'] = requiresAck;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof translations !== 'undefined') {
            apiPayload['translations'] = translations;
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
     * Every creation, change, submission, scheduling, publication, release and withdrawal, with the person, the time and the text as it was.
     *
     * @param {string} params.id - The announcement's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublicationLog>}
     */
    newsAnnouncementsLog(params: { id: string }): Promise<Models.PublicationLog>;
    /**
     * Every creation, change, submission, scheduling, publication, release and withdrawal, with the person, the time and the text as it was.
     *
     * @param {string} id - The announcement's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublicationLog>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsLog(id: string): Promise<Models.PublicationLog>;
    newsAnnouncementsLog(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PublicationLog> {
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

        const apiPath = '/v1/news/announcements/{id}/log'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Fixes the audience (a sales user's "my customers" as the list of their customers now) and publishes at once, or at `publish_at`. A sales user's text reaching more than one customer waits for a release instead. Push and e-mail, when ticked, are handed to the messaging service in batches. A sales user publishes at most the daily limit (429 `daily_limit_reached`).
     *
     * @param {string} params.id - The announcement's id.
     * @param {string} params.publishAt - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsPublish(params: { id: string, publishAt?: string, idempotencyKey?: string }): Promise<Models.Announcement>;
    /**
     * Fixes the audience (a sales user's "my customers" as the list of their customers now) and publishes at once, or at `publish_at`. A sales user's text reaching more than one customer waits for a release instead. Push and e-mail, when ticked, are handed to the messaging service in batches. A sales user publishes at most the daily limit (429 `daily_limit_reached`).
     *
     * @param {string} id - The announcement's id.
     * @param {string} publishAt - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsPublish(id: string, publishAt?: string, idempotencyKey?: string): Promise<Models.Announcement>;
    newsAnnouncementsPublish(
        paramsOrFirst: { id: string, publishAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Announcement> {
        let params: { id: string, publishAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, publishAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                publishAt: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const publishAt = params.publishAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/news/announcements/{id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof publishAt !== 'undefined') {
            apiPayload['publish_at'] = publishAt;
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
     * For its author and Cockpit users only; anybody else gets 404. With named receipts on at publication: who opened and who acknowledged, by name and time. Off: counts only. Whether a reader archived it is never said.
     *
     * @param {string} params.id - The announcement's id.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.Receipts>}
     */
    newsAnnouncementsReceipts(params: { id: string, limit?: number, offset?: number }): Promise<Models.Receipts>;
    /**
     * For its author and Cockpit users only; anybody else gets 404. With named receipts on at publication: who opened and who acknowledged, by name and time. Off: counts only. Whether a reader archived it is never said.
     *
     * @param {string} id - The announcement's id.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.Receipts>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsReceipts(id: string, limit?: number, offset?: number): Promise<Models.Receipts>;
    newsAnnouncementsReceipts(
        paramsOrFirst: { id: string, limit?: number, offset?: number } | string,
        ...rest: [(number)?, (number)?]    
    ): Promise<Models.Receipts> {
        let params: { id: string, limit?: number, offset?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, limit?: number, offset?: number };
        } else {
            params = {
                id: paramsOrFirst as string,
                limit: rest[0] as number,
                offset: rest[1] as number            
            };
        }
        
        const id = params.id;
        const limit = params.limit;
        const offset = params.offset;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/news/announcements/{id}/receipts'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Publishes a sales user's text that reaches more than one customer. A Cockpit user releases any; a sales user needs revenexx.news.announcements.release with a scope that holds every customer it reaches.
     *
     * @param {string} params.id - The announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsRelease(params: { id: string, idempotencyKey?: string }): Promise<Models.Announcement>;
    /**
     * Publishes a sales user's text that reaches more than one customer. A Cockpit user releases any; a sales user needs revenexx.news.announcements.release with a scope that holds every customer it reaches.
     *
     * @param {string} id - The announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsRelease(id: string, idempotencyKey?: string): Promise<Models.Announcement>;
    newsAnnouncementsRelease(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Announcement> {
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

        const apiPath = '/v1/news/announcements/{id}/release'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Takes it out of every inbox and every count at once, and stops a handover still running.
     *
     * @param {string} params.id - The announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     */
    newsAnnouncementsWithdraw(params: { id: string, idempotencyKey?: string }): Promise<Models.Announcement>;
    /**
     * Takes it out of every inbox and every count at once, and stops a handover still running.
     *
     * @param {string} id - The announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Announcement>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAnnouncementsWithdraw(id: string, idempotencyKey?: string): Promise<Models.Announcement>;
    newsAnnouncementsWithdraw(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Announcement> {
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

        const apiPath = '/v1/news/announcements/{id}/withdraw'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
