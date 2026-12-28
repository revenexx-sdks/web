import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { AdAccountWritePlatform } from '../enums/ad-account-write-platform';
import { AdAccountPatchPlatform } from '../enums/ad-account-patch-platform';
import { AccountStatusStatus } from '../enums/account-status-status';

export class AdsAccounts {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every ad account, without the trash unless `trashed` asks for it. Filter `?platform=`, `?status=connected`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.platform - Keep only rows whose `platform` equals this.
     * @param {string} params.externalAccountId - Keep only rows whose `external_account_id` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.connectionRef - Keep only rows whose `connection_ref` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.lastError - Keep only rows whose `last_error` equals this.
     * @param {string} params.clicksTotal - Keep only rows whose `clicks_total` equals this.
     * @param {string} params.conversionsTotal - Keep only rows whose `conversions_total` equals this.
     * @param {string} params.deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} params.deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} params.trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} params.purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @param {string} params.connectionSource - Keep only rows whose `connection_source` equals this.
     * @param {string} params.managerAccountId - Keep only rows whose `manager_account_id` equals this.
     * @param {string} params.customerTermsAccepted - Keep only rows whose `customer_terms_accepted` equals this.
     * @param {string} params.problem - Keep only rows whose `problem` equals this.
     * @param {string} params.spendThrough - Keep only rows whose `spend_through` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AdAccount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    adsAccountsList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, platform?: string, externalAccountId?: string, name?: string, connectionRef?: string, status?: string, currency?: string, lastError?: string, clicksTotal?: string, conversionsTotal?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, connectionSource?: string, managerAccountId?: string, customerTermsAccepted?: string, problem?: string, spendThrough?: string }): Promise<{ items?: Models.AdAccount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'trashed', 'id', 'platform', 'externalAccountId', 'name', 'connectionRef', 'status', 'currency', 'lastError', 'clicksTotal', 'conversionsTotal', 'deletedBy', 'deletedById', 'trashBatch', 'purgeBlockedReason', 'connectionSource', 'managerAccountId', 'customerTermsAccepted', 'problem', 'spendThrough']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const trashed = params?.trashed;
        const id = params?.id;
        const platform = params?.platform;
        const externalAccountId = params?.externalAccountId;
        const name = params?.name;
        const connectionRef = params?.connectionRef;
        const status = params?.status;
        const currency = params?.currency;
        const lastError = params?.lastError;
        const clicksTotal = params?.clicksTotal;
        const conversionsTotal = params?.conversionsTotal;
        const deletedBy = params?.deletedBy;
        const deletedById = params?.deletedById;
        const trashBatch = params?.trashBatch;
        const purgeBlockedReason = params?.purgeBlockedReason;
        const connectionSource = params?.connectionSource;
        const managerAccountId = params?.managerAccountId;
        const customerTermsAccepted = params?.customerTermsAccepted;
        const problem = params?.problem;
        const spendThrough = params?.spendThrough;


        const apiPath = '/v1/ads/accounts';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "platform", platform);
        Client.appendQuery(uri, "external_account_id", externalAccountId);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "connection_ref", connectionRef);
        Client.appendQuery(uri, "connection_source", connectionSource);
        Client.appendQuery(uri, "manager_account_id", managerAccountId);
        Client.appendQuery(uri, "customer_terms_accepted", customerTermsAccepted);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "last_error", lastError);
        Client.appendQuery(uri, "problem", problem);
        Client.appendQuery(uri, "spend_through", spendThrough);
        Client.appendQuery(uri, "clicks_total", clicksTotal);
        Client.appendQuery(uri, "conversions_total", conversionsTotal);
        Client.appendQuery(uri, "deleted_by", deletedBy);
        Client.appendQuery(uri, "deleted_by_id", deletedById);
        Client.appendQuery(uri, "trash_batch", trashBatch);
        Client.appendQuery(uri, "purge_blocked_reason", purgeBlockedReason);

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
     * Adds an ad account. `platform`, `external_account_id` and `name` are required, and `currency` defaults to EUR. With a `connection_ref` the account starts as `connected`, without one as `disconnected`; status and totals sent in the body are ignored. An account that already exists is refused with 409 `account_exists`, or 409 `in_trash` when it is in the trash.
     *
     * @param {string} params.externalAccountId - The account id on the platform (ad account, customer id, LinkedIn account).
     * @param {string} params.name - What the merchant calls the account.
     * @param {AdAccountWritePlatform} params.platform - `meta`, `google_ads` or `linkedin`.
     * @param {number} params.clicksTotal - All clicks the spend imports reported. Recounted with spend_total.
     * @param {string} params.connectionRef - The connection a partner's workflow uses. Empty for an account used with the merchant's own login.
     * @param {number} params.conversionValueTotal - The value of those conversions in the account's currency. Recounted with spend_total.
     * @param {number} params.conversionsTotal - Conversions recorded with consent — skipped ones not counted. Recounted with spend_total.
     * @param {string} params.currency - Three-letter currency code, e.g. EUR.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} params.figuresAt - When the totals were last recounted.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {number} params.roas - conversion_value_total divided by spend_total, two decimals; empty while nothing was spent.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {number} params.spendTotal - All spend imported for the account, in its currency. Recounted by the hourly run and after each spend import; never written by a caller.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {boolean} params.customerTermsAccepted - Google Ads: the merchant confirmed Google's customer data terms. Without it no audience is uploaded with the own login.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsAccountsCreate(params: { externalAccountId: string, name: string, platform: AdAccountWritePlatform, clicksTotal?: number, connectionRef?: string, conversionValueTotal?: number, conversionsTotal?: number, currency?: string, externalRefs?: any, figuresAt?: string, metadata?: any, roas?: number, sourceData?: any, sourceSyncedAt?: string, spendTotal?: number, idempotencyKey?: string, customerTermsAccepted?: boolean }): Promise<Models.AdAccount> {
        Client.onlyParams(arguments, ['externalAccountId', 'name', 'platform', 'clicksTotal', 'connectionRef', 'conversionValueTotal', 'conversionsTotal', 'currency', 'externalRefs', 'figuresAt', 'metadata', 'roas', 'sourceData', 'sourceSyncedAt', 'spendTotal', 'idempotencyKey', 'customerTermsAccepted']);
        const externalAccountId = params?.externalAccountId;
        const name = params?.name;
        const platform = params?.platform;
        const clicksTotal = params?.clicksTotal;
        const connectionRef = params?.connectionRef;
        const conversionValueTotal = params?.conversionValueTotal;
        const conversionsTotal = params?.conversionsTotal;
        const currency = params?.currency;
        const externalRefs = params?.externalRefs;
        const figuresAt = params?.figuresAt;
        const metadata = params?.metadata;
        const roas = params?.roas;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const spendTotal = params?.spendTotal;
        const idempotencyKey = params?.idempotencyKey;
        const customerTermsAccepted = params?.customerTermsAccepted;

        if (typeof externalAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "externalAccountId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof platform === 'undefined') {
            throw new RevenexxException('Missing required parameter: "platform"');
        }

        const apiPath = '/v1/ads/accounts';
        const apiPayload: Payload = {};
        if (typeof clicksTotal !== 'undefined') {
            apiPayload['clicks_total'] = clicksTotal;
        }
        if (typeof connectionRef !== 'undefined') {
            apiPayload['connection_ref'] = connectionRef;
        }
        if (typeof conversionValueTotal !== 'undefined') {
            apiPayload['conversion_value_total'] = conversionValueTotal;
        }
        if (typeof conversionsTotal !== 'undefined') {
            apiPayload['conversions_total'] = conversionsTotal;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerTermsAccepted !== 'undefined') {
            apiPayload['customer_terms_accepted'] = customerTermsAccepted;
        }
        if (typeof externalAccountId !== 'undefined') {
            apiPayload['external_account_id'] = externalAccountId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof figuresAt !== 'undefined') {
            apiPayload['figures_at'] = figuresAt;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
        }
        if (typeof roas !== 'undefined') {
            apiPayload['roas'] = roas;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof spendTotal !== 'undefined') {
            apiPayload['spend_total'] = spendTotal;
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
     * Every ad account in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    adsAccountsEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/ads/accounts/trash/empty';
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
     * What the nightly purge does, callable by hand: every ad account in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    adsAccountsPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/ads/accounts/trash/purge';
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
     * The first DELETE moves the ad account into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. Only an account that never booked spend or sent a conversion goes into the trash; one that did is refused (`trash_blocked`, blocker `has_history`) — disconnect it instead. Its audience syncs, conversion rules and campaign links stay untouched and do nothing while it is in the trash; they are deleted with it for good. A DELETE on a ad account already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    adsAccountsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one ad account with its connection state and its spend, click and conversion totals. The totals are recounted by the hourly run and after a spend import. An account in the trash is still returned, with `deleted_at` set. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsAccountsGet(params: { id: string }): Promise<Models.AdAccount> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names; status and totals are ignored. Another `platform` or `external_account_id` is refused with 400 `account_fixed`. A new `connection_ref` sets the status to `connected`, or `disconnected` when it is empty, and clears `last_error`; the same value leaves both as they are. An account in the trash is refused with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.clicksTotal - All clicks the spend imports reported. Recounted with spend_total.
     * @param {string} params.connectionRef - The connection a partner's workflow uses. Empty for an account used with the merchant's own login.
     * @param {number} params.conversionValueTotal - The value of those conversions in the account's currency. Recounted with spend_total.
     * @param {number} params.conversionsTotal - Conversions recorded with consent — skipped ones not counted. Recounted with spend_total.
     * @param {string} params.currency - Three-letter currency code, e.g. EUR.
     * @param {string} params.externalAccountId - The account id on the platform (ad account, customer id, LinkedIn account).
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} params.figuresAt - When the totals were last recounted.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - What the merchant calls the account.
     * @param {AdAccountPatchPlatform} params.platform - `meta`, `google_ads` or `linkedin`.
     * @param {number} params.roas - conversion_value_total divided by spend_total, two decimals; empty while nothing was spent.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {number} params.spendTotal - All spend imported for the account, in its currency. Recounted by the hourly run and after each spend import; never written by a caller.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {boolean} params.customerTermsAccepted - Google Ads: the merchant confirmed Google's customer data terms. Without it no audience is uploaded with the own login.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsAccountsUpdate(params: { id: string, clicksTotal?: number, connectionRef?: string, conversionValueTotal?: number, conversionsTotal?: number, currency?: string, externalAccountId?: string, externalRefs?: any, figuresAt?: string, metadata?: any, name?: string, platform?: AdAccountPatchPlatform, roas?: number, sourceData?: any, sourceSyncedAt?: string, spendTotal?: number, idempotencyKey?: string, customerTermsAccepted?: boolean }): Promise<Models.AdAccount> {
        Client.onlyParams(arguments, ['id', 'clicksTotal', 'connectionRef', 'conversionValueTotal', 'conversionsTotal', 'currency', 'externalAccountId', 'externalRefs', 'figuresAt', 'metadata', 'name', 'platform', 'roas', 'sourceData', 'sourceSyncedAt', 'spendTotal', 'idempotencyKey', 'customerTermsAccepted']);
        const id = params?.id;
        const clicksTotal = params?.clicksTotal;
        const connectionRef = params?.connectionRef;
        const conversionValueTotal = params?.conversionValueTotal;
        const conversionsTotal = params?.conversionsTotal;
        const currency = params?.currency;
        const externalAccountId = params?.externalAccountId;
        const externalRefs = params?.externalRefs;
        const figuresAt = params?.figuresAt;
        const metadata = params?.metadata;
        const name = params?.name;
        const platform = params?.platform;
        const roas = params?.roas;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const spendTotal = params?.spendTotal;
        const idempotencyKey = params?.idempotencyKey;
        const customerTermsAccepted = params?.customerTermsAccepted;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof clicksTotal !== 'undefined') {
            apiPayload['clicks_total'] = clicksTotal;
        }
        if (typeof connectionRef !== 'undefined') {
            apiPayload['connection_ref'] = connectionRef;
        }
        if (typeof conversionValueTotal !== 'undefined') {
            apiPayload['conversion_value_total'] = conversionValueTotal;
        }
        if (typeof conversionsTotal !== 'undefined') {
            apiPayload['conversions_total'] = conversionsTotal;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerTermsAccepted !== 'undefined') {
            apiPayload['customer_terms_accepted'] = customerTermsAccepted;
        }
        if (typeof externalAccountId !== 'undefined') {
            apiPayload['external_account_id'] = externalAccountId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof figuresAt !== 'undefined') {
            apiPayload['figures_at'] = figuresAt;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof platform !== 'undefined') {
            apiPayload['platform'] = platform;
        }
        if (typeof roas !== 'undefined') {
            apiPayload['roas'] = roas;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof spendTotal !== 'undefined') {
            apiPayload['spend_total'] = spendTotal;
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
     * Checks that the login reaches the account and clears its problem. An account a partner served is served by this app from then on, and nothing is announced for it any more.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsAccountsConnect(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.AdAccount> {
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

        const apiPath = '/v1/ads/accounts/{id}/connect'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Clears the trash marks on the ad account. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    adsAccountsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/ads/accounts/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The first import reads 30 days, a later one the last week again. `finished` is false when it needs longer than one call: the next run continues.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SpendImportReport>}
     */
    adsAccountsImportSpend(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SpendImportReport> {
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

        const apiPath = '/v1/ads/accounts/{id}/spend/import'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Called by a connector workflow when a login expired or works again.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {AccountStatusStatus} params.status - 
     * @param {string} params.error - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdAccount>}
     */
    adsAccountsStatus(params: { id: string, status: AccountStatusStatus, error?: string, idempotencyKey?: string }): Promise<Models.AdAccount> {
        Client.onlyParams(arguments, ['id', 'status', 'error', 'idempotencyKey']);
        const id = params?.id;
        const status = params?.status;
        const error = params?.error;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof status === 'undefined') {
            throw new RevenexxException('Missing required parameter: "status"');
        }

        const apiPath = '/v1/ads/accounts/{id}/status'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof error !== 'undefined') {
            apiPayload['error'] = error;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
