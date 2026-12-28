import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PunchoutFieldMappingImportRequestProtocol } from '../enums/punchout-field-mapping-import-request-protocol';
import { PunchoutVocabulariesGetName } from '../enums/punchout-vocabularies-get-name';

export class Punchout {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Returns punchout accounts, one page at a time, enabled or not, never with their credentials. Each carries `entry_url`, the address to give the external system. Columns such as `code`, `protocol`, `enabled` and `external_id` filter by exact value; a key that cannot be filtered on is ignored. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.fallbackContactId - The accounts that sign an unnamed buyer in as this contact. Asked by customers before a contact is deleted for good: an account whose fallback is gone turns every buyer the ERP does not name away. Applied and echoed in `filter`; any account, enabled or not.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutPunchoutAccount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutAccountsList(params?: { limit?: number, offset?: number, order?: string, fallbackContactId?: string }): Promise<{ items?: Models.PunchoutPunchoutAccount[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'fallbackContactId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const fallbackContactId = params?.fallbackContactId;


        const apiPath = '/v1/punchout/accounts';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "fallback_contact_id", fallbackContactId);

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
     * Adds a punchout account; its credentials are stored and never returned. `enabled` defaults to false, and creating an enabled account is refused with 409 unless the tenant has switched the entry URL check off. A `code` or `external_id` already in use is refused with 409. A version the protocol does not have, a half-filled `classification_target` or a `frame_ancestors` entry that is not an origin is refused with 400.
     *
     * @param {string} params.channelCode - 
     * @param {string} params.code - 
     * @param {string} params.name - 
     * @param {string} params.protocol - 
     * @param {string} params.authStrategy - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {object} params.classificationTarget - The classification system and release this account's procurement system files lines under, `{system, release}` — a system code and a release version as the classifications app offers them (GET /v1/classifications/standards). A mapping reading the `classification` source sends each article's class in that target: exactly where the article carries it, translated where a mapping exists, empty where nothing fits. Null — the ordinary case — means the tenant's delivery default, and with none either the shipped cXML rows send the `unspsc` attribute as before. One half without the other is refused.
     * @param {string} params.credentialDomain - 
     * @param {string} params.credentialIdentity - 
     * @param {string} params.credentialSecret - 
     * @param {boolean} params.echoEntryParameters - OCI only: send the entry call's own query parameters back with the hand-back, for an SRM that expects them. Credential parameters are never sent back. Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {boolean} params.enabled - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {string} params.externalId - The key this punchout account has in the system that OWNS it. An account is a partner identity, and the procurement platform on the other side knows the relationship by an id of its own — a supplier id, a vendor number, an IDS customer name. Unique per tenant where it is set, so a repeated import updates the account it wrote last time instead of adding a second one. `code` is what this shop calls the partner; this is what the partner calls itself. Null for an account an operator typed in, which is the ordinary case.
     * @param {object} params.externalRefs - Every OTHER system that knows this partner, keyed by system name — the ERP's vendor number beside the procurement platform's supplier id, because one customer commonly reaches this shop through both. `external_id` is the leading system; this is the rest, and the next one costs no column. Not something to search on: this contract publishes no column filter at all, and the store compares such a field as a whole document — look the account up by `external_id` and read this off the answer.
     * @param {string} params.fallbackContactId - 
     * @param {string} params.frameAncestors - The sites that may show this account's visits inside a frame — the address of the procurement system or trade software that embeds the shop, as http(s) origins separated by spaces or new lines (`*.` allows one level of subdomain). The storefront answers them as the visit's `frame-ancestors`, and only for the visit. Empty — the ordinary case — means the shop opens in a window of its own and cannot be framed. Anything that is not an origin is refused.
     * @param {string} params.idsCustomerName - 
     * @param {string} params.loginToken - 
     * @param {object} params.metadata - Free-form jsonb this tenant owns, and the extension point this entity has never had — anything about the partner relationship that this app does not model, up to the day it earns a column. Nothing here is read when a visit is served: the account's own columns are what the app acts on, `source_data` is what the source said, and this is what you say.
     * @param {string} params.organizationId - 
     * @param {string} params.protocolVersion - The version of its protocol the account speaks — one of GET /punchout/vocabularies/protocol-versions for that protocol: OCI 4.0 or 5.0 (it decides which fields a hand-back carries), an IDS version this shop answers `SV` with. A cXML account states none; each cXML document carries its own. Any other value is refused. Omitted means the protocol's default.
     * @param {string} params.purchaseMode - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {boolean} params.secureOci - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {number} params.sessionTtlOverrideMinutes - How long a visit of this account stays open, overriding the tenant's `session_ttl_minutes` setting. Null — the ordinary case — means the tenant's lifetime.
     * @param {string} params.sharedSecret - 
     * @param {object} params.sourceData - What the source said about this account, kept as it said it. Carries the ETag a write-back has to hand back in `If-Match`, and the source fields this app does not model — without it those are lost on the first edit made here. Not a place for anything the partner authenticates with: what an ERP sends to get in is written to the account's own write-only fields, which no route answers.
     * @param {string} params.sourceSyncedAt - When this account was last confirmed against its source. A delta run asks for changes since it, and an operator reads it to see that a feed has gone quiet. Editing the account here does not touch it: it says when the SOURCE was last seen, not when the row changed. Null for an account no source owns.
     * @param {string} params.startPageUrl - Where a buyer of THIS account lands after entry, overriding the tenant's `storefront_url` setting. Leave it empty: the entry URL is derived from the storefront address (`entry_url`), and an override is for a buyer who should land on a page of their own. Its host is the host the entry URL is derived from.
     * @param {string} params.unknownUserPolicy - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutAccount>}
     */
    punchoutAccountsCreate(params: { channelCode: string, code: string, name: string, protocol: string, authStrategy?: string, classificationTarget?: object, credentialDomain?: string, credentialIdentity?: string, credentialSecret?: string, echoEntryParameters?: boolean, enabled?: boolean, externalId?: string, externalRefs?: object, fallbackContactId?: string, frameAncestors?: string, idsCustomerName?: string, loginToken?: string, metadata?: object, organizationId?: string, protocolVersion?: string, purchaseMode?: string, secureOci?: boolean, sessionTtlOverrideMinutes?: number, sharedSecret?: string, sourceData?: object, sourceSyncedAt?: string, startPageUrl?: string, unknownUserPolicy?: string, idempotencyKey?: string }): Promise<Models.PunchoutAccount> {
        Client.onlyParams(arguments, ['channelCode', 'code', 'name', 'protocol', 'authStrategy', 'classificationTarget', 'credentialDomain', 'credentialIdentity', 'credentialSecret', 'echoEntryParameters', 'enabled', 'externalId', 'externalRefs', 'fallbackContactId', 'frameAncestors', 'idsCustomerName', 'loginToken', 'metadata', 'organizationId', 'protocolVersion', 'purchaseMode', 'secureOci', 'sessionTtlOverrideMinutes', 'sharedSecret', 'sourceData', 'sourceSyncedAt', 'startPageUrl', 'unknownUserPolicy', 'idempotencyKey']);
        const channelCode = params?.channelCode;
        const code = params?.code;
        const name = params?.name;
        const protocol = params?.protocol;
        const authStrategy = params?.authStrategy;
        const classificationTarget = params?.classificationTarget;
        const credentialDomain = params?.credentialDomain;
        const credentialIdentity = params?.credentialIdentity;
        const credentialSecret = params?.credentialSecret;
        const echoEntryParameters = params?.echoEntryParameters;
        const enabled = params?.enabled;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const fallbackContactId = params?.fallbackContactId;
        const frameAncestors = params?.frameAncestors;
        const idsCustomerName = params?.idsCustomerName;
        const loginToken = params?.loginToken;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const protocolVersion = params?.protocolVersion;
        const purchaseMode = params?.purchaseMode;
        const secureOci = params?.secureOci;
        const sessionTtlOverrideMinutes = params?.sessionTtlOverrideMinutes;
        const sharedSecret = params?.sharedSecret;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const startPageUrl = params?.startPageUrl;
        const unknownUserPolicy = params?.unknownUserPolicy;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof channelCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "channelCode"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof protocol === 'undefined') {
            throw new RevenexxException('Missing required parameter: "protocol"');
        }

