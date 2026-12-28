import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class AdsLinks {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?campaign_id=` for one campaign, `?campaign_id=` empty via the Cockpit for unmapped ones, `?ad_account_id=`. Mapping books the imported spend into the campaign.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.adAccountId - Keep only rows whose `ad_account_id` equals this.
     * @param {string} params.externalCampaignId - Keep only rows whose `external_campaign_id` equals this.
     * @param {string} params.externalName - Keep only rows whose `external_name` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AdCampaignLink[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    adsLinksList(params?: { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, externalName?: string, campaignId?: string }): Promise<{ items?: Models.AdCampaignLink[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'adAccountId', 'externalCampaignId', 'externalName', 'campaignId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const adAccountId = params?.adAccountId;
        const externalCampaignId = params?.externalCampaignId;
        const externalName = params?.externalName;
        const campaignId = params?.campaignId;


        const apiPath = '/v1/ads/campaign-links';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "ad_account_id", adAccountId);
        Client.appendQuery(uri, "external_campaign_id", externalCampaignId);
        Client.appendQuery(uri, "external_name", externalName);
        Client.appendQuery(uri, "campaign_id", campaignId);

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
     * Lists an ad campaign of an ad account, mapped to a campaign when `campaign_id` is given. `ad_account_id` and `external_campaign_id` are required. An ad campaign already listed for the account is refused with 409 `link_exists`, and an account in the trash with 409 `in_trash`. A spend import also lists ad campaigns it has not seen before.
     *
     * @param {string} params.adAccountId - The ad account this row belongs to.
     * @param {string} params.externalCampaignId - The ad campaign id on the platform.
     * @param {string} params.campaignId - The campaign, as the campaigns app knows it.
     * @param {string} params.externalName - Its name on the platform.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdCampaignLink>}
     */
    adsLinksCreate(params: { adAccountId: string, externalCampaignId: string, campaignId?: string, externalName?: string, externalRefs?: any, metadata?: any, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.AdCampaignLink> {
        Client.onlyParams(arguments, ['adAccountId', 'externalCampaignId', 'campaignId', 'externalName', 'externalRefs', 'metadata', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const adAccountId = params?.adAccountId;
        const externalCampaignId = params?.externalCampaignId;
        const campaignId = params?.campaignId;
        const externalName = params?.externalName;
        const externalRefs = params?.externalRefs;
        const metadata = params?.metadata;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof adAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "adAccountId"');
        }
        if (typeof externalCampaignId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "externalCampaignId"');
        }

        const apiPath = '/v1/ads/campaign-links';
        const apiPayload: Payload = {};
        if (typeof adAccountId !== 'undefined') {
            apiPayload['ad_account_id'] = adAccountId;
        }
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof externalCampaignId !== 'undefined') {
            apiPayload['external_campaign_id'] = externalCampaignId;
        }
        if (typeof externalName !== 'undefined') {
            apiPayload['external_name'] = externalName;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
     * Removes the link for good. A link with imported spend is refused with 409 `link_in_use`. A later spend import of the same ad campaign lists it again.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedResult>}
     */
    adsLinksDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/campaign-links/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one ad campaign link with the campaign it is mapped to, if any. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdCampaignLink>}
     */
    adsLinksGet(params: { id: string }): Promise<Models.AdCampaignLink> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/campaign-links/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes `campaign_id`, `external_name` or `metadata`; other fields are ignored. A new campaign moves the imported spend of the ad campaign to it, books it there and books the previous campaign again without it; the answer then carries `rebooked`. An empty or null `campaign_id` removes the mapping. A link of an account in the trash is refused with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.adAccountId - The ad account this row belongs to.
     * @param {string} params.campaignId - The campaign, as the campaigns app knows it.
     * @param {string} params.externalCampaignId - The ad campaign id on the platform.
     * @param {string} params.externalName - Its name on the platform.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdCampaignLink>}
     */
    adsLinksUpdate(params: { id: string, adAccountId?: string, campaignId?: string, externalCampaignId?: string, externalName?: string, externalRefs?: any, metadata?: any, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.AdCampaignLink> {
        Client.onlyParams(arguments, ['id', 'adAccountId', 'campaignId', 'externalCampaignId', 'externalName', 'externalRefs', 'metadata', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const id = params?.id;
        const adAccountId = params?.adAccountId;
        const campaignId = params?.campaignId;
        const externalCampaignId = params?.externalCampaignId;
        const externalName = params?.externalName;
        const externalRefs = params?.externalRefs;
        const metadata = params?.metadata;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/campaign-links/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof adAccountId !== 'undefined') {
            apiPayload['ad_account_id'] = adAccountId;
        }
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof externalCampaignId !== 'undefined') {
            apiPayload['external_campaign_id'] = externalCampaignId;
        }
        if (typeof externalName !== 'undefined') {
            apiPayload['external_name'] = externalName;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
