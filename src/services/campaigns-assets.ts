import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsAssets {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?campaign_id=` for one campaign, `?asset_app=&asset_id=` for the campaign that holds an asset. Written only through attach and detach.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.assetApp - Keep only rows whose `asset_app` equals this.
     * @param {string} params.assetEntity - Keep only rows whose `asset_entity` equals this.
     * @param {string} params.assetId - Keep only rows whose `asset_id` equals this.
     * @param {string} params.label - Keep only rows whose `label` equals this.
     * @param {string} params.claim - Keep only rows whose `claim` equals this.
     * @param {string} params.addedBy - Keep only rows whose `added_by` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignAsset[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsAssetsList(params?: { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, assetApp?: string, assetEntity?: string, assetId?: string, label?: string, claim?: string, addedBy?: string }): Promise<{ items?: Models.CampaignAsset[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'campaignId', 'assetApp', 'assetEntity', 'assetId', 'label', 'claim', 'addedBy']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const campaignId = params?.campaignId;
        const assetApp = params?.assetApp;
        const assetEntity = params?.assetEntity;
        const assetId = params?.assetId;
        const label = params?.label;
        const claim = params?.claim;
        const addedBy = params?.addedBy;


        const apiPath = '/v1/campaigns/assets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "asset_app", assetApp);
        Client.appendQuery(uri, "asset_entity", assetEntity);
        Client.appendQuery(uri, "asset_id", assetId);
        Client.appendQuery(uri, "label", label);
        Client.appendQuery(uri, "claim", claim);
        Client.appendQuery(uri, "added_by", addedBy);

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
     * Returns one asset row: which app owns the asset, its id there and the campaign that holds it. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAsset>}
     */
    campaignsAssetsGet(params: { id: string }): Promise<Models.CampaignAsset> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/assets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same as detaching from the campaign, addressed by the asset row — what a list row offers.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAssetDetached>}
     */
    campaignsAssetsDetach(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.CampaignAssetDetached> {
        Client.onlyParams(arguments, ['id', 'data', 'idempotencyKey']);
        const id = params?.id;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/campaigns/assets/{id}/detach'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