        const apiPath = '/v1/punchout/accounts';
        const apiPayload: Payload = {};
        if (typeof authStrategy !== 'undefined') {
            apiPayload['auth_strategy'] = authStrategy;
        }
        if (typeof channelCode !== 'undefined') {
            apiPayload['channel_code'] = channelCode;
        }
        if (typeof classificationTarget !== 'undefined') {
            apiPayload['classification_target'] = classificationTarget;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof credentialDomain !== 'undefined') {
            apiPayload['credential_domain'] = credentialDomain;
        }
        if (typeof credentialIdentity !== 'undefined') {
            apiPayload['credential_identity'] = credentialIdentity;
        }
        if (typeof credentialSecret !== 'undefined') {
            apiPayload['credential_secret'] = credentialSecret;
        }
        if (typeof echoEntryParameters !== 'undefined') {
            apiPayload['echo_entry_parameters'] = echoEntryParameters;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof fallbackContactId !== 'undefined') {
            apiPayload['fallback_contact_id'] = fallbackContactId;
        }
        if (typeof frameAncestors !== 'undefined') {
            apiPayload['frame_ancestors'] = frameAncestors;
        }
        if (typeof idsCustomerName !== 'undefined') {
            apiPayload['ids_customer_name'] = idsCustomerName;
        }
        if (typeof loginToken !== 'undefined') {
            apiPayload['login_token'] = loginToken;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof protocolVersion !== 'undefined') {
            apiPayload['protocol_version'] = protocolVersion;
        }
        if (typeof purchaseMode !== 'undefined') {
            apiPayload['purchase_mode'] = purchaseMode;
        }
        if (typeof secureOci !== 'undefined') {
            apiPayload['secure_oci'] = secureOci;
        }
        if (typeof sessionTtlOverrideMinutes !== 'undefined') {
            apiPayload['session_ttl_override_minutes'] = sessionTtlOverrideMinutes;
        }
        if (typeof sharedSecret !== 'undefined') {
            apiPayload['shared_secret'] = sharedSecret;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof startPageUrl !== 'undefined') {
            apiPayload['start_page_url'] = startPageUrl;
        }
        if (typeof unknownUserPolicy !== 'undefined') {
            apiPayload['unknown_user_policy'] = unknownUserPolicy;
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
     * Deletes the account together with its sessions, its own field mappings and its refused entries. An account with a transfer on record is refused with 409; set `enabled: false` instead. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout account.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    punchoutAccountsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one punchout account with its `entry_url`. Credentials are never returned. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout account.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutPunchoutAccount>}
     */
    punchoutAccountsGet(params: { id: string }): Promise<Models.PunchoutPunchoutAccount> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names, credentials included. Enabling a disabled account is refused with 409 until its current entry URL has passed the probe, unless the tenant has switched that check off. A change that alters the entry URL clears the stored probe result. Invalid values are refused with 400 as on create. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout account.
     * @param {string} params.authStrategy - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {string} params.channelCode - 
     * @param {object} params.classificationTarget - The classification system and release this account's procurement system files lines under, `{system, release}` — a system code and a release version as the classifications app offers them (GET /v1/classifications/standards). A mapping reading the `classification` source sends each article's class in that target: exactly where the article carries it, translated where a mapping exists, empty where nothing fits. Null — the ordinary case — means the tenant's delivery default, and with none either the shipped cXML rows send the `unspsc` attribute as before. One half without the other is refused.
     * @param {string} params.code - 
     * @param {string} params.credentialDomain - 
     * @param {string} params.credentialIdentity - 
     * @param {string} params.credentialSecret - 
     * @param {boolean} params.echoEntryParameters - OCI only: send the entry call's own query parameters back with the hand-back, for an SRM that expects them. Credential parameters are never sent back. Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {boolean} params.enabled - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {string} params.externalId - The key this punchout account has in the system that OWNS it. An account is a partner identity, and the procurement platform on the other side knows the relationship by an id of its own — a supplier id, a vendor number, an IDS customer name. Unique per tenant where it is set, so a repeated import updates the account it wrote last time instead of adding a second one. `code` is what this shop calls the partner; this is what the partner calls itself. Null for an account an operator typed in, which is the ordinary case.
     * @param {object} params.externalRefs - Every OTHER system that knows this partner, keyed by system name — the ERP's vendor number beside the procurement platform's supplier id, because one customer commonly reaches this shop through both. `external_id` is the leading system; this is the rest, and the next one costs no column. Not something to search on: this contract publishes no column filter at all, and the store compares such a field as a whole document — look the account up by `external_id` and read this off the answer.
     * @param {string} params.fallbackContactId - 
     * @param {string} params.frameAncestors - The sites that may show this account's visits inside a frame — the address of the procurement system or trade software that embeds the shop, as http(s) origins separated by spaces or new lines (`*.` allows one level of subdomain). The storefront answers them as the visit's `frame-ancestors`, and only for the visit. Empty — the ordinary case — means the shop opens in a window of its own and cannot be framed. Anything that is not an origin is refused.
     * @param {string} params.idsCustomerName - 
     * @param {string} params.loginToken - 
     * @param {object} params.metadata - Free-form jsonb this tenant owns, and the extension point this entity has never had — anything about the partner relationship that this app does not model, up to the day it earns a column. Nothing here is read when a visit is served: the account's own columns are what the app acts on, `source_data` is what the source said, and this is what you say.
     * @param {string} params.name - 
     * @param {string} params.organizationId - 
     * @param {string} params.protocol - 
     * @param {string} params.protocolVersion - The version of its protocol the account speaks — one of GET /punchout/vocabularies/protocol-versions for that protocol: OCI 4.0 or 5.0 (it decides which fields a hand-back carries), an IDS version this shop answers `SV` with. A cXML account states none; each cXML document carries its own. Any other value is refused. Omitted means the protocol's default.
     * @param {string} params.purchaseMode - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {boolean} params.secureOci - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {number} params.sessionTtlOverrideMinutes - How long a visit of this account stays open, overriding the tenant's `session_ttl_minutes` setting. Null — the ordinary case — means the tenant's lifetime.
     * @param {string} params.sharedSecret - 
     * @param {object} params.sourceData - What the source said about this account, kept as it said it. Carries the ETag a write-back has to hand back in `If-Match`, and the source fields this app does not model — without it those are lost on the first edit made here. Not a place for anything the partner authenticates with: what an ERP sends to get in is written to the account's own write-only fields, which no route answers.
     * @param {string} params.sourceSyncedAt - When this account was last confirmed against its source. A delta run asks for changes since it, and an operator reads it to see that a feed has gone quiet. Editing the account here does not touch it: it says when the SOURCE was last seen, not when the row changed. Null for an account no source owns.
     * @param {string} params.startPageUrl - Where a buyer of THIS account lands after entry, overriding the tenant's `storefront_url` setting. Leave it empty: the entry URL is derived from the storefront address (`entry_url`), and an override is for a buyer who should land on a page of their own. Its host is the host the entry URL is derived from.
     * @param {string} params.unknownUserPolicy - Null is ignored: a new account takes the default, a corrected one keeps its value.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutAccount>}
     */
    punchoutAccountsUpdate(params: { id: string, authStrategy?: string, channelCode?: string, classificationTarget?: object, code?: string, credentialDomain?: string, credentialIdentity?: string, credentialSecret?: string, echoEntryParameters?: boolean, enabled?: boolean, externalId?: string, externalRefs?: object, fallbackContactId?: string, frameAncestors?: string, idsCustomerName?: string, loginToken?: string, metadata?: object, name?: string, organizationId?: string, protocol?: string, protocolVersion?: string, purchaseMode?: string, secureOci?: boolean, sessionTtlOverrideMinutes?: number, sharedSecret?: string, sourceData?: object, sourceSyncedAt?: string, startPageUrl?: string, unknownUserPolicy?: string, idempotencyKey?: string }): Promise<Models.PunchoutAccount> {
        Client.onlyParams(arguments, ['id', 'authStrategy', 'channelCode', 'classificationTarget', 'code', 'credentialDomain', 'credentialIdentity', 'credentialSecret', 'echoEntryParameters', 'enabled', 'externalId', 'externalRefs', 'fallbackContactId', 'frameAncestors', 'idsCustomerName', 'loginToken', 'metadata', 'name', 'organizationId', 'protocol', 'protocolVersion', 'purchaseMode', 'secureOci', 'sessionTtlOverrideMinutes', 'sharedSecret', 'sourceData', 'sourceSyncedAt', 'startPageUrl', 'unknownUserPolicy', 'idempotencyKey']);
        const id = params?.id;
        const authStrategy = params?.authStrategy;
        const channelCode = params?.channelCode;
        const classificationTarget = params?.classificationTarget;
        const code = params?.code;
        const credentialDomain = params?.credentialDomain;
        const credentialIdentity = params?.credentialIdentity;
        const credentialSecret = params?.credentialSecret;
        const echoEntryParameters = params?.echoEntryParameters;
        const enabled = params?.enabled;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const fallbackContactId = params?.fallbackContactId;
        const frameAncestors = params?.frameAncestors;
        const idsCustomerName = params?.idsCustomerName;
        const loginToken = params?.loginToken;
        const metadata = params?.metadata;
        const name = params?.name;
        const organizationId = params?.organizationId;
        const protocol = params?.protocol;
        const protocolVersion = params?.protocolVersion;
        const purchaseMode = params?.purchaseMode;
        const secureOci = params?.secureOci;
        const sessionTtlOverrideMinutes = params?.sessionTtlOverrideMinutes;
        const sharedSecret = params?.sharedSecret;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const startPageUrl = params?.startPageUrl;
        const unknownUserPolicy = params?.unknownUserPolicy;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/accounts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof authStrategy !== 'undefined') {
            apiPayload['auth_strategy'] = authStrategy;
        }
        if (typeof channelCode !== 'undefined') {
            apiPayload['channel_code'] = channelCode;
        }
        if (typeof classificationTarget !== 'undefined') {
            apiPayload['classification_target'] = classificationTarget;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof credentialDomain !== 'undefined') {
            apiPayload['credential_domain'] = credentialDomain;
        }
        if (typeof credentialIdentity !== 'undefined') {
            apiPayload['credential_identity'] = credentialIdentity;
        }
        if (typeof credentialSecret !== 'undefined') {
            apiPayload['credential_secret'] = credentialSecret;
        }
        if (typeof echoEntryParameters !== 'undefined') {
            apiPayload['echo_entry_parameters'] = echoEntryParameters;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof fallbackContactId !== 'undefined') {
            apiPayload['fallback_contact_id'] = fallbackContactId;
        }
        if (typeof frameAncestors !== 'undefined') {
            apiPayload['frame_ancestors'] = frameAncestors;
        }
        if (typeof idsCustomerName !== 'undefined') {
            apiPayload['ids_customer_name'] = idsCustomerName;
        }
        if (typeof loginToken !== 'undefined') {
            apiPayload['login_token'] = loginToken;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof protocolVersion !== 'undefined') {
            apiPayload['protocol_version'] = protocolVersion;
        }
        if (typeof purchaseMode !== 'undefined') {
            apiPayload['purchase_mode'] = purchaseMode;
        }
        if (typeof secureOci !== 'undefined') {
            apiPayload['secure_oci'] = secureOci;
        }
        if (typeof sessionTtlOverrideMinutes !== 'undefined') {
            apiPayload['session_ttl_override_minutes'] = sessionTtlOverrideMinutes;
        }
        if (typeof sharedSecret !== 'undefined') {
            apiPayload['shared_secret'] = sharedSecret;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof startPageUrl !== 'undefined') {
            apiPayload['start_page_url'] = startPageUrl;
        }
        if (typeof unknownUserPolicy !== 'undefined') {
            apiPayload['unknown_user_policy'] = unknownUserPolicy;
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
     * What a buyer's system would receive, before a buyer is in the shop: the account's mappings run over a cart that exists, through the same production code a real hand-back runs, and the field set or the document that comes out. Writes nothing — no visit, no transfer, no correlation key kept — and posts nothing. `mapping` says which mappings produced nothing and why, because a field the document deliberately leaves out reads exactly like one whose source resolved to nothing and only one of the two is a fault.
     *
     * @param {string} params.id - Id of the punchout account.
     * @param {string} params.cartId - The cart to produce the payload for — already priced, the way a hand-back reads one.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutReturnPreview>}
     */
    punchoutAccountsPreview(params: { id: string, cartId: string, idempotencyKey?: string }): Promise<Models.PunchoutReturnPreview> {
        Client.onlyParams(arguments, ['id', 'cartId', 'idempotencyKey']);
        const id = params?.id;
        const cartId = params?.cartId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof cartId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cartId"');
        }

        const apiPath = '/v1/punchout/accounts/{id}/preview'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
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
     * Punchout entry is served on the tenant's own storefront host and never by this app (adr/ADR-0002), so whether an account is reachable is a fact about somebody else's runtime — a per-DOMAIN fact, which no install-time check can see. The probe calls the account's own public entry address, carrying a single-use token this app's entry route echoes back, and records what it found: reachable, not_found, not_entry, wrong_host, tls, timeout, unreachable, unconfigured. Only the echo counts as reachable — a storefront that answers 200 with its own page for every unknown path is exactly the setup this exists to catch. The outcome, the address it was taken on and what came back are answered and kept on the account. Changing the entry URL retires the finding.
     *
     * @param {string} params.id - Id of the punchout account.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutEntryProbeResult>}
     */
    punchoutAccountsProbe(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.PunchoutEntryProbeResult> {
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

        const apiPath = '/v1/punchout/accounts/{id}/probe'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The operator's way to tell "the ERP is configured wrong" from "we are broken", with no procurement system in the loop. Builds the entry call this account would receive — its own credentials, in the transport its standard uses — hands it to the same adapter an ERP reaches, and answers the status, the headers and the body the storefront would have written out, rather than a summary of them. It leaves nothing that acts: an entry call opens a visit, so the visit it opened is marked as the tester's and revoked before the answer goes back, its refusals do not count against the credential throttle, and it sends no action that imports a cart. It creates no cart and records no transfer.
     *
     * @param {string} params.id - Id of the punchout account.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutEntryTestResult>}
     */
    punchoutAccountsTest(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.PunchoutEntryTestResult> {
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

        const apiPath = '/v1/punchout/accounts/{id}/test'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Adds the shipped field mappings the tenant is missing, for all three protocols. A tenant-wide mapping with the same scope and target is left as it is, switched off or not. Some older mappings are also moved to current sources. It runs on install and upgrade too, and is safe to repeat.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutDefaultsResult>}
     */
    punchoutDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.PunchoutDefaultsResult> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/punchout/defaults';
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
     * Returns the refused entry calls and claims, with the reason the external system is not told. The app writes them; callers only read. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutEntryRefusal[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutEntryRefusalsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PunchoutEntryRefusal[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/punchout/entry-refusals';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * cXML PunchOutSetupRequest for the account named in the path. The answer must be the PunchOutSetupResponse itself, in the same HTTP response — which is the whole reason ADR-0002 exists. What authenticates is Sender/Credential, not From: in the usual shape a network hub has already verified the buyer and presents its OWN credential (§5.3.2.2). Direct PunchOut (§5.7) authenticates by MAC or client certificate and is not supported. A requisition is reopened with operation — create, edit and inspect are served, with the ERP sending the lines back in the request and inspect recorded as view-only; source is not. Reached from the tenant's storefront host, never from this app's own URL and never as a public gateway route — see adr/ADR-0002. The storefront pass-through forwards the ERP's request as the envelope above and returns this answer unchanged.
     *
     * @param {string} params.accountCode - The `code` of the punchout account the external system enters.
     * @param {string} params.method - The method the external system used ('GET' for a typical OCI entry, 'POST' for cXML/IDS).
     * @param {string} params.bodyB64 - The raw request body, base64-encoded. Base64 because a cXML or IDS document must survive byte-for-byte — re-serialising it breaks signatures and encodings.
     * @param {string} params.clientIp - The external system's IP, for the session record and rate accounting.
     * @param {string} params.contentType - The body content type as sent.
     * @param {object} params.headers - Request headers as sent, minus hop-by-hop and storefront session headers.
     * @param {object} params.query - Query parameters as sent — OCI carries USERNAME/PASSWORD/HOOK_URL here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutEntryResponse>}
     */
    punchoutEntryCxml(params: { accountCode: string, method: string, bodyB64?: string, clientIp?: string, contentType?: string, headers?: object, query?: object, idempotencyKey?: string }): Promise<Models.PunchoutEntryResponse> {
        Client.onlyParams(arguments, ['accountCode', 'method', 'bodyB64', 'clientIp', 'contentType', 'headers', 'query', 'idempotencyKey']);
        const accountCode = params?.accountCode;
        const method = params?.method;
        const bodyB64 = params?.bodyB64;
        const clientIp = params?.clientIp;
        const contentType = params?.contentType;
        const headers = params?.headers;
        const query = params?.query;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof accountCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountCode"');
        }
        if (typeof method === 'undefined') {
            throw new RevenexxException('Missing required parameter: "method"');
        }

        const apiPath = '/v1/punchout/entry/cxml/{account_code}'.replace('{account_code}', encodeURIComponent(Client.simpleValue(accountCode)));
        const apiPayload: Payload = {};
        if (typeof bodyB64 !== 'undefined') {
            apiPayload['body_b64'] = bodyB64;
        }
        if (typeof clientIp !== 'undefined') {
            apiPayload['client_ip'] = clientIp;
        }
        if (typeof contentType !== 'undefined') {
            apiPayload['content_type'] = contentType;
        }
        if (typeof headers !== 'undefined') {
            apiPayload['headers'] = headers;
        }
        if (typeof method !== 'undefined') {
            apiPayload['method'] = method;
        }
        if (typeof query !== 'undefined') {
            apiPayload['query'] = query;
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
     * IDS entry on one shared endpoint: the account is resolved from name_kunde in the body and authenticated with pw_kunde, plus kndnr where the tenant requires it or the call sends it — what LI answers is what is enforced. POST-only with multipart/form-data — the standard rules GET out because a cart does not fit in a query string (§5.1a) — and parameter names are lower-case single words. WKE (shop), ADL (one article), AS (a search) and WKS (a cart sent in, which always becomes a NEW cart) authenticate; LI and SV are answered BEFORE authentication, because the standard sends only the action code with them and they are what makes setup self-service. HLS, the heating-label list, is refused as not implemented rather than falling through to "come in and shop". Reached from the tenant's storefront host, never from this app's own URL and never as a public gateway route — see adr/ADR-0002. The storefront pass-through forwards the ERP's request as the envelope above and returns this answer unchanged.
     *
     * @param {string} params.method - The method the external system used ('GET' for a typical OCI entry, 'POST' for cXML/IDS).
     * @param {string} params.bodyB64 - The raw request body, base64-encoded. Base64 because a cXML or IDS document must survive byte-for-byte — re-serialising it breaks signatures and encodings.
     * @param {string} params.clientIp - The external system's IP, for the session record and rate accounting.
     * @param {string} params.contentType - The body content type as sent.
     * @param {object} params.headers - Request headers as sent, minus hop-by-hop and storefront session headers.
     * @param {object} params.query - Query parameters as sent — OCI carries USERNAME/PASSWORD/HOOK_URL here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutEntryResponse>}
     */
    punchoutEntryIds(params: { method: string, bodyB64?: string, clientIp?: string, contentType?: string, headers?: object, query?: object, idempotencyKey?: string }): Promise<Models.PunchoutEntryResponse> {
        Client.onlyParams(arguments, ['method', 'bodyB64', 'clientIp', 'contentType', 'headers', 'query', 'idempotencyKey']);
        const method = params?.method;
        const bodyB64 = params?.bodyB64;
        const clientIp = params?.clientIp;
        const contentType = params?.contentType;
        const headers = params?.headers;
        const query = params?.query;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof method === 'undefined') {
            throw new RevenexxException('Missing required parameter: "method"');
        }

        const apiPath = '/v1/punchout/entry/ids';
        const apiPayload: Payload = {};
        if (typeof bodyB64 !== 'undefined') {
            apiPayload['body_b64'] = bodyB64;
        }
        if (typeof clientIp !== 'undefined') {
            apiPayload['client_ip'] = clientIp;
        }
        if (typeof contentType !== 'undefined') {
            apiPayload['content_type'] = contentType;
        }
        if (typeof headers !== 'undefined') {
            apiPayload['headers'] = headers;
        }
        if (typeof method !== 'undefined') {
            apiPayload['method'] = method;
        }
        if (typeof query !== 'undefined') {
            apiPayload['query'] = query;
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
     * OCI entry for the account named in the path — V8's externalIdentifier, so an existing ERP configuration migrates unchanged. Answers a 302 to the account's start page carrying the session handle, and nothing else: no credential and no sign-in secret ride in a redirect. FUNCTION is a closed upper-case set and only its ABSENCE means "let the buyer shop"; the Level 2 functions (DETAIL, VALIDATE, SOURCING, BACKGROUND_SEARCH, DOWNLOADJSON, DETAILADD, QUANTITYCHECK) answer 501 naming the one asked for, and an undefined one a 400 — neither counts against the credential throttle. This address also carries Secure OCI's two backend legs, INITIALIZE and RETRIEVEOCI, where the cart is FETCHED rather than posted. Reached from the tenant's storefront host, never from this app's own URL and never as a public gateway route — see adr/ADR-0002. The storefront pass-through forwards the ERP's request as the envelope above and returns this answer unchanged.
     *
     * @param {string} params.accountCode - The `code` of the punchout account the external system enters.
     * @param {string} params.method - The method the external system used ('GET' for a typical OCI entry, 'POST' for cXML/IDS).
     * @param {string} params.bodyB64 - The raw request body, base64-encoded. Base64 because a cXML or IDS document must survive byte-for-byte — re-serialising it breaks signatures and encodings.
     * @param {string} params.clientIp - The external system's IP, for the session record and rate accounting.
     * @param {string} params.contentType - The body content type as sent.
     * @param {object} params.headers - Request headers as sent, minus hop-by-hop and storefront session headers.
     * @param {object} params.query - Query parameters as sent — OCI carries USERNAME/PASSWORD/HOOK_URL here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutEntryResponse>}
     */
    punchoutEntryOci(params: { accountCode: string, method: string, bodyB64?: string, clientIp?: string, contentType?: string, headers?: object, query?: object, idempotencyKey?: string }): Promise<Models.PunchoutEntryResponse> {
        Client.onlyParams(arguments, ['accountCode', 'method', 'bodyB64', 'clientIp', 'contentType', 'headers', 'query', 'idempotencyKey']);
        const accountCode = params?.accountCode;
        const method = params?.method;
        const bodyB64 = params?.bodyB64;
        const clientIp = params?.clientIp;
        const contentType = params?.contentType;
        const headers = params?.headers;
        const query = params?.query;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof accountCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountCode"');
        }
        if (typeof method === 'undefined') {
            throw new RevenexxException('Missing required parameter: "method"');
        }

        const apiPath = '/v1/punchout/entry/oci/{account_code}'.replace('{account_code}', encodeURIComponent(Client.simpleValue(accountCode)));
        const apiPayload: Payload = {};
        if (typeof bodyB64 !== 'undefined') {
            apiPayload['body_b64'] = bodyB64;
        }
        if (typeof clientIp !== 'undefined') {
            apiPayload['client_ip'] = clientIp;
        }
        if (typeof contentType !== 'undefined') {
            apiPayload['content_type'] = contentType;
        }
        if (typeof headers !== 'undefined') {
            apiPayload['headers'] = headers;
        }
        if (typeof method !== 'undefined') {
            apiPayload['method'] = method;
        }
        if (typeof query !== 'undefined') {
            apiPayload['query'] = query;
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
     * Returns field mappings, one page at a time, both the tenant-wide ones and those of single accounts. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutFieldMapping[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutFieldMappingsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PunchoutFieldMapping[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/punchout/field-mappings';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Adds a mapping that fills one field of the hand-back. Without `account_id` it applies to every account of the protocol; with one, it replaces the tenant-wide mapping of the same scope and target for that account. A `target_kind` the protocol cannot serve is refused with 400. A second mapping for the same account, protocol, document, scope and target is refused with 409.
     *
     * @param {string} params.protocol - 
     * @param {string} params.source - 
     * @param {string} params.target - 
     * @param {string} params.targetKind - 
     * @param {string} params.accountId - 
     * @param {string} params.document - 
     * @param {string} params.emit - 
     * @param {boolean} params.enabled - 
     * @param {object} params.mutators - 
     * @param {number} params.position - 
     * @param {string} params.scope - 
     * @param {object} params.sourceConfig - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutFieldMapping>}
     */
    punchoutFieldMappingsCreate(params: { protocol: string, source: string, target: string, targetKind: string, accountId?: string, document?: string, emit?: string, enabled?: boolean, mutators?: object, position?: number, scope?: string, sourceConfig?: object, idempotencyKey?: string }): Promise<Models.PunchoutFieldMapping> {
        Client.onlyParams(arguments, ['protocol', 'source', 'target', 'targetKind', 'accountId', 'document', 'emit', 'enabled', 'mutators', 'position', 'scope', 'sourceConfig', 'idempotencyKey']);
        const protocol = params?.protocol;
        const source = params?.source;
        const target = params?.target;
        const targetKind = params?.targetKind;
        const accountId = params?.accountId;
        const document = params?.document;
        const emit = params?.emit;
        const enabled = params?.enabled;
        const mutators = params?.mutators;
        const position = params?.position;
        const scope = params?.scope;
        const sourceConfig = params?.sourceConfig;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof protocol === 'undefined') {
            throw new RevenexxException('Missing required parameter: "protocol"');
        }
        if (typeof source === 'undefined') {
            throw new RevenexxException('Missing required parameter: "source"');
        }
        if (typeof target === 'undefined') {
            throw new RevenexxException('Missing required parameter: "target"');
        }
        if (typeof targetKind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "targetKind"');
        }

        const apiPath = '/v1/punchout/field-mappings';
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof document !== 'undefined') {
            apiPayload['document'] = document;
        }
        if (typeof emit !== 'undefined') {
            apiPayload['emit'] = emit;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof mutators !== 'undefined') {
            apiPayload['mutators'] = mutators;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof sourceConfig !== 'undefined') {
            apiPayload['source_config'] = sourceConfig;
        }
        if (typeof target !== 'undefined') {
            apiPayload['target'] = target;
        }
        if (typeof targetKind !== 'undefined') {
            apiPayload['target_kind'] = targetKind;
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
     * The inverse of the import, and what makes a configuration reviewable and restorable outside the editor — and diffable against the installation it came from. Not a perfect inverse, and it says so: a mapping whose source the old platform has no driver for is left out and named in `dropped`.
     *
     * @param {string} params.accountId - The account whose mappings are written out.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutFieldMappingExportResult>}
     */
    punchoutFieldMappingsExport(params: { accountId: string }): Promise<Models.PunchoutFieldMappingExportResult> {
        Client.onlyParams(arguments, ['accountId']);
        const accountId = params?.accountId;

        if (typeof accountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountId"');
        }

        const apiPath = '/v1/punchout/field-mappings/export';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "account_id", accountId);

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
     * Takes a V8 `field_mapping` — the whole column, one protocol's sub-object, or what V8's own export action writes — and records it as mappings for one account. Idempotent on the record's own key (protocol, document, scope, target): re-importing a corrected configuration corrects the rows rather than adding beside them, which is what makes a migration rehearsable. A rule this vocabulary cannot express is NEVER stored and comes back in `refused` with the target it filled, the type it named and why; `skipped` names a group the old platform itself never read.
     *
     * @param {string} params.accountId - The account the configuration belongs to.
     * @param {object} params.configuration - The configuration as the old platform stored it.
     * @param {PunchoutFieldMappingImportRequestProtocol} params.protocol - Optional, and only as a check: it has to be the protocol the account speaks. IDS has no configuration to carry over — the old platform held its document in code.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutFieldMappingImportResult>}
     */
    punchoutFieldMappingsImport(params: { accountId: string, configuration: object, protocol?: PunchoutFieldMappingImportRequestProtocol, idempotencyKey?: string }): Promise<Models.PunchoutFieldMappingImportResult> {
        Client.onlyParams(arguments, ['accountId', 'configuration', 'protocol', 'idempotencyKey']);
        const accountId = params?.accountId;
        const configuration = params?.configuration;
        const protocol = params?.protocol;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof accountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountId"');
        }
        if (typeof configuration === 'undefined') {
            throw new RevenexxException('Missing required parameter: "configuration"');
        }

        const apiPath = '/v1/punchout/field-mappings/import';
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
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
     * Removes the mapping for good. A deleted shipped default comes back the next time the defaults are seeded, so set `enabled: false` to switch one off. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the field mapping.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    punchoutFieldMappingsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/field-mappings/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one field mapping with its target, source and mutators. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the field mapping.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutFieldMapping>}
     */
    punchoutFieldMappingsGet(params: { id: string }): Promise<Models.PunchoutFieldMapping> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/field-mappings/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. The mapping that results must still be one its protocol can serve (400). An unknown id answers 404.
     *
     * @param {string} params.id - Id of the field mapping.
     * @param {string} params.accountId - 
     * @param {string} params.document - 
     * @param {string} params.emit - 
     * @param {boolean} params.enabled - 
     * @param {object} params.mutators - 
     * @param {number} params.position - 
     * @param {string} params.protocol - 
     * @param {string} params.scope - 
     * @param {string} params.source - 
     * @param {object} params.sourceConfig - 
     * @param {string} params.target - 
     * @param {string} params.targetKind - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutFieldMapping>}
     */
    punchoutFieldMappingsUpdate(params: { id: string, accountId?: string, document?: string, emit?: string, enabled?: boolean, mutators?: object, position?: number, protocol?: string, scope?: string, source?: string, sourceConfig?: object, target?: string, targetKind?: string, idempotencyKey?: string }): Promise<Models.PunchoutFieldMapping> {
        Client.onlyParams(arguments, ['id', 'accountId', 'document', 'emit', 'enabled', 'mutators', 'position', 'protocol', 'scope', 'source', 'sourceConfig', 'target', 'targetKind', 'idempotencyKey']);
        const id = params?.id;
        const accountId = params?.accountId;
        const document = params?.document;
        const emit = params?.emit;
        const enabled = params?.enabled;
        const mutators = params?.mutators;
        const position = params?.position;
        const protocol = params?.protocol;
        const scope = params?.scope;
        const source = params?.source;
        const sourceConfig = params?.sourceConfig;
        const target = params?.target;
        const targetKind = params?.targetKind;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/field-mappings/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof document !== 'undefined') {
            apiPayload['document'] = document;
        }
        if (typeof emit !== 'undefined') {
            apiPayload['emit'] = emit;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof mutators !== 'undefined') {
            apiPayload['mutators'] = mutators;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof sourceConfig !== 'undefined') {
            apiPayload['source_config'] = sourceConfig;
        }
        if (typeof target !== 'undefined') {
            apiPayload['target'] = target;
        }
        if (typeof targetKind !== 'undefined') {
            apiPayload['target_kind'] = targetKind;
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
     * Returns punchout sessions, one page at a time, test visits included. Open sessions that have run out are marked `expired` before the list is read. Every column doubles as an exact-match query filter, and other query keys are ignored. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutSession[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutSessionsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PunchoutSession[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/punchout/sessions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Opens a session by hand for an account, without the checks an entry call makes. An `account_id` that names no account is refused with 400. The session always starts as `open` and takes its `purchase_mode` from the account.
     *
     * @param {string} params.accountId - 
     * @param {string} params.channelCode - 
     * @param {string} params.expiresAt - 
     * @param {string} params.protocol - 
     * @param {string} params.psid - 
     * @param {string} params.cartId - 
     * @param {string} params.claimedAt - 
     * @param {string} params.closedReason - 
     * @param {string} params.contactId - 
     * @param {string} params.correlationKey - 
     * @param {string} params.entryAction - 
     * @param {object} params.entryIntent - 
     * @param {object} params.entryPayload - 
     * @param {string} params.externalUserId - 
     * @param {string} params.orderId - 
     * @param {string} params.orderNumber - 
     * @param {string} params.orderStatus - 
     * @param {string} params.orderedAt - 
     * @param {string} params.organizationId - 
     * @param {string} params.origin - 
     * @param {string} params.purchaseMode - 
     * @param {string} params.returnMethod - 
     * @param {string} params.returnUrl - 
     * @param {string} params.secureSessionId - 
     * @param {string} params.secureSessionUsedAt - 
     * @param {string} params.secureTransmissionId - 
     * @param {string} params.status - 
     * @param {string} params.transferredAt - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutSession>}
     */
    punchoutSessionsCreate(params: { accountId: string, channelCode: string, expiresAt: string, protocol: string, psid: string, cartId?: string, claimedAt?: string, closedReason?: string, contactId?: string, correlationKey?: string, entryAction?: string, entryIntent?: object, entryPayload?: object, externalUserId?: string, orderId?: string, orderNumber?: string, orderStatus?: string, orderedAt?: string, organizationId?: string, origin?: string, purchaseMode?: string, returnMethod?: string, returnUrl?: string, secureSessionId?: string, secureSessionUsedAt?: string, secureTransmissionId?: string, status?: string, transferredAt?: string, idempotencyKey?: string }): Promise<Models.PunchoutSession> {
        Client.onlyParams(arguments, ['accountId', 'channelCode', 'expiresAt', 'protocol', 'psid', 'cartId', 'claimedAt', 'closedReason', 'contactId', 'correlationKey', 'entryAction', 'entryIntent', 'entryPayload', 'externalUserId', 'orderId', 'orderNumber', 'orderStatus', 'orderedAt', 'organizationId', 'origin', 'purchaseMode', 'returnMethod', 'returnUrl', 'secureSessionId', 'secureSessionUsedAt', 'secureTransmissionId', 'status', 'transferredAt', 'idempotencyKey']);
        const accountId = params?.accountId;
        const channelCode = params?.channelCode;
        const expiresAt = params?.expiresAt;
        const protocol = params?.protocol;
        const psid = params?.psid;
        const cartId = params?.cartId;
        const claimedAt = params?.claimedAt;
        const closedReason = params?.closedReason;
        const contactId = params?.contactId;
        const correlationKey = params?.correlationKey;
        const entryAction = params?.entryAction;
        const entryIntent = params?.entryIntent;
        const entryPayload = params?.entryPayload;
        const externalUserId = params?.externalUserId;
        const orderId = params?.orderId;
        const orderNumber = params?.orderNumber;
        const orderStatus = params?.orderStatus;
        const orderedAt = params?.orderedAt;
        const organizationId = params?.organizationId;
        const origin = params?.origin;
        const purchaseMode = params?.purchaseMode;
        const returnMethod = params?.returnMethod;
        const returnUrl = params?.returnUrl;
        const secureSessionId = params?.secureSessionId;
        const secureSessionUsedAt = params?.secureSessionUsedAt;
        const secureTransmissionId = params?.secureTransmissionId;
        const status = params?.status;
        const transferredAt = params?.transferredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof accountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountId"');
        }
        if (typeof channelCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "channelCode"');
        }
        if (typeof expiresAt === 'undefined') {
            throw new RevenexxException('Missing required parameter: "expiresAt"');
        }
        if (typeof protocol === 'undefined') {
            throw new RevenexxException('Missing required parameter: "protocol"');
        }
        if (typeof psid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "psid"');
        }

        const apiPath = '/v1/punchout/sessions';
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelCode !== 'undefined') {
            apiPayload['channel_code'] = channelCode;
        }
        if (typeof claimedAt !== 'undefined') {
            apiPayload['claimed_at'] = claimedAt;
        }
        if (typeof closedReason !== 'undefined') {
            apiPayload['closed_reason'] = closedReason;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof correlationKey !== 'undefined') {
            apiPayload['correlation_key'] = correlationKey;
        }
        if (typeof entryAction !== 'undefined') {
            apiPayload['entry_action'] = entryAction;
        }
        if (typeof entryIntent !== 'undefined') {
            apiPayload['entry_intent'] = entryIntent;
        }
        if (typeof entryPayload !== 'undefined') {
            apiPayload['entry_payload'] = entryPayload;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof externalUserId !== 'undefined') {
            apiPayload['external_user_id'] = externalUserId;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof orderNumber !== 'undefined') {
            apiPayload['order_number'] = orderNumber;
        }
        if (typeof orderStatus !== 'undefined') {
            apiPayload['order_status'] = orderStatus;
        }
        if (typeof orderedAt !== 'undefined') {
            apiPayload['ordered_at'] = orderedAt;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof origin !== 'undefined') {
            apiPayload['origin'] = origin;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof psid !== 'undefined') {
            apiPayload['psid'] = psid;
        }
        if (typeof purchaseMode !== 'undefined') {
            apiPayload['purchase_mode'] = purchaseMode;
        }
        if (typeof returnMethod !== 'undefined') {
            apiPayload['return_method'] = returnMethod;
        }
        if (typeof returnUrl !== 'undefined') {
            apiPayload['return_url'] = returnUrl;
        }
        if (typeof secureSessionId !== 'undefined') {
            apiPayload['secure_session_id'] = secureSessionId;
        }
        if (typeof secureSessionUsedAt !== 'undefined') {
            apiPayload['secure_session_used_at'] = secureSessionUsedAt;
        }
        if (typeof secureTransmissionId !== 'undefined') {
            apiPayload['secure_transmission_id'] = secureTransmissionId;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof transferredAt !== 'undefined') {
            apiPayload['transferred_at'] = transferredAt;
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
     * Removes the session for good. A session with a transfer on record is refused with 409. To end a visit and keep its record, set `status` to `revoked` instead. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout session, not its `psid`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    punchoutSessionsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/sessions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one session by its id. An open session past `expires_at` is marked `expired` first. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout session, not its `psid`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutSession>}
     */
    punchoutSessionsGet(params: { id: string }): Promise<Models.PunchoutSession> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/sessions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes an `open` session; one that is closed or has run out is refused with 409. Setting `status` to `transferred`, `expired` or `revoked` closes it for good. `ordered` is refused with 400, because only POST /punchout/sessions/{psid}/ordered records an order. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the punchout session, not its `psid`.
     * @param {string} params.accountId - 
     * @param {string} params.cartId - 
     * @param {string} params.channelCode - 
     * @param {string} params.claimedAt - 
     * @param {string} params.closedReason - 
     * @param {string} params.contactId - 
     * @param {string} params.correlationKey - 
     * @param {string} params.entryAction - 
     * @param {object} params.entryIntent - 
     * @param {object} params.entryPayload - 
     * @param {string} params.expiresAt - 
     * @param {string} params.externalUserId - 
     * @param {string} params.orderId - 
     * @param {string} params.orderNumber - 
     * @param {string} params.orderStatus - 
     * @param {string} params.orderedAt - 
     * @param {string} params.organizationId - 
     * @param {string} params.origin - 
     * @param {string} params.protocol - 
     * @param {string} params.psid - 
     * @param {string} params.purchaseMode - 
     * @param {string} params.returnMethod - 
     * @param {string} params.returnUrl - 
     * @param {string} params.secureSessionId - 
     * @param {string} params.secureSessionUsedAt - 
     * @param {string} params.secureTransmissionId - 
     * @param {string} params.status - 
     * @param {string} params.transferredAt - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutSession>}
     */
    punchoutSessionsUpdate(params: { id: string, accountId?: string, cartId?: string, channelCode?: string, claimedAt?: string, closedReason?: string, contactId?: string, correlationKey?: string, entryAction?: string, entryIntent?: object, entryPayload?: object, expiresAt?: string, externalUserId?: string, orderId?: string, orderNumber?: string, orderStatus?: string, orderedAt?: string, organizationId?: string, origin?: string, protocol?: string, psid?: string, purchaseMode?: string, returnMethod?: string, returnUrl?: string, secureSessionId?: string, secureSessionUsedAt?: string, secureTransmissionId?: string, status?: string, transferredAt?: string, idempotencyKey?: string }): Promise<Models.PunchoutSession> {
        Client.onlyParams(arguments, ['id', 'accountId', 'cartId', 'channelCode', 'claimedAt', 'closedReason', 'contactId', 'correlationKey', 'entryAction', 'entryIntent', 'entryPayload', 'expiresAt', 'externalUserId', 'orderId', 'orderNumber', 'orderStatus', 'orderedAt', 'organizationId', 'origin', 'protocol', 'psid', 'purchaseMode', 'returnMethod', 'returnUrl', 'secureSessionId', 'secureSessionUsedAt', 'secureTransmissionId', 'status', 'transferredAt', 'idempotencyKey']);
        const id = params?.id;
        const accountId = params?.accountId;
        const cartId = params?.cartId;
        const channelCode = params?.channelCode;
        const claimedAt = params?.claimedAt;
        const closedReason = params?.closedReason;
        const contactId = params?.contactId;
        const correlationKey = params?.correlationKey;
        const entryAction = params?.entryAction;
        const entryIntent = params?.entryIntent;
        const entryPayload = params?.entryPayload;
        const expiresAt = params?.expiresAt;
        const externalUserId = params?.externalUserId;
        const orderId = params?.orderId;
        const orderNumber = params?.orderNumber;
        const orderStatus = params?.orderStatus;
        const orderedAt = params?.orderedAt;
        const organizationId = params?.organizationId;
        const origin = params?.origin;
        const protocol = params?.protocol;
        const psid = params?.psid;
        const purchaseMode = params?.purchaseMode;
        const returnMethod = params?.returnMethod;
        const returnUrl = params?.returnUrl;
        const secureSessionId = params?.secureSessionId;
        const secureSessionUsedAt = params?.secureSessionUsedAt;
        const secureTransmissionId = params?.secureTransmissionId;
        const status = params?.status;
        const transferredAt = params?.transferredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/sessions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelCode !== 'undefined') {
            apiPayload['channel_code'] = channelCode;
        }
        if (typeof claimedAt !== 'undefined') {
            apiPayload['claimed_at'] = claimedAt;
        }
        if (typeof closedReason !== 'undefined') {
            apiPayload['closed_reason'] = closedReason;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof correlationKey !== 'undefined') {
            apiPayload['correlation_key'] = correlationKey;
        }
        if (typeof entryAction !== 'undefined') {
            apiPayload['entry_action'] = entryAction;
        }
        if (typeof entryIntent !== 'undefined') {
            apiPayload['entry_intent'] = entryIntent;
        }
        if (typeof entryPayload !== 'undefined') {
            apiPayload['entry_payload'] = entryPayload;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof externalUserId !== 'undefined') {
            apiPayload['external_user_id'] = externalUserId;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof orderNumber !== 'undefined') {
            apiPayload['order_number'] = orderNumber;
        }
        if (typeof orderStatus !== 'undefined') {
            apiPayload['order_status'] = orderStatus;
        }
        if (typeof orderedAt !== 'undefined') {
            apiPayload['ordered_at'] = orderedAt;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof origin !== 'undefined') {
            apiPayload['origin'] = origin;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof psid !== 'undefined') {
            apiPayload['psid'] = psid;
        }
        if (typeof purchaseMode !== 'undefined') {
            apiPayload['purchase_mode'] = purchaseMode;
        }
        if (typeof returnMethod !== 'undefined') {
            apiPayload['return_method'] = returnMethod;
        }
        if (typeof returnUrl !== 'undefined') {
            apiPayload['return_url'] = returnUrl;
        }
        if (typeof secureSessionId !== 'undefined') {
            apiPayload['secure_session_id'] = secureSessionId;
        }
        if (typeof secureSessionUsedAt !== 'undefined') {
            apiPayload['secure_session_used_at'] = secureSessionUsedAt;
        }
        if (typeof secureTransmissionId !== 'undefined') {
            apiPayload['secure_transmission_id'] = secureTransmissionId;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof transferredAt !== 'undefined') {
            apiPayload['transferred_at'] = transferredAt;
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
     * The start of a punchout visit in the shop. Resolves the buyer the external system named to an ordinary contact — the named one, else the account's fallback contact, else whatever the account's policy for an unknown name says — gives the visit a cart of its own if it brought none (a new, empty one, owned by the visit's handle rather than by the contact, because one contact may carry several ERP users' visits at once), asks the app that owns buyer authentication to sign that contact in, and answers the secret together with the channel, the action and that cart. The secret is single-use and short-lived: redeem it server-side, and keep it out of a redirect URL, a browser history and a Referer. Answered exactly ONCE — the handle travelled through the external system in the clear. A second claim, an expired or revoked visit, one already handed back and a handle nobody minted all get the same answer, deliberately.
     *
     * @param {string} params.psid - Session handle of the visit, as the entry redirect carried it.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutClaim>}
     */
    punchoutSessionsClaim(params: { psid: string, data: object, idempotencyKey?: string }): Promise<Models.PunchoutClaim> {
        Client.onlyParams(arguments, ['psid', 'data', 'idempotencyKey']);
        const psid = params?.psid;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof psid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "psid"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/punchout/sessions/{psid}/claim'.replace('{psid}', encodeURIComponent(Client.simpleValue(psid)));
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
     * The other way an IDS visit ends, for an account whose purchase mode is order: the buyer checked out in the shop, and the order is an ORDINARY order placed through the ordinary checkout. Call it after the checkout. This app believes the orders app, not the caller: it reads the order the visit's cart became, records its id, number and status on the visit and closes it as ordered. An order awaiting the buyer organisation's approval counts — the cart is converted either way — and a later decline changes nothing here. A visit that ran out while the buyer checked out is still closed as ordered when the order was created before it ran out. A retried call answers the visit as it was closed.
     *
     * @param {string} params.psid - Session handle of the visit, as the entry redirect carried it.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutOrdered>}
     */
    punchoutSessionsOrdered(params: { psid: string, data: object, idempotencyKey?: string }): Promise<Models.PunchoutOrdered> {
        Client.onlyParams(arguments, ['psid', 'data', 'idempotencyKey']);
        const psid = params?.psid;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof psid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "psid"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/punchout/sessions/{psid}/ordered'.replace('{psid}', encodeURIComponent(Client.simpleValue(psid)));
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
     * The end of a punchout visit. Answers where the cart goes, by which method and encoding, and the mapped fields to submit — one shape for all three protocols, whether that means dozens of named fields (OCI) or one field holding a whole document (cXML, IDS). The payload is ANSWERED, never posted from here: a request from this app carries none of the buyer's ERP session, and the protocols that expect a browser form post would reject it even if it did. Records a transfer with its normalised lines and the exact payload, mints a correlation key into that payload so an order arriving weeks later can be matched to it, and closes the visit as transferred. Creates NO order and reserves NO stock — the procurement system has decided nothing. On an IDS account whose purchase mode is order_and_transfer the cart was already ordered through the ordinary checkout: the hand-back requires that order, reads it from the orders app, names it in the document (RueckgabeKZ, OrderConfNo) and on the transfer, and closes the visit as transferred. A retried call answers the same payload and records no second transfer; a visit that expired or was revoked is refused, with the same answer a handle that never existed gets.
     *
     * @param {string} params.psid - Session handle of the visit, as the entry redirect carried it.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutReturnPayload>}
     */
    punchoutSessionsReturn(params: { psid: string, data: object, idempotencyKey?: string }): Promise<Models.PunchoutReturnPayload> {
        Client.onlyParams(arguments, ['psid', 'data', 'idempotencyKey']);
        const psid = params?.psid;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof psid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "psid"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/punchout/sessions/{psid}/return'.replace('{psid}', encodeURIComponent(Client.simpleValue(psid)));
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
     * The steps are the ones cockpit.json declares under setup.steps: the shipped field mappings and the first punchout account. Each is done when its table holds a row, so none is marked by hand.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutSetupState>}
     */
    punchoutSetupGet(): Promise<Models.PunchoutSetupState> {

        const apiPath = '/v1/punchout/setup';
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
     * Returns lines of transfers, one page at a time. Filter by `transfer_id` for the lines of one transfer. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutTransferItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutTransferItemsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PunchoutTransferItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/punchout/transfer-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Records one line on a transfer. The transfer must exist and `quantity` must be greater than 0 (400). The transfer's totals are not calculated again, and a line cannot be changed or removed afterwards.
     *
     * @param {string} params.name - 
     * @param {number} params.quantity - 
     * @param {string} params.transferId - 
     * @param {string} params.currency - 
     * @param {string} params.externalRef - 
     * @param {number} params.lineGross - 
     * @param {number} params.lineNet - 
     * @param {object} params.metadata - 
     * @param {number} params.position - 
     * @param {string} params.productId - 
     * @param {string} params.sku - 
     * @param {number} params.taxRate - 
     * @param {string} params.unit - 
     * @param {number} params.unitPrice - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutTransferItem>}
     */
    punchoutTransferItemsCreate(params: { name: string, quantity: number, transferId: string, currency?: string, externalRef?: string, lineGross?: number, lineNet?: number, metadata?: object, position?: number, productId?: string, sku?: string, taxRate?: number, unit?: string, unitPrice?: number, idempotencyKey?: string }): Promise<Models.PunchoutTransferItem> {
        Client.onlyParams(arguments, ['name', 'quantity', 'transferId', 'currency', 'externalRef', 'lineGross', 'lineNet', 'metadata', 'position', 'productId', 'sku', 'taxRate', 'unit', 'unitPrice', 'idempotencyKey']);
        const name = params?.name;
        const quantity = params?.quantity;
        const transferId = params?.transferId;
        const currency = params?.currency;
        const externalRef = params?.externalRef;
        const lineGross = params?.lineGross;
        const lineNet = params?.lineNet;
        const metadata = params?.metadata;
        const position = params?.position;
        const productId = params?.productId;
        const sku = params?.sku;
        const taxRate = params?.taxRate;
        const unit = params?.unit;
        const unitPrice = params?.unitPrice;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof quantity === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quantity"');
        }
        if (typeof transferId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "transferId"');
        }

        const apiPath = '/v1/punchout/transfer-items';
        const apiPayload: Payload = {};
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof lineGross !== 'undefined') {
            apiPayload['line_gross'] = lineGross;
        }
        if (typeof lineNet !== 'undefined') {
            apiPayload['line_net'] = lineNet;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof transferId !== 'undefined') {
            apiPayload['transfer_id'] = transferId;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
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
     * Returns one transfer line with its quantity, prices and tax rate. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the transfer line.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutTransferItem>}
     */
    punchoutTransferItemsGet(params: { id: string }): Promise<Models.PunchoutTransferItem> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/transfer-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns the records of carts handed back to external systems, one page at a time. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PunchoutTransfer[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    punchoutTransfersList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PunchoutTransfer[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/punchout/transfers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Records a transfer by hand; nothing is handed back and no session is closed. The hand-back call records its own. `session_id` and `account_id` must exist (400), and a `correlation_key` or `external_id` already in use is refused with 409.
     *
     * @param {string} params.accountId - 
     * @param {string} params.correlationKey - 
     * @param {string} params.protocol - 
     * @param {string} params.sessionId - 
     * @param {string} params.cartId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The id the receiving system has for this hand-back — a cXML `PayloadID`, the reference an ERP answers the posted cart with. It is the idempotency key of the protocol rather than of this app: unique per tenant where it is set, so a hand-back a buyer's browser replays cannot leave a second transfer on record. Distinct from `correlation_key`, which this app mints and stamps on the visit before the mapping runs — that one is ours and is always there, this one is theirs and is filled by whoever records the receipt.
     * @param {object} params.externalRefs - Every other system that knows this hand-back, keyed by system name — the procurement platform's own id beside the order number the ERP later gives it. `external_id` is the leading system; this is the rest. Not something to search on: this contract publishes no column filter at all, and the store compares such a field as a whole document.
     * @param {number} params.itemCount - 
     * @param {string} params.matchedAt - 
     * @param {string} params.matchedOrderId - 
     * @param {string} params.organizationId - 
     * @param {object} params.payload - 
     * @param {({ kind: 'failed' | 'dropped'; line?: number | null; reason: string; scope?: ('cart' | 'line' | 'unserved_line') | null; target: string; value?: any })[]} params.problems - Every field the payload is missing, and why: a mapping that failed, or a value the protocol's type could not take. Empty when nothing is missing. `transfer.degraded` announces the same, once.
     * @param {object} params.sourceData - What the receiving system said back, kept as it said it — the acknowledgement, its ETag, and the fields of it this app does not model. A transfer is evidence and is added to but never rewritten, so this is where a later answer about it goes rather than over `payload`, which is what was handed over and must stay as it was handed over.
     * @param {string} params.sourceSyncedAt - When this transfer was last confirmed against the system that received it — what an acknowledgement run stamps, and what tells an operator that the receipts have stopped arriving. Null while nobody has confirmed it, which is every transfer this app writes on its own: a hand-back answers a payload for a browser to submit, and whether it arrived is somebody else's answer.
     * @param {string} params.targetUrl - 
     * @param {number} params.totalGross - 
     * @param {number} params.totalNet - 
     * @param {string} params.transferredAt - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutTransfer>}
     */
    punchoutTransfersCreate(params: { accountId: string, correlationKey: string, protocol: string, sessionId: string, cartId?: string, contactId?: string, currency?: string, externalId?: string, externalRefs?: object, itemCount?: number, matchedAt?: string, matchedOrderId?: string, organizationId?: string, payload?: object, problems?: ({ kind: 'failed' | 'dropped'; line?: number | null; reason: string; scope?: ('cart' | 'line' | 'unserved_line') | null; target: string; value?: any })[], sourceData?: object, sourceSyncedAt?: string, targetUrl?: string, totalGross?: number, totalNet?: number, transferredAt?: string, idempotencyKey?: string }): Promise<Models.PunchoutTransfer> {
        Client.onlyParams(arguments, ['accountId', 'correlationKey', 'protocol', 'sessionId', 'cartId', 'contactId', 'currency', 'externalId', 'externalRefs', 'itemCount', 'matchedAt', 'matchedOrderId', 'organizationId', 'payload', 'problems', 'sourceData', 'sourceSyncedAt', 'targetUrl', 'totalGross', 'totalNet', 'transferredAt', 'idempotencyKey']);
        const accountId = params?.accountId;
        const correlationKey = params?.correlationKey;
        const protocol = params?.protocol;
        const sessionId = params?.sessionId;
        const cartId = params?.cartId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const itemCount = params?.itemCount;
        const matchedAt = params?.matchedAt;
        const matchedOrderId = params?.matchedOrderId;
        const organizationId = params?.organizationId;
        const payload = params?.payload;
        const problems = params?.problems;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const targetUrl = params?.targetUrl;
        const totalGross = params?.totalGross;
        const totalNet = params?.totalNet;
        const transferredAt = params?.transferredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof accountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "accountId"');
        }
        if (typeof correlationKey === 'undefined') {
            throw new RevenexxException('Missing required parameter: "correlationKey"');
        }
        if (typeof protocol === 'undefined') {
            throw new RevenexxException('Missing required parameter: "protocol"');
        }
        if (typeof sessionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sessionId"');
        }

        const apiPath = '/v1/punchout/transfers';
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof correlationKey !== 'undefined') {
            apiPayload['correlation_key'] = correlationKey;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof itemCount !== 'undefined') {
            apiPayload['item_count'] = itemCount;
        }
        if (typeof matchedAt !== 'undefined') {
            apiPayload['matched_at'] = matchedAt;
        }
        if (typeof matchedOrderId !== 'undefined') {
            apiPayload['matched_order_id'] = matchedOrderId;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payload !== 'undefined') {
            apiPayload['payload'] = payload;
        }
        if (typeof problems !== 'undefined') {
            apiPayload['problems'] = problems;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof sessionId !== 'undefined') {
            apiPayload['session_id'] = sessionId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof targetUrl !== 'undefined') {
            apiPayload['target_url'] = targetUrl;
        }
        if (typeof totalGross !== 'undefined') {
            apiPayload['total_gross'] = totalGross;
        }
        if (typeof totalNet !== 'undefined') {
            apiPayload['total_net'] = totalNet;
        }
        if (typeof transferredAt !== 'undefined') {
            apiPayload['transferred_at'] = transferredAt;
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
     * Returns one transfer with its correlation key, totals, payload and any missing fields. Its lines are listed separately, filtered by `transfer_id`. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the transfer.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutTransfer>}
     */
    punchoutTransfersGet(params: { id: string }): Promise<Models.PunchoutTransfer> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/transfers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names, for example the receiving system's `external_id` or a matched order. An `external_id` or `correlation_key` already in use is refused with 409. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the transfer.
     * @param {string} params.accountId - 
     * @param {string} params.cartId - 
     * @param {string} params.contactId - 
     * @param {string} params.correlationKey - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The id the receiving system has for this hand-back — a cXML `PayloadID`, the reference an ERP answers the posted cart with. It is the idempotency key of the protocol rather than of this app: unique per tenant where it is set, so a hand-back a buyer's browser replays cannot leave a second transfer on record. Distinct from `correlation_key`, which this app mints and stamps on the visit before the mapping runs — that one is ours and is always there, this one is theirs and is filled by whoever records the receipt.
     * @param {object} params.externalRefs - Every other system that knows this hand-back, keyed by system name — the procurement platform's own id beside the order number the ERP later gives it. `external_id` is the leading system; this is the rest. Not something to search on: this contract publishes no column filter at all, and the store compares such a field as a whole document.
     * @param {number} params.itemCount - 
     * @param {string} params.matchedAt - 
     * @param {string} params.matchedOrderId - 
     * @param {string} params.organizationId - 
     * @param {object} params.payload - 
     * @param {({ kind: 'failed' | 'dropped'; line?: number | null; reason: string; scope?: ('cart' | 'line' | 'unserved_line') | null; target: string; value?: any })[]} params.problems - Every field the payload is missing, and why: a mapping that failed, or a value the protocol's type could not take. Empty when nothing is missing. `transfer.degraded` announces the same, once.
     * @param {string} params.protocol - 
     * @param {string} params.sessionId - 
     * @param {object} params.sourceData - What the receiving system said back, kept as it said it — the acknowledgement, its ETag, and the fields of it this app does not model. A transfer is evidence and is added to but never rewritten, so this is where a later answer about it goes rather than over `payload`, which is what was handed over and must stay as it was handed over.
     * @param {string} params.sourceSyncedAt - When this transfer was last confirmed against the system that received it — what an acknowledgement run stamps, and what tells an operator that the receipts have stopped arriving. Null while nobody has confirmed it, which is every transfer this app writes on its own: a hand-back answers a payload for a browser to submit, and whether it arrived is somebody else's answer.
     * @param {string} params.targetUrl - 
     * @param {number} params.totalGross - 
     * @param {number} params.totalNet - 
     * @param {string} params.transferredAt - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutTransfer>}
     */
    punchoutTransfersUpdate(params: { id: string, accountId?: string, cartId?: string, contactId?: string, correlationKey?: string, currency?: string, externalId?: string, externalRefs?: object, itemCount?: number, matchedAt?: string, matchedOrderId?: string, organizationId?: string, payload?: object, problems?: ({ kind: 'failed' | 'dropped'; line?: number | null; reason: string; scope?: ('cart' | 'line' | 'unserved_line') | null; target: string; value?: any })[], protocol?: string, sessionId?: string, sourceData?: object, sourceSyncedAt?: string, targetUrl?: string, totalGross?: number, totalNet?: number, transferredAt?: string, idempotencyKey?: string }): Promise<Models.PunchoutTransfer> {
        Client.onlyParams(arguments, ['id', 'accountId', 'cartId', 'contactId', 'correlationKey', 'currency', 'externalId', 'externalRefs', 'itemCount', 'matchedAt', 'matchedOrderId', 'organizationId', 'payload', 'problems', 'protocol', 'sessionId', 'sourceData', 'sourceSyncedAt', 'targetUrl', 'totalGross', 'totalNet', 'transferredAt', 'idempotencyKey']);
        const id = params?.id;
        const accountId = params?.accountId;
        const cartId = params?.cartId;
        const contactId = params?.contactId;
        const correlationKey = params?.correlationKey;
        const currency = params?.currency;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const itemCount = params?.itemCount;
        const matchedAt = params?.matchedAt;
        const matchedOrderId = params?.matchedOrderId;
        const organizationId = params?.organizationId;
        const payload = params?.payload;
        const problems = params?.problems;
        const protocol = params?.protocol;
        const sessionId = params?.sessionId;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const targetUrl = params?.targetUrl;
        const totalGross = params?.totalGross;
        const totalNet = params?.totalNet;
        const transferredAt = params?.transferredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/punchout/transfers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accountId !== 'undefined') {
            apiPayload['account_id'] = accountId;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof correlationKey !== 'undefined') {
            apiPayload['correlation_key'] = correlationKey;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof itemCount !== 'undefined') {
            apiPayload['item_count'] = itemCount;
        }
        if (typeof matchedAt !== 'undefined') {
            apiPayload['matched_at'] = matchedAt;
        }
        if (typeof matchedOrderId !== 'undefined') {
            apiPayload['matched_order_id'] = matchedOrderId;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payload !== 'undefined') {
            apiPayload['payload'] = payload;
        }
        if (typeof problems !== 'undefined') {
            apiPayload['problems'] = problems;
        }
        if (typeof protocol !== 'undefined') {
            apiPayload['protocol'] = protocol;
        }
        if (typeof sessionId !== 'undefined') {
            apiPayload['session_id'] = sessionId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof targetUrl !== 'undefined') {
            apiPayload['target_url'] = targetUrl;
        }
        if (typeof totalGross !== 'undefined') {
            apiPayload['total_gross'] = totalGross;
        }
        if (typeof totalNet !== 'undefined') {
            apiPayload['total_net'] = totalNet;
        }
        if (typeof transferredAt !== 'undefined') {
            apiPayload['transferred_at'] = transferredAt;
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
     * Discovery for the vocabulary routes: the enums this app enforces, each with its name, its title and its description — and deliberately WITHOUT its values, so a UI can cache this one small answer and fetch only the value sets it renders. Names: auth-strategies, entry-actions, entry-probe-outcome, mapping-documents, mapping-emit, mapping-mutators, mapping-scopes, mapping-sources, mapping-target-kinds, origins, protocol-versions, protocols, purchase-modes, refusal-details, refusal-reasons, return-methods, session-statuses, unknown-user-policies. Fetch one with GET /punchout/vocabularies/{name}.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutVocabularyIndex>}
     */
    punchoutVocabulariesList(): Promise<Models.PunchoutVocabularyIndex> {

        const apiPath = '/v1/punchout/vocabularies';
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
     * One vocabulary in full: every permitted value with its title, its description and the badge tone a UI colours it with. The values are read out of the column's CHECK constraint, so the served set IS the set the database accepts and the set the mapping engine understands — a mapping editor offering anything else would produce silently empty fields. `mapping-sources` carries the 26 sources of ADR-0003 (three of them namespaced `cxml.*`, offered only for a cXML account) and `mapping-mutators` the 20 chainable mutators; each value's description names the config keys it reads and which of them are required. Answers 404 for an unknown name.
     *
     * @param {PunchoutVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PunchoutVocabulary>}
     */
    punchoutVocabulariesGet(params: { name: PunchoutVocabulariesGetName }): Promise<Models.PunchoutVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/punchout/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
