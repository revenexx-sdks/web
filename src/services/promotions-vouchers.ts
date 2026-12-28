import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VoucherBatchWriteStatus } from '../enums/voucher-batch-write-status';
import { VoucherBatchPatchStatus } from '../enums/voucher-batch-patch-status';
import { VoucherWriteStatus } from '../enums/voucher-write-status';
import { VoucherPatchStatus } from '../enums/voucher-patch-status';

export class PromotionsVouchers {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The unit a mailing is accounted for by. "How many of the spring codes have been used" is a question about a batch, not about fifty thousand rows.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.pattern - Keep only rows whose `pattern` equals this.
     * @param {string} params.alphabet - Keep only rows whose `alphabet` equals this.
     * @param {string} params.requested - Keep only rows whose `requested` equals this.
     * @param {string} params.createdCount - Keep only rows whose `created_count` equals this.
     * @param {string} params.redeemedCount - Keep only rows whose `redeemed_count` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.requestRef - Keep only rows whose `request_ref` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.VoucherBatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsBatchesList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, name?: string, pattern?: string, alphabet?: string, requested?: string, createdCount?: string, redeemedCount?: string, status?: string, requestRef?: string }): Promise<{ items?: Models.VoucherBatch[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'promotionId', 'name', 'pattern', 'alphabet', 'requested', 'createdCount', 'redeemedCount', 'status', 'requestRef']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const promotionId = params?.promotionId;
        const name = params?.name;
        const pattern = params?.pattern;
        const alphabet = params?.alphabet;
        const requested = params?.requested;
        const createdCount = params?.createdCount;
        const redeemedCount = params?.redeemedCount;
        const status = params?.status;
        const requestRef = params?.requestRef;


        const apiPath = '/v1/promotions/batches';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "pattern", pattern);
        Client.appendQuery(uri, "alphabet", alphabet);
        Client.appendQuery(uri, "requested", requested);
        Client.appendQuery(uri, "created_count", createdCount);
        Client.appendQuery(uri, "redeemed_count", redeemedCount);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "request_ref", requestRef);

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
     * Creates an empty batch for a promotion; it makes no codes. Fill it with the generate or import operations. A `request_ref` already used by another batch is refused with 409 `unique_violation`.
     *
     * @param {string} params.name - What the batch is called — the unit a mailing is accounted for by afterwards.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {string} params.alphabet - The characters generated codes may use. The default omits the ones people confuse reading a code off paper.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.pattern - The shape generated codes take. `#` draws a character from the alphabet; every other character is kept.
     * @param {string} params.requestRef - A reference the caller chose, so a retried generation makes no second batch. A timed-out call is retried by whoever sent it, and a retry that doubled a mailing is discovered when the codes are in the post.
     * @param {number} params.requested - How many codes have been asked for.
     * @param {VoucherBatchWriteStatus} params.status - A leaked batch is `disabled`, which refuses every code in it at once — a leak is discovered as a batch and has to be stopped as one.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherBatch>}
     */
    promotionsBatchesCreate(params: { name: string, promotionId: string, alphabet?: string, metadata?: any, pattern?: string, requestRef?: string, requested?: number, status?: VoucherBatchWriteStatus, idempotencyKey?: string }): Promise<Models.VoucherBatch> {
        Client.onlyParams(arguments, ['name', 'promotionId', 'alphabet', 'metadata', 'pattern', 'requestRef', 'requested', 'status', 'idempotencyKey']);
        const name = params?.name;
        const promotionId = params?.promotionId;
        const alphabet = params?.alphabet;
        const metadata = params?.metadata;
        const pattern = params?.pattern;
        const requestRef = params?.requestRef;
        const requested = params?.requested;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof promotionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "promotionId"');
        }

        const apiPath = '/v1/promotions/batches';
        const apiPayload: Payload = {};
        if (typeof alphabet !== 'undefined') {
            apiPayload['alphabet'] = alphabet;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof pattern !== 'undefined') {
            apiPayload['pattern'] = pattern;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof requestRef !== 'undefined') {
            apiPayload['request_ref'] = requestRef;
        }
        if (typeof requested !== 'undefined') {
            apiPayload['requested'] = requested;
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

    /**
     * Removes the batch for good. Its codes are kept and no longer belong to a batch, so a block set only on the batch no longer applies to them. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    promotionsBatchesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one batch with `created_count`, the codes it holds, and `redeemed_count`, those used at least once. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherBatch>}
     */
    promotionsBatchesGet(params: { id: string }): Promise<Models.VoucherBatch> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. While `status` is `disabled`, every code in the batch is refused at checkout. The disable operation also marks each code disabled. An empty body is refused with 400 `empty_update`, and an unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.alphabet - The characters generated codes may use. The default omits the ones people confuse reading a code off paper.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - What the batch is called — the unit a mailing is accounted for by afterwards.
     * @param {string} params.pattern - The shape generated codes take. `#` draws a character from the alphabet; every other character is kept.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {string} params.requestRef - A reference the caller chose, so a retried generation makes no second batch. A timed-out call is retried by whoever sent it, and a retry that doubled a mailing is discovered when the codes are in the post.
     * @param {number} params.requested - How many codes have been asked for.
     * @param {VoucherBatchPatchStatus} params.status - A leaked batch is `disabled`, which refuses every code in it at once — a leak is discovered as a batch and has to be stopped as one.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherBatch>}
     */
    promotionsBatchesUpdate(params: { id: string, alphabet?: string, metadata?: any, name?: string, pattern?: string, promotionId?: string, requestRef?: string, requested?: number, status?: VoucherBatchPatchStatus, idempotencyKey?: string }): Promise<Models.VoucherBatch> {
        Client.onlyParams(arguments, ['id', 'alphabet', 'metadata', 'name', 'pattern', 'promotionId', 'requestRef', 'requested', 'status', 'idempotencyKey']);
        const id = params?.id;
        const alphabet = params?.alphabet;
        const metadata = params?.metadata;
        const name = params?.name;
        const pattern = params?.pattern;
        const promotionId = params?.promotionId;
        const requestRef = params?.requestRef;
        const requested = params?.requested;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof alphabet !== 'undefined') {
            apiPayload['alphabet'] = alphabet;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof pattern !== 'undefined') {
            apiPayload['pattern'] = pattern;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof requestRef !== 'undefined') {
            apiPayload['request_ref'] = requestRef;
        }
        if (typeof requested !== 'undefined') {
            apiPayload['requested'] = requested;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Switching a batch off reaches every code it generated, which is the point of generating them as a batch: the batch and each of its active codes become `disabled`. Redemptions already committed stay; new ones are refused. Answers the batch with `disabled_codes`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherBatchDisabled>}
     */
    promotionsBatchesDisable(params: { id: string, idempotencyKey?: string }): Promise<Models.VoucherBatchDisabled> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}/disable'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The codes are only useful once they are out of this system and in a mailing tool, so a batch that cannot leave was made for nobody.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherExport>}
     */
    promotionsBatchesExport(params: { id: string }): Promise<Models.VoucherExport> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}/export'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same codes as the GET, as a file the Cockpit downloads as it is: `filename`, `content_type` (`text/csv`) and `content`, one code per line with its status, its limit, its uses and its end date.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherExportFile>}
     */
    promotionsBatchesExportFile(params: { id: string, idempotencyKey?: string }): Promise<Models.VoucherExportFile> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/batches/{id}/export'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Fifty thousand codes from one pattern, in one call, accounted for as one batch. The alphabet omits the characters people confuse reading a code off paper. A request carrying a reference makes no second batch when it is retried — a retry that doubled a mailing is discovered when the codes are in the post.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.count - How many codes to make. Bounded by the tenant setting.
     * @param {string} params.alphabet - The characters they may use.
     * @param {string} params.pattern - The shape they take. Defaults to the batch pattern, then the tenant default.
     * @param {string} params.requestRef - A reference the caller chose, so a retry makes nothing further.
     * @param {number} params.usageLimit - How often each code may be redeemed. Zero is unlimited.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherGenerateResult>}
     */
    promotionsBatchesGenerate(params: { id: string, count: number, alphabet?: string, pattern?: string, requestRef?: string, usageLimit?: number, idempotencyKey?: string }): Promise<Models.VoucherGenerateResult> {
        Client.onlyParams(arguments, ['id', 'count', 'alphabet', 'pattern', 'requestRef', 'usageLimit', 'idempotencyKey']);
        const id = params?.id;
        const count = params?.count;
        const alphabet = params?.alphabet;
        const pattern = params?.pattern;
        const requestRef = params?.requestRef;
        const usageLimit = params?.usageLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof count === 'undefined') {
            throw new RevenexxException('Missing required parameter: "count"');
        }

        const apiPath = '/v1/promotions/batches/{id}/generate'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof alphabet !== 'undefined') {
            apiPayload['alphabet'] = alphabet;
        }
        if (typeof count !== 'undefined') {
            apiPayload['count'] = count;
        }
        if (typeof pattern !== 'undefined') {
            apiPayload['pattern'] = pattern;
        }
        if (typeof requestRef !== 'undefined') {
            apiPayload['request_ref'] = requestRef;
        }
        if (typeof usageLimit !== 'undefined') {
            apiPayload['usage_limit'] = usageLimit;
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
     * A personalised mailing needs one code per recipient, issued to them alone. Generating them separately would turn one campaign into ten thousand calls.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string[]} params.recipients - The contacts to issue a code to, one each.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherGenerateForResult>}
     */
    promotionsBatchesGenerateFor(params: { id: string, recipients: string[], idempotencyKey?: string }): Promise<Models.VoucherGenerateForResult> {
        Client.onlyParams(arguments, ['id', 'recipients', 'idempotencyKey']);
        const id = params?.id;
        const recipients = params?.recipients;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof recipients === 'undefined') {
            throw new RevenexxException('Missing required parameter: "recipients"');
        }

        const apiPath = '/v1/promotions/batches/{id}/generate-for'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof recipients !== 'undefined') {
            apiPayload['recipients'] = recipients;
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
     * A migrated shop has codes already printed on cards, and a code the new system rewrote is a card in somebody wallet that no longer works. Every collision is named rather than silently skipped — an import that quietly dropped duplicates leaves a merchant believing they issued codes they did not.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string[]} params.codes - The codes to take, exactly as they are.
     * @param {number} params.usageLimit - How often each may be redeemed.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherImportResult>}
     */
    promotionsBatchesImport(params: { id: string, codes: string[], usageLimit?: number, idempotencyKey?: string }): Promise<Models.VoucherImportResult> {
        Client.onlyParams(arguments, ['id', 'codes', 'usageLimit', 'idempotencyKey']);
        const id = params?.id;
        const codes = params?.codes;
        const usageLimit = params?.usageLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof codes === 'undefined') {
            throw new RevenexxException('Missing required parameter: "codes"');
        }

        const apiPath = '/v1/promotions/batches/{id}/import'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof codes !== 'undefined') {
            apiPayload['codes'] = codes;
        }
        if (typeof usageLimit !== 'undefined') {
            apiPayload['usage_limit'] = usageLimit;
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
     * A code held FOR a buyer without being given to them — which is what a shop handing a limited code to the first hundred who ask actually needs. An expired reservation stops counting when the code is next looked at.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.voucherId - Keep only rows whose `voucher_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.VoucherReservation[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsVoucherReservationsList(params?: { limit?: number, offset?: number, order?: string, id?: string, voucherId?: string, contactId?: string, organizationId?: string }): Promise<{ items?: Models.VoucherReservation[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'voucherId', 'contactId', 'organizationId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const voucherId = params?.voucherId;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;


        const apiPath = '/v1/promotions/voucher-reservations';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "voucher_id", voucherId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);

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
     * Reserves a code, named by `voucher_id`, for a buyer. A code whose `reservation_limit` is already taken by unexpired reservations is refused with 409 `conflict`. Without `expires_at` the tenant setting `reservation_lifetime_days` sets one; at 0, the default, the reservation does not expire. An evaluation matches a reservation by its `contact_id`.
     *
     * @param {string} params.voucherId - The code being held.
     * @param {string} params.contactId - Who it is held for.
     * @param {string} params.expiresAt - When the hold stops counting. Empty is held until it is used or deleted.
     * @param {string} params.organizationId - Which company it is held for.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherReservation>}
     */
    promotionsVoucherReservationsCreate(params: { voucherId: string, contactId?: string, expiresAt?: string, organizationId?: string, idempotencyKey?: string }): Promise<Models.VoucherReservation> {
        Client.onlyParams(arguments, ['voucherId', 'contactId', 'expiresAt', 'organizationId', 'idempotencyKey']);
        const voucherId = params?.voucherId;
        const contactId = params?.contactId;
        const expiresAt = params?.expiresAt;
        const organizationId = params?.organizationId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof voucherId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "voucherId"');
        }

        const apiPath = '/v1/promotions/voucher-reservations';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof voucherId !== 'undefined') {
            apiPayload['voucher_id'] = voucherId;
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
     * Removes the reservation for good, so it no longer counts against the limit of the code. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    promotionsVoucherReservationsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/voucher-reservations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one reservation of a code, an expired one included. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherReservation>}
     */
    promotionsVoucherReservationsGet(params: { id: string }): Promise<Models.VoucherReservation> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/voucher-reservations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names, such as `expires_at`. The `reservation_limit` of the code is not checked again. An empty body is refused with 400 `empty_update`, and an unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - Who it is held for.
     * @param {string} params.expiresAt - When the hold stops counting. Empty is held until it is used or deleted.
     * @param {string} params.organizationId - Which company it is held for.
     * @param {string} params.voucherId - The code being held.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VoucherReservation>}
     */
    promotionsVoucherReservationsUpdate(params: { id: string, contactId?: string, expiresAt?: string, organizationId?: string, voucherId?: string, idempotencyKey?: string }): Promise<Models.VoucherReservation> {
        Client.onlyParams(arguments, ['id', 'contactId', 'expiresAt', 'organizationId', 'voucherId', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const expiresAt = params?.expiresAt;
        const organizationId = params?.organizationId;
        const voucherId = params?.voucherId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/voucher-reservations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof voucherId !== 'undefined') {
            apiPayload['voucher_id'] = voucherId;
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
     * The codes buyers type. A voucher belongs to exactly one promotion and carries four independent limits — how often it may be redeemed, an amount spent down rather than used up, the buyer it was issued to, and its own validity window.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.batchId - Keep only rows whose `batch_id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.codeKey - Keep only rows whose `code_key` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.usageLimit - Keep only rows whose `usage_limit` equals this.
     * @param {string} params.usageCount - Keep only rows whose `usage_count` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.reservationRequired - Keep only rows whose `reservation_required` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Voucher[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsVouchersList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, batchId?: string, code?: string, codeKey?: string, status?: string, usageLimit?: string, usageCount?: string, currency?: string, contactId?: string, organizationId?: string, reservationRequired?: string }): Promise<{ items?: Models.Voucher[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'promotionId', 'batchId', 'code', 'codeKey', 'status', 'usageLimit', 'usageCount', 'currency', 'contactId', 'organizationId', 'reservationRequired']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const promotionId = params?.promotionId;
        const batchId = params?.batchId;
        const code = params?.code;
        const codeKey = params?.codeKey;
        const status = params?.status;
        const usageLimit = params?.usageLimit;
        const usageCount = params?.usageCount;
        const currency = params?.currency;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const reservationRequired = params?.reservationRequired;


        const apiPath = '/v1/promotions/vouchers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "batch_id", batchId);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "code_key", codeKey);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "usage_limit", usageLimit);
        Client.appendQuery(uri, "usage_count", usageCount);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "reservation_required", reservationRequired);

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
     * Issues a code for a promotion whose `reach` is `code`; any other promotion is refused with 409 `conflict`. `promotion_id` and `code` are required (400). A code that already exists is refused with 409 `conflict`, and a promotion or code held in the trash with 409 `in_trash`. `usage_count` and `residual_used` in the body are ignored.
     *
     * @param {string} params.code - The code as it is printed and as a buyer types it.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {string} params.batchId - The batch this code was made in, when it was made in one.
     * @param {string} params.contactId - The person the code was issued to. Anybody else is refused — a personal apology code is worthless if it can be forwarded.
     * @param {string} params.currency - The currency a residual value is stated in.
     * @param {string} params.endsAt - When it expires. A merchant runs one promotion for a quarter and hands out codes that expire in a fortnight.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.organizationId - The company it was issued to. Any of its contacts may redeem it.
     * @param {number} params.reservationLimit - How many reservations may be held at once. A reservation that never ran out would promise a limited code to everybody who asked.
     * @param {boolean} params.reservationRequired - When true the code works only for a buyer who has reserved it — which is what makes a code printed in a public place usable at all.
     * @param {number} params.residualValue - An amount the code is worth, spent down rather than used up — how a goodwill amount survives a smaller first purchase.
     * @param {string} params.startsAt - When the code becomes valid. Empty is bounded only by the promotion.
     * @param {VoucherWriteStatus} params.status - A leaked code is `disabled`, not deleted: it has to stop working within the minute, and deleting it would take the evidence with it.
     * @param {number} params.usageLimit - How often the code may be redeemed. Zero is unlimited, though the promotion own limits still apply.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Voucher>}
     */
    promotionsVouchersCreate(params: { code: string, promotionId: string, batchId?: string, contactId?: string, currency?: string, endsAt?: string, metadata?: any, organizationId?: string, reservationLimit?: number, reservationRequired?: boolean, residualValue?: number, startsAt?: string, status?: VoucherWriteStatus, usageLimit?: number, idempotencyKey?: string }): Promise<Models.Voucher> {
        Client.onlyParams(arguments, ['code', 'promotionId', 'batchId', 'contactId', 'currency', 'endsAt', 'metadata', 'organizationId', 'reservationLimit', 'reservationRequired', 'residualValue', 'startsAt', 'status', 'usageLimit', 'idempotencyKey']);
        const code = params?.code;
        const promotionId = params?.promotionId;
        const batchId = params?.batchId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const endsAt = params?.endsAt;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const reservationLimit = params?.reservationLimit;
        const reservationRequired = params?.reservationRequired;
        const residualValue = params?.residualValue;
        const startsAt = params?.startsAt;
        const status = params?.status;
        const usageLimit = params?.usageLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof promotionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "promotionId"');
        }

        const apiPath = '/v1/promotions/vouchers';
        const apiPayload: Payload = {};
        if (typeof batchId !== 'undefined') {
            apiPayload['batch_id'] = batchId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof reservationLimit !== 'undefined') {
            apiPayload['reservation_limit'] = reservationLimit;
        }
        if (typeof reservationRequired !== 'undefined') {
            apiPayload['reservation_required'] = reservationRequired;
        }
        if (typeof residualValue !== 'undefined') {
            apiPayload['residual_value'] = residualValue;
        }
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof usageLimit !== 'undefined') {
            apiPayload['usage_limit'] = usageLimit;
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
     * Removes the code for good, together with its reservations. A code with a redemption on record, or a `usage_count` above 0, is refused with 409 `conflict`; set its `status` to `disabled` instead. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedId>}
     */
    promotionsVouchersDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedId> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/vouchers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one voucher code with its limits, how often it has been used and its validity window. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Voucher>}
     */
    promotionsVouchersGet(params: { id: string }): Promise<Models.Voucher> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/vouchers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. A new `code` is matched from then on, and one already taken is refused with 409 `unique_violation`. `usage_count` and `residual_used` are ignored. Moving the code to another batch recounts both batches. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.batchId - The batch this code was made in, when it was made in one.
     * @param {string} params.code - The code as it is printed and as a buyer types it.
     * @param {string} params.contactId - The person the code was issued to. Anybody else is refused — a personal apology code is worthless if it can be forwarded.
     * @param {string} params.currency - The currency a residual value is stated in.
     * @param {string} params.endsAt - When it expires. A merchant runs one promotion for a quarter and hands out codes that expire in a fortnight.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.organizationId - The company it was issued to. Any of its contacts may redeem it.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {number} params.reservationLimit - How many reservations may be held at once. A reservation that never ran out would promise a limited code to everybody who asked.
     * @param {boolean} params.reservationRequired - When true the code works only for a buyer who has reserved it — which is what makes a code printed in a public place usable at all.
     * @param {number} params.residualValue - An amount the code is worth, spent down rather than used up — how a goodwill amount survives a smaller first purchase.
     * @param {string} params.startsAt - When the code becomes valid. Empty is bounded only by the promotion.
     * @param {VoucherPatchStatus} params.status - A leaked code is `disabled`, not deleted: it has to stop working within the minute, and deleting it would take the evidence with it.
     * @param {number} params.usageLimit - How often the code may be redeemed. Zero is unlimited, though the promotion own limits still apply.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Voucher>}
     */
    promotionsVouchersUpdate(params: { id: string, batchId?: string, code?: string, contactId?: string, currency?: string, endsAt?: string, metadata?: any, organizationId?: string, promotionId?: string, reservationLimit?: number, reservationRequired?: boolean, residualValue?: number, startsAt?: string, status?: VoucherPatchStatus, usageLimit?: number, idempotencyKey?: string }): Promise<Models.Voucher> {
        Client.onlyParams(arguments, ['id', 'batchId', 'code', 'contactId', 'currency', 'endsAt', 'metadata', 'organizationId', 'promotionId', 'reservationLimit', 'reservationRequired', 'residualValue', 'startsAt', 'status', 'usageLimit', 'idempotencyKey']);
        const id = params?.id;
        const batchId = params?.batchId;
        const code = params?.code;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const endsAt = params?.endsAt;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const promotionId = params?.promotionId;
        const reservationLimit = params?.reservationLimit;
        const reservationRequired = params?.reservationRequired;
        const residualValue = params?.residualValue;
        const startsAt = params?.startsAt;
        const status = params?.status;
        const usageLimit = params?.usageLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/vouchers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof batchId !== 'undefined') {
            apiPayload['batch_id'] = batchId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof reservationLimit !== 'undefined') {
            apiPayload['reservation_limit'] = reservationLimit;
        }
        if (typeof reservationRequired !== 'undefined') {
            apiPayload['reservation_required'] = reservationRequired;
        }
        if (typeof residualValue !== 'undefined') {
            apiPayload['residual_value'] = residualValue;
        }
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof usageLimit !== 'undefined') {
            apiPayload['usage_limit'] = usageLimit;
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
