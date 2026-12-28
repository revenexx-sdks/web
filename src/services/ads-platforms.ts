import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AdsPlatformsAccountsPlatform } from '../enums/ads-platforms-accounts-platform';
import { PlatformAccountAddPlatform } from '../enums/platform-account-add-platform';

export class AdsPlatforms {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Conversion actions for uploaded clicks at Google Ads, pixels at Meta, nothing at LinkedIn.
     *
     * @param {string} params.adAccountId - The ad account.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConversionTargets>}
     */
    adsPlatformsTargets(params: { adAccountId: string }): Promise<Models.ConversionTargets> {
        Client.onlyParams(arguments, ['adAccountId']);
        const adAccountId = params?.adAccountId;

        if (typeof adAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "adAccountId"');
        }

        const apiPath = '/v1/ads/conversion-targets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "ad_account_id", adAccountId);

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
     * Read from the platform on every call. `added` marks an account that is already here.
     *
     * @param {AdsPlatformsAccountsPlatform} params.platform - Which platform.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PlatformAccounts>}
     */
    adsPlatformsAccounts(params: { platform: AdsPlatformsAccountsPlatform }): Promise<Models.PlatformAccounts> {
        Client.onlyParams(arguments, ['platform']);
        const platform = params?.platform;

        if (typeof platform === 'undefined') {
            throw new RevenexxException('Missing required parameter: "platform"');
        }

        const apiPath = '/v1/ads/platform-accounts';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "platform", platform);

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
     * Name and currency are the platform's. From then on this app imports its spend, sends its conversions and uploads its audiences itself.
     *
     * @param {string} params.externalAccountId - 
     * @param {PlatformAccountAddPlatform} params.platform - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsPlatformsAdd(params: { externalAccountId: string, platform: PlatformAccountAddPlatform, idempotencyKey?: string }): Promise<Models.AdAccount> {
        Client.onlyParams(arguments, ['externalAccountId', 'platform', 'idempotencyKey']);
        const externalAccountId = params?.externalAccountId;
        const platform = params?.platform;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof externalAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "externalAccountId"');
        }
        if (typeof platform === 'undefined') {
            throw new RevenexxException('Missing required parameter: "platform"');
        }

        const apiPath = '/v1/ads/platform-accounts';
        const apiPayload: Payload = {};
        if (typeof externalAccountId !== 'undefined') {
            apiPayload['external_account_id'] = externalAccountId;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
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
     * One item per platform: `state` is `connected` or the reason it is not, and what this app does there. Asks Connect, never the platform.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.Platforms>}
     */
    adsPlatformsList(): Promise<Models.Platforms> {

        const apiPath = '/v1/ads/platforms';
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
