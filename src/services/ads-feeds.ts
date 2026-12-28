import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { FeedRefWriteDestination } from '../enums/feed-ref-write-destination';
import { FeedRefPatchDestination } from '../enums/feed-ref-patch-destination';

export class AdsFeeds {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * One reference per market and destination. The feed itself is built by the seo service.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.destination - Keep only rows whose `destination` equals this.
     * @param {string} params.feedId - Keep only rows whose `feed_id` equals this.
     * @param {string} params.feedUrl - Keep only rows whose `feed_url` equals this.
     * @param {string} params.label - Keep only rows whose `label` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.FeedRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    adsFeedsList(params?: { limit?: number, offset?: number, order?: string, id?: string, market?: string, destination?: string, feedId?: string, feedUrl?: string, label?: string, active?: string }): Promise<{ items?: Models.FeedRef[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'market', 'destination', 'feedId', 'feedUrl', 'label', 'active']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const market = params?.market;
        const destination = params?.destination;
        const feedId = params?.feedId;
        const feedUrl = params?.feedUrl;
        const label = params?.label;
        const active = params?.active;


        const apiPath = '/v1/ads/feed-refs';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "destination", destination);
        Client.appendQuery(uri, "feed_id", feedId);
        Client.appendQuery(uri, "feed_url", feedUrl);
        Client.appendQuery(uri, "label", label);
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
     * Names the product feed a market hands to a destination. `market`, `destination` and either `feed_id` or an http(s) `feed_url` are required, each refused with its own 400 code when missing or wrong. A market that already has a feed for the destination is refused with 409 `feed_exists`. The reference starts active, and the feed itself is not built or checked here.
     *
     * @param {FeedRefWriteDestination} params.destination - `google_merchant_center`, `meta_catalog`, `linkedin` or `other`.
     * @param {string} params.market - The market code.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and does nothing.
     * @param {string} params.feedId - The feed id in the seo service.
     * @param {string} params.feedUrl - The feed address the platform fetches.
     * @param {string} params.label - A note for the merchant.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FeedRef>}
     */
    adsFeedsCreate(params: { destination: FeedRefWriteDestination, market: string, active?: boolean, feedId?: string, feedUrl?: string, label?: string, metadata?: any, idempotencyKey?: string }): Promise<Models.FeedRef> {
        Client.onlyParams(arguments, ['destination', 'market', 'active', 'feedId', 'feedUrl', 'label', 'metadata', 'idempotencyKey']);
        const destination = params?.destination;
        const market = params?.market;
        const active = params?.active;
        const feedId = params?.feedId;
        const feedUrl = params?.feedUrl;
        const label = params?.label;
        const metadata = params?.metadata;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof destination === 'undefined') {
            throw new RevenexxException('Missing required parameter: "destination"');
        }
        if (typeof market === 'undefined') {
            throw new RevenexxException('Missing required parameter: "market"');
        }

        const apiPath = '/v1/ads/feed-refs';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof destination !== 'undefined') {
            apiPayload['destination'] = destination;
        }
        if (typeof feedId !== 'undefined') {
            apiPayload['feed_id'] = feedId;
        }
        if (typeof feedUrl !== 'undefined') {
            apiPayload['feed_url'] = feedUrl;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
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
     * Removes the feed reference for good; the feed itself is not touched. To switch a reference off and keep it, set `active: false`. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    adsFeedsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/feed-refs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one feed reference. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FeedRef>}
     */
    adsFeedsGet(params: { id: string }): Promise<Models.FeedRef> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/feed-refs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. Another `market` or `destination` is refused with 400 `feed_fixed`. The result must still name the feed by `feed_id` or `feed_url` (400 `feed_source_required`), and a `feed_url` must be an http(s) address (400 `feed_url_invalid`).
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and does nothing.
     * @param {FeedRefPatchDestination} params.destination - `google_merchant_center`, `meta_catalog`, `linkedin` or `other`.
     * @param {string} params.feedId - The feed id in the seo service.
     * @param {string} params.feedUrl - The feed address the platform fetches.
     * @param {string} params.label - A note for the merchant.
     * @param {string} params.market - The market code.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FeedRef>}
     */
    adsFeedsUpdate(params: { id: string, active?: boolean, destination?: FeedRefPatchDestination, feedId?: string, feedUrl?: string, label?: string, market?: string, metadata?: any, idempotencyKey?: string }): Promise<Models.FeedRef> {
        Client.onlyParams(arguments, ['id', 'active', 'destination', 'feedId', 'feedUrl', 'label', 'market', 'metadata', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const destination = params?.destination;
        const feedId = params?.feedId;
        const feedUrl = params?.feedUrl;
        const label = params?.label;
        const market = params?.market;
        const metadata = params?.metadata;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/feed-refs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof destination !== 'undefined') {
            apiPayload['destination'] = destination;
        }
        if (typeof feedId !== 'undefined') {
            apiPayload['feed_id'] = feedId;
        }
        if (typeof feedUrl !== 'undefined') {
            apiPayload['feed_url'] = feedUrl;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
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
}
