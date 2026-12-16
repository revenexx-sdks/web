import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class TagManagerContainer {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every container check of this tenant visible in the requested market, paged. Equality filters on plain columns; jsonb columns are answered but not filterable.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.id - Only rows whose `id` equals this value.
     * @param {string} params.containerVersionId - Only rows whose `container_version_id` equals this value.
     * @param {number} params.containerVersionNumber - Only rows whose `container_version_number` equals this value.
     * @param {number} params.policyVersionNumber - Only rows whose `policy_version_number` equals this value.
     * @param {string} params.reason - Only rows whose `reason` equals this value.
     * @param {boolean} params.ok - Only rows whose `ok` equals this value.
     * @param {string} params.checkedAt - Only rows whose `checked_at` equals this value.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: object; items?: Models.TagManagerContainerCheck[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    tagManagerContainerChecksList(params?: { limit?: number, offset?: number, order?: string, id?: string, containerVersionId?: string, containerVersionNumber?: number, policyVersionNumber?: number, reason?: string, ok?: boolean, checkedAt?: string }): Promise<{ filter?: object; items?: Models.TagManagerContainerCheck[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every container check of this tenant visible in the requested market, paged. Equality filters on plain columns; jsonb columns are answered but not filterable.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} id - Only rows whose `id` equals this value.
     * @param {string} containerVersionId - Only rows whose `container_version_id` equals this value.
     * @param {number} containerVersionNumber - Only rows whose `container_version_number` equals this value.
     * @param {number} policyVersionNumber - Only rows whose `policy_version_number` equals this value.
     * @param {string} reason - Only rows whose `reason` equals this value.
     * @param {boolean} ok - Only rows whose `ok` equals this value.
     * @param {string} checkedAt - Only rows whose `checked_at` equals this value.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: object; items?: Models.TagManagerContainerCheck[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerChecksList(limit?: number, offset?: number, order?: string, id?: string, containerVersionId?: string, containerVersionNumber?: number, policyVersionNumber?: number, reason?: string, ok?: boolean, checkedAt?: string): Promise<{ filter?: object; items?: Models.TagManagerContainerCheck[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    tagManagerContainerChecksList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, containerVersionId?: string, containerVersionNumber?: number, policyVersionNumber?: number, reason?: string, ok?: boolean, checkedAt?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?, (boolean)?, (string)?]    
    ): Promise<{ filter?: object; items?: Models.TagManagerContainerCheck[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, containerVersionId?: string, containerVersionNumber?: number, policyVersionNumber?: number, reason?: string, ok?: boolean, checkedAt?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, containerVersionId?: string, containerVersionNumber?: number, policyVersionNumber?: number, reason?: string, ok?: boolean, checkedAt?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                containerVersionId: rest[3] as string,
                containerVersionNumber: rest[4] as number,
                policyVersionNumber: rest[5] as number,
                reason: rest[6] as string,
                ok: rest[7] as boolean,
                checkedAt: rest[8] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const containerVersionId = params.containerVersionId;
        const containerVersionNumber = params.containerVersionNumber;
        const policyVersionNumber = params.policyVersionNumber;
        const reason = params.reason;
        const ok = params.ok;
        const checkedAt = params.checkedAt;


        const apiPath = '/v1/tag-manager/container-checks';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "container_version_id", containerVersionId);
        Client.appendQuery(uri, "container_version_number", containerVersionNumber);
        Client.appendQuery(uri, "policy_version_number", policyVersionNumber);
        Client.appendQuery(uri, "reason", reason);
        Client.appendQuery(uri, "ok", ok);
        Client.appendQuery(uri, "checked_at", checkedAt);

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
     * One container check by id.
     *
     * @param {string} params.id - The id of the container check.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerCheck>}
     */
    tagManagerContainerChecksGet(params: { id: string }): Promise<Models.TagManagerContainerCheck>;
    /**
     * One container check by id.
     *
     * @param {string} id - The id of the container check.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerCheck>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerChecksGet(id: string): Promise<Models.TagManagerContainerCheck>;
    tagManagerContainerChecksGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.TagManagerContainerCheck> {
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

        const apiPath = '/v1/tag-manager/container-checks/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Every container version of this tenant visible in the requested market, paged. Equality filters on plain columns; jsonb columns are answered but not filterable.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.id - Only rows whose `id` equals this value.
     * @param {number} params.number - Only rows whose `number` equals this value.
     * @param {string} params.market - Only rows whose `market` equals this value.
     * @param {string} params.sha256 - Only rows whose `sha256` equals this value.
     * @param {number} params.policyVersionNumber - Only rows whose `policy_version_number` equals this value.
     * @param {string} params.policySha256 - Only rows whose `policy_sha256` equals this value.
     * @param {number} params.rolledBackFrom - Only rows whose `rolled_back_from` equals this value.
     * @param {string} params.note - Only rows whose `note` equals this value.
     * @param {string} params.publishedBy - Only rows whose `published_by` equals this value.
     * @param {string} params.publishedAt - Only rows whose `published_at` equals this value.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: object; items?: Models.TagManagerContainerVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    tagManagerContainerVersionsList(params?: { limit?: number, offset?: number, order?: string, id?: string, number?: number, market?: string, sha256?: string, policyVersionNumber?: number, policySha256?: string, rolledBackFrom?: number, note?: string, publishedBy?: string, publishedAt?: string }): Promise<{ filter?: object; items?: Models.TagManagerContainerVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every container version of this tenant visible in the requested market, paged. Equality filters on plain columns; jsonb columns are answered but not filterable.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} id - Only rows whose `id` equals this value.
     * @param {number} number - Only rows whose `number` equals this value.
     * @param {string} market - Only rows whose `market` equals this value.
     * @param {string} sha256 - Only rows whose `sha256` equals this value.
     * @param {number} policyVersionNumber - Only rows whose `policy_version_number` equals this value.
     * @param {string} policySha256 - Only rows whose `policy_sha256` equals this value.
     * @param {number} rolledBackFrom - Only rows whose `rolled_back_from` equals this value.
     * @param {string} note - Only rows whose `note` equals this value.
     * @param {string} publishedBy - Only rows whose `published_by` equals this value.
     * @param {string} publishedAt - Only rows whose `published_at` equals this value.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: object; items?: Models.TagManagerContainerVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerVersionsList(limit?: number, offset?: number, order?: string, id?: string, number?: number, market?: string, sha256?: string, policyVersionNumber?: number, policySha256?: string, rolledBackFrom?: number, note?: string, publishedBy?: string, publishedAt?: string): Promise<{ filter?: object; items?: Models.TagManagerContainerVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    tagManagerContainerVersionsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, number?: number, market?: string, sha256?: string, policyVersionNumber?: number, policySha256?: string, rolledBackFrom?: number, note?: string, publishedBy?: string, publishedAt?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (number)?, (string)?, (string)?, (number)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: object; items?: Models.TagManagerContainerVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, number?: number, market?: string, sha256?: string, policyVersionNumber?: number, policySha256?: string, rolledBackFrom?: number, note?: string, publishedBy?: string, publishedAt?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, number?: number, market?: string, sha256?: string, policyVersionNumber?: number, policySha256?: string, rolledBackFrom?: number, note?: string, publishedBy?: string, publishedAt?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                number: rest[3] as number,
                market: rest[4] as string,
                sha256: rest[5] as string,
                policyVersionNumber: rest[6] as number,
                policySha256: rest[7] as string,
                rolledBackFrom: rest[8] as number,
                note: rest[9] as string,
                publishedBy: rest[10] as string,
                publishedAt: rest[11] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const number = params.number;
        const market = params.market;
        const sha256 = params.sha256;
        const policyVersionNumber = params.policyVersionNumber;
        const policySha256 = params.policySha256;
        const rolledBackFrom = params.rolledBackFrom;
        const note = params.note;
        const publishedBy = params.publishedBy;
        const publishedAt = params.publishedAt;


        const apiPath = '/v1/tag-manager/container-versions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "number", number);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "sha256", sha256);
        Client.appendQuery(uri, "policy_version_number", policyVersionNumber);
        Client.appendQuery(uri, "policy_sha256", policySha256);
        Client.appendQuery(uri, "rolled_back_from", rolledBackFrom);
        Client.appendQuery(uri, "note", note);
        Client.appendQuery(uri, "published_by", publishedBy);
        Client.appendQuery(uri, "published_at", publishedAt);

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
     * One container version by id.
     *
     * @param {string} params.id - The id of the container version.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     */
    tagManagerContainerVersionsGet(params: { id: string }): Promise<Models.TagManagerContainerVersion>;
    /**
     * One container version by id.
     *
     * @param {string} id - The id of the container version.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerVersionsGet(id: string): Promise<Models.TagManagerContainerVersion>;
    tagManagerContainerVersionsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.TagManagerContainerVersion> {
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

        const apiPath = '/v1/tag-manager/container-versions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Freeze the active marketing tags, triggers and variables for the requested market into a new container version, after checking them against the consent manager's published policy. Every violation is answered at once.
     *
     * @param {string} params.note - A note kept with the version.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     */
    tagManagerContainerPublish(params?: { note?: string, idempotencyKey?: string }): Promise<Models.TagManagerContainerVersion>;
    /**
     * Freeze the active marketing tags, triggers and variables for the requested market into a new container version, after checking them against the consent manager's published policy. Every violation is answered at once.
     *
     * @param {string} note - A note kept with the version.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerPublish(note?: string, idempotencyKey?: string): Promise<Models.TagManagerContainerVersion>;
    tagManagerContainerPublish(
        paramsOrFirst?: { note?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TagManagerContainerVersion> {
        let params: { note?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { note?: string, idempotencyKey?: string };
        } else {
            params = {
                note: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/tag-manager/container/publish';
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     * Check every live container against the consent policy published now and record the result. Also runs on the consent manager's policy_version.published event. Changes no tag.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ results?: ({ market?: string | null; ok?: boolean; policy_version_number?: number | null; version?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] })[] }>}
     */
    tagManagerContainerRecheck(params: { data: object, idempotencyKey?: string }): Promise<{ results?: ({ market?: string | null; ok?: boolean; policy_version_number?: number | null; version?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] })[] }>;
    /**
     * Check every live container against the consent policy published now and record the result. Also runs on the consent manager's policy_version.published event. Changes no tag.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ results?: ({ market?: string | null; ok?: boolean; policy_version_number?: number | null; version?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerRecheck(data: object, idempotencyKey?: string): Promise<{ results?: ({ market?: string | null; ok?: boolean; policy_version_number?: number | null; version?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] })[] }>;
    tagManagerContainerRecheck(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<{ results?: ({ market?: string | null; ok?: boolean; policy_version_number?: number | null; version?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] })[] }> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/tag-manager/container/recheck';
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
     * Publish the snapshot of an earlier version as a NEW version, after the same checks against the policy published now. The old version is not touched.
     *
     * @param {number} params.version - The number of the version to publish again.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     */
    tagManagerContainerRollback(params: { version: number, idempotencyKey?: string }): Promise<Models.TagManagerContainerVersion>;
    /**
     * Publish the snapshot of an earlier version as a NEW version, after the same checks against the policy published now. The old version is not touched.
     *
     * @param {number} version - The number of the version to publish again.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TagManagerContainerVersion>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerRollback(version: number, idempotencyKey?: string): Promise<Models.TagManagerContainerVersion>;
    tagManagerContainerRollback(
        paramsOrFirst: { version: number, idempotencyKey?: string } | number,
        ...rest: [(string)?]    
    ): Promise<Models.TagManagerContainerVersion> {
        let params: { version: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { version: number, idempotencyKey?: string };
        } else {
            params = {
                version: paramsOrFirst as number,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const version = params.version;
        const idempotencyKey = params.idempotencyKey;

        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/tag-manager/container/rollback';
        const apiPayload: Payload = {};
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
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
     * Per market: the live version, its hash and policy version, and the latest check with its violations — what the Studio shows as a notice when a new policy no longer discloses a live vendor.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: object[] }>}
     */
    tagManagerContainerStatus(): Promise<{ items?: object[] }> {

        const apiPath = '/v1/tag-manager/container/status';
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
     * A dry run of the publish: builds the draft for the requested market, reads the consent manager's published policy for it and answers every violation. Writes nothing.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ market?: string | null; ok?: boolean; policy_version_number?: number | null; sha256?: string; tags?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] }>}
     */
    tagManagerContainerValidate(params: { data: object, idempotencyKey?: string }): Promise<{ market?: string | null; ok?: boolean; policy_version_number?: number | null; sha256?: string; tags?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] }>;
    /**
     * A dry run of the publish: builds the draft for the requested market, reads the consent manager's published policy for it and answers every violation. Writes nothing.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ market?: string | null; ok?: boolean; policy_version_number?: number | null; sha256?: string; tags?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerContainerValidate(data: object, idempotencyKey?: string): Promise<{ market?: string | null; ok?: boolean; policy_version_number?: number | null; sha256?: string; tags?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] }>;
    tagManagerContainerValidate(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<{ market?: string | null; ok?: boolean; policy_version_number?: number | null; sha256?: string; tags?: number; violations?: ({ code: 'policy_missing' | 'undisclosed_vendor' | 'undisclosed_chained_vendor' | 'purpose_not_served' | 'unknown_purpose' | 'unsupported_registry_key' | 'invalid_config' | 'duplicate_registry_key' | 'script_not_https' | 'invalid_kind' | 'unknown_variable' | 'unknown_event'; field?: string; message: string; purpose?: string; tag?: string; trigger?: string; variable?: string; vendor?: string })[] }> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/tag-manager/container/validate';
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
     * Mint a token that lets a storefront load the unpublished draft (`?rvx_tm_preview=<token>`). The token is answered once and stored only as its hash.
     *
     * @param {number} params.ttlMinutes - Lifetime in minutes, default 60, at most 7 days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ expires_at?: string; param?: string; token?: string }>}
     */
    tagManagerPreviewCreate(params?: { ttlMinutes?: number, idempotencyKey?: string }): Promise<{ expires_at?: string; param?: string; token?: string }>;
    /**
     * Mint a token that lets a storefront load the unpublished draft (`?rvx_tm_preview=<token>`). The token is answered once and stored only as its hash.
     *
     * @param {number} ttlMinutes - Lifetime in minutes, default 60, at most 7 days.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ expires_at?: string; param?: string; token?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tagManagerPreviewCreate(ttlMinutes?: number, idempotencyKey?: string): Promise<{ expires_at?: string; param?: string; token?: string }>;
    tagManagerPreviewCreate(
        paramsOrFirst?: { ttlMinutes?: number, idempotencyKey?: string } | number,
        ...rest: [(string)?]    
    ): Promise<{ expires_at?: string; param?: string; token?: string }> {
        let params: { ttlMinutes?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { ttlMinutes?: number, idempotencyKey?: string };
        } else {
            params = {
                ttlMinutes: paramsOrFirst as number,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const ttlMinutes = params.ttlMinutes;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/tag-manager/preview';
        const apiPayload: Payload = {};
        if (typeof ttlMinutes !== 'undefined') {
            apiPayload['ttl_minutes'] = ttlMinutes;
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
