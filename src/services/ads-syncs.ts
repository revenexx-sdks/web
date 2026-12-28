import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class AdsSyncs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?ad_account_id=`, `?audience_id=`, `?state=failed`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.adAccountId - Keep only rows whose `ad_account_id` equals this.
     * @param {string} params.audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} params.audienceCode - Keep only rows whose `audience_code` equals this.
     * @param {string} params.subscriptionType - Keep only rows whose `subscription_type` equals this.
     * @param {string} params.externalAudienceId - Keep only rows whose `external_audience_id` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @param {string} params.stale - Keep only rows whose `stale` equals this.
     * @param {string} params.memberCount - Keep only rows whose `member_count` equals this.
     * @param {string} params.matchedCount - Keep only rows whose `matched_count` equals this.
     * @param {string} params.uploadedCount - Keep only rows whose `uploaded_count` equals this.
     * @param {string} params.skippedCount - Keep only rows whose `skipped_count` equals this.
     * @param {string} params.lastError - Keep only rows whose `last_error` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceSync[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    adsSyncsList(params?: { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, audienceId?: string, audienceCode?: string, subscriptionType?: string, externalAudienceId?: string, state?: string, active?: string, stale?: string, memberCount?: string, matchedCount?: string, uploadedCount?: string, skippedCount?: string, lastError?: string }): Promise<{ items?: Models.AudienceSync[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'adAccountId', 'audienceId', 'audienceCode', 'subscriptionType', 'externalAudienceId', 'state', 'active', 'stale', 'memberCount', 'matchedCount', 'uploadedCount', 'skippedCount', 'lastError']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const adAccountId = params?.adAccountId;
        const audienceId = params?.audienceId;
        const audienceCode = params?.audienceCode;
        const subscriptionType = params?.subscriptionType;
        const externalAudienceId = params?.externalAudienceId;
        const state = params?.state;
        const active = params?.active;
        const stale = params?.stale;
        const memberCount = params?.memberCount;
        const matchedCount = params?.matchedCount;
        const uploadedCount = params?.uploadedCount;
        const skippedCount = params?.skippedCount;
        const lastError = params?.lastError;


        const apiPath = '/v1/ads/audience-syncs';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "ad_account_id", adAccountId);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "audience_code", audienceCode);
        Client.appendQuery(uri, "subscription_type", subscriptionType);
        Client.appendQuery(uri, "external_audience_id", externalAudienceId);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "stale", stale);
        Client.appendQuery(uri, "member_count", memberCount);
        Client.appendQuery(uri, "matched_count", matchedCount);
        Client.appendQuery(uri, "uploaded_count", uploadedCount);
        Client.appendQuery(uri, "skipped_count", skippedCount);
        Client.appendQuery(uri, "last_error", lastError);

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
     * Links an audience to an ad account. `ad_account_id`, `audience_id` and `subscription_type` are required, and a missing subscription type is refused with 400 `subscription_type_required`. Nothing is uploaded by this call. An audience already synced to the account is refused with 409 `sync_exists`, and an account in the trash with 409 `in_trash`.
     *
     * @param {string} params.adAccountId - The ad account this row belongs to.
     * @param {string} params.audienceId - The audience in the audiences app.
     * @param {string} params.subscriptionType - The marketing-consents subscription type whose confirmed consent covers uploading a member.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and does nothing.
     * @param {string} params.audienceCode - Its code, copied for display.
     * @param {string} params.externalAudienceId - The custom audience id on the platform, once the workflow created it.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSync>}
     */
    adsSyncsCreate(params: { adAccountId: string, audienceId: string, subscriptionType: string, active?: boolean, audienceCode?: string, externalAudienceId?: string, metadata?: any, idempotencyKey?: string }): Promise<Models.AudienceSync> {
        Client.onlyParams(arguments, ['adAccountId', 'audienceId', 'subscriptionType', 'active', 'audienceCode', 'externalAudienceId', 'metadata', 'idempotencyKey']);
        const adAccountId = params?.adAccountId;
        const audienceId = params?.audienceId;
        const subscriptionType = params?.subscriptionType;
        const active = params?.active;
        const audienceCode = params?.audienceCode;
        const externalAudienceId = params?.externalAudienceId;
        const metadata = params?.metadata;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof adAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "adAccountId"');
        }
        if (typeof audienceId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "audienceId"');
        }
        if (typeof subscriptionType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "subscriptionType"');
        }

        const apiPath = '/v1/ads/audience-syncs';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof adAccountId !== 'undefined') {
            apiPayload['ad_account_id'] = adAccountId;
        }
        if (typeof audienceCode !== 'undefined') {
            apiPayload['audience_code'] = audienceCode;
        }
        if (typeof audienceId !== 'undefined') {
            apiPayload['audience_id'] = audienceId;
        }
        if (typeof externalAudienceId !== 'undefined') {
            apiPayload['external_audience_id'] = externalAudienceId;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof subscriptionType !== 'undefined') {
            apiPayload['subscription_type'] = subscriptionType;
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
     * Removes the sync for good, so no further uploads are requested for it. The call sends nothing to the ad platform, so an audience already there stays. To pause a sync, set `active: false` instead. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedResult>}
     */
    adsSyncsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/audience-syncs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one audience sync with its state, the counts reported for the last upload and the last error. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSync>}
     */
    adsSyncsGet(params: { id: string }): Promise<Models.AudienceSync> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/audience-syncs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes `active`, `subscription_type`, `audience_code`, `external_audience_id` or `metadata`; other fields are ignored. Another account or audience is refused with 400 `sync_fixed`, and an empty subscription type with 400 `subscription_type_required`. A sync of an account in the trash is refused with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and does nothing.
     * @param {string} params.adAccountId - The ad account this row belongs to.
     * @param {string} params.audienceCode - Its code, copied for display.
     * @param {string} params.audienceId - The audience in the audiences app.
     * @param {string} params.externalAudienceId - The custom audience id on the platform, once the workflow created it.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.subscriptionType - The marketing-consents subscription type whose confirmed consent covers uploading a member.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSync>}
     */
    adsSyncsUpdate(params: { id: string, active?: boolean, adAccountId?: string, audienceCode?: string, audienceId?: string, externalAudienceId?: string, metadata?: any, subscriptionType?: string, idempotencyKey?: string }): Promise<Models.AudienceSync> {
        Client.onlyParams(arguments, ['id', 'active', 'adAccountId', 'audienceCode', 'audienceId', 'externalAudienceId', 'metadata', 'subscriptionType', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const adAccountId = params?.adAccountId;
        const audienceCode = params?.audienceCode;
        const audienceId = params?.audienceId;
        const externalAudienceId = params?.externalAudienceId;
        const metadata = params?.metadata;
        const subscriptionType = params?.subscriptionType;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/audience-syncs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof adAccountId !== 'undefined') {
            apiPayload['ad_account_id'] = adAccountId;
        }
        if (typeof audienceCode !== 'undefined') {
            apiPayload['audience_code'] = audienceCode;
        }
        if (typeof audienceId !== 'undefined') {
            apiPayload['audience_id'] = audienceId;
        }
        if (typeof externalAudienceId !== 'undefined') {
            apiPayload['external_audience_id'] = externalAudienceId;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof subscriptionType !== 'undefined') {
            apiPayload['subscription_type'] = subscriptionType;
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
     * SHA-256 of the trimmed, lower-cased e-mail of every member holding a confirmed subscription of the sync type — by default only consent, not the existing-customer exemption. Members without it are counted as skipped and never served.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.cursor - The next_cursor of the previous page.
     * @param {number} params.limit - Page size (default and max 500).
     * @throws {RevenexxException}
     * @returns {Promise<Models.HashedMembers>}
     */
    adsSyncsMembers(params: { id: string, cursor?: string, limit?: number }): Promise<Models.HashedMembers> {
        Client.onlyParams(arguments, ['id', 'cursor', 'limit']);
        const id = params?.id;
        const cursor = params?.cursor;
        const limit = params?.limit;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/audience-syncs/{id}/members'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "cursor", cursor);
        Client.appendQuery(uri, "limit", limit);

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
     * An account used with the own login is uploaded by the next run, within ten minutes, and `announced` is false. For any other, `audience_sync.requested` is announced for the workflow.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSync>}
     */
    adsSyncsRequest(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.AudienceSync> {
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

        const apiPath = '/v1/ads/audience-syncs/{id}/request'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Records the outcome of an upload, as reported by the connector workflow. With `ok: false` or an `error` the sync becomes `failed`; otherwise it becomes `synced` and `last_synced_at` is set. The ad account takes over the error, or on success its last error is cleared and an `error` status returns to `connected`. A sync of an account in the trash is refused with 409 `account_in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.error - 
     * @param {string} params.externalAudienceId - 
     * @param {number} params.matchedCount - 
     * @param {number} params.memberCount - 
     * @param {boolean} params.ok - 
     * @param {number} params.skippedCount - 
     * @param {number} params.uploadedCount - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSync>}
     */
    adsSyncsResult(params: { id: string, error?: string, externalAudienceId?: string, matchedCount?: number, memberCount?: number, ok?: boolean, skippedCount?: number, uploadedCount?: number, idempotencyKey?: string }): Promise<Models.AudienceSync> {
        Client.onlyParams(arguments, ['id', 'error', 'externalAudienceId', 'matchedCount', 'memberCount', 'ok', 'skippedCount', 'uploadedCount', 'idempotencyKey']);
        const id = params?.id;
        const error = params?.error;
        const externalAudienceId = params?.externalAudienceId;
        const matchedCount = params?.matchedCount;
        const memberCount = params?.memberCount;
        const ok = params?.ok;
        const skippedCount = params?.skippedCount;
        const uploadedCount = params?.uploadedCount;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/audience-syncs/{id}/result'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof error !== 'undefined') {
            apiPayload['error'] = error;
        }
        if (typeof externalAudienceId !== 'undefined') {
            apiPayload['external_audience_id'] = externalAudienceId;
        }
        if (typeof matchedCount !== 'undefined') {
            apiPayload['matched_count'] = matchedCount;
        }
        if (typeof memberCount !== 'undefined') {
            apiPayload['member_count'] = memberCount;
        }
        if (typeof ok !== 'undefined') {
            apiPayload['ok'] = ok;
        }
        if (typeof skippedCount !== 'undefined') {
            apiPayload['skipped_count'] = skippedCount;
        }
        if (typeof uploadedCount !== 'undefined') {
            apiPayload['uploaded_count'] = uploadedCount;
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
