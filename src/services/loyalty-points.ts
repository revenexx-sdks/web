import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class LoyaltyPoints {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The ledger. Filter `?membership_id=`, `?kind=`, `?order_id=`. Read-only.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.membershipId - Keep only rows whose `membership_id` equals this.
     * @param {string} params.entryKey - Keep only rows whose `entry_key` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.points - Keep only rows whose `points` equals this.
     * @param {string} params.remaining - Keep only rows whose `remaining` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @param {string} params.rewardId - Keep only rows whose `reward_id` equals this.
     * @param {string} params.redemptionId - Keep only rows whose `redemption_id` equals this.
     * @param {string} params.reason - Keep only rows whose `reason` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PointLedgerEntry[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyPointsList(params?: { limit?: number, offset?: number, order?: string, id?: string, membershipId?: string, entryKey?: string, kind?: string, points?: string, remaining?: string, orderId?: string, rewardId?: string, redemptionId?: string, reason?: string }): Promise<{ items?: Models.PointLedgerEntry[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'membershipId', 'entryKey', 'kind', 'points', 'remaining', 'orderId', 'rewardId', 'redemptionId', 'reason']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const membershipId = params?.membershipId;
        const entryKey = params?.entryKey;
        const kind = params?.kind;
        const points = params?.points;
        const remaining = params?.remaining;
        const orderId = params?.orderId;
        const rewardId = params?.rewardId;
        const redemptionId = params?.redemptionId;
        const reason = params?.reason;


        const apiPath = '/v1/loyalty/point-ledger';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "membership_id", membershipId);
        Client.appendQuery(uri, "entry_key", entryKey);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "points", points);
        Client.appendQuery(uri, "remaining", remaining);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "reward_id", rewardId);
        Client.appendQuery(uri, "redemption_id", redemptionId);
        Client.appendQuery(uri, "reason", reason);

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
     * Returns one entry of the point ledger: the signed points, why and when they moved, and for a credit what is left of it and when that expires. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PointLedgerEntry>}
     */
    loyaltyPointsGet(params: { id: string }): Promise<Models.PointLedgerEntry> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/point-ledger/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * What the journeys award_points step calls. Names the member by membership, contact or company (`program_code` when the holder collects in several programmes). A `key` makes a retry book once.
     *
     * @param {number} params.points - 
     * @param {string} params.contactId - 
     * @param {string} params.key - 
     * @param {string} params.membershipId - 
     * @param {string} params.organizationId - 
     * @param {string} params.programCode - 
     * @param {string} params.reason - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PointsAwardResult>}
     */
    loyaltyPointsAward(params: { points: number, contactId?: string, key?: string, membershipId?: string, organizationId?: string, programCode?: string, reason?: string, idempotencyKey?: string }): Promise<Models.PointsAwardResult> {
        Client.onlyParams(arguments, ['points', 'contactId', 'key', 'membershipId', 'organizationId', 'programCode', 'reason', 'idempotencyKey']);
        const points = params?.points;
        const contactId = params?.contactId;
        const key = params?.key;
        const membershipId = params?.membershipId;
        const organizationId = params?.organizationId;
        const programCode = params?.programCode;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof points === 'undefined') {
            throw new RevenexxException('Missing required parameter: "points"');
        }

        const apiPath = '/v1/loyalty/points/award';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof membershipId !== 'undefined') {
            apiPayload['membership_id'] = membershipId;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof points !== 'undefined') {
            apiPayload['points'] = points;
        }
        if (typeof programCode !== 'undefined') {
            apiPayload['program_code'] = programCode;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
