import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { MessageWritePriority } from '../enums/message-write-priority';
import { MessageWritePurpose } from '../enums/message-write-purpose';

export class NewsMessages {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * One contact or one company (a Cockpit user also one sales user), published at once without a release. A sales user needs revenexx.news.messages.send and a recipient in its scope. A message to a contact is noted in their timeline in the customers app; `outcome.timeline` says whether it was.
     *
     * @param {({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[]} params.audience - 
     * @param {string} params.title - The headline.
     * @param {{ name?: string; url: string }[]} params.attachments - 
     * @param {string} params.body - The text.
     * @param {string} params.imageUrl - A picture, as an https address.
     * @param {string} params.locale - The language it is written in.
     * @param {boolean} params.notifyEmail - E-mail on publication. Off by default; marketing e-mail is handed to the mailings app.
     * @param {boolean} params.notifyPush - Push on publication. Off by default; a sales user needs revenexx.news.announcements.notify.
     * @param {string} params.pinnedUntil - 
     * @param {MessageWritePriority} params.priority - 
     * @param {string[]} params.productIds - Up to six products, in order.
     * @param {string} params.publishAt - Publish at this time instead of at once.
     * @param {MessageWritePurpose} params.purpose - Marketing is published by Cockpit users only. Default service.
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
    newsMessagesSend(params: { audience: ({ kind: 'all_buyers' | 'organization' | 'contact' | 'segment' | 'audience' | 'all_sales_users' | 'role' | 'team' | 'sales_user' | 'my_customers'; ref?: string | null })[], title: string, attachments?: { name?: string; url: string }[], body?: string, imageUrl?: string, locale?: string, notifyEmail?: boolean, notifyPush?: boolean, pinnedUntil?: string, priority?: MessageWritePriority, productIds?: string[], publishAt?: string, purpose?: MessageWritePurpose, requiresAck?: boolean, translations?: Record<string, { body?: string; title?: string }>, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.Announcement> {
        Client.onlyParams(arguments, ['audience', 'title', 'attachments', 'body', 'imageUrl', 'locale', 'notifyEmail', 'notifyPush', 'pinnedUntil', 'priority', 'productIds', 'publishAt', 'purpose', 'requiresAck', 'translations', 'validFrom', 'validUntil', 'idempotencyKey']);
        const audience = params?.audience;
        const title = params?.title;
        const attachments = params?.attachments;
        const body = params?.body;
        const imageUrl = params?.imageUrl;
        const locale = params?.locale;
        const notifyEmail = params?.notifyEmail;
        const notifyPush = params?.notifyPush;
        const pinnedUntil = params?.pinnedUntil;
        const priority = params?.priority;
        const productIds = params?.productIds;
        const publishAt = params?.publishAt;
        const purpose = params?.purpose;
        const requiresAck = params?.requiresAck;
        const translations = params?.translations;
        const validFrom = params?.validFrom;
        const validUntil = params?.validUntil;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof audience === 'undefined') {
            throw new RevenexxException('Missing required parameter: "audience"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/news/messages';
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
}
