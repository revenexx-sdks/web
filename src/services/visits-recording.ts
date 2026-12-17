import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CheckIn } from '../enums/check-in';
import { OnSwitchOff } from '../enums/on-switch-off';

export class VisitsRecording {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The tenant's one recording policy, created with the defaults on first read.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingPolicyList>}
     */
    visitsRecordingList(): Promise<Models.RecordingPolicyList> {

        const apiPath = '/v1/visits/recording-policies';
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
     * The one policy.
     *
     * @param {string} params.id - The policy.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingPolicy>}
     */
    visitsRecordingGet(params: { id: string }): Promise<Models.RecordingPolicy>;
    /**
     * The one policy.
     *
     * @param {string} id - The policy.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingPolicy>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsRecordingGet(id: string): Promise<Models.RecordingPolicy>;
    visitsRecordingGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.RecordingPolicy> {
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

        const apiPath = '/v1/visits/recording-policies/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Cockpit users only. Switching a recording off needs on_switch_off: keep (until the retention period ends) or delete (now); without it 422 choice_required. Recording stops at once.
     *
     * @param {string} params.id - The policy.
     * @param {string} params.changedBy - Ignored.
     * @param {CheckIn} params.checkIn - Check-in.
     * @param {OnSwitchOff} params.onSwitchOff - What happens to recorded data when a switch goes off.
     * @param {boolean} params.recordTimes - Record visit times.
     * @param {number} params.retentionDays - Days.
     * @param {boolean} params.storeCoordinates - Store coordinates.
     * @param {number} params.version - Ignored; the Cockpit form sends it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingPolicy>}
     */
    visitsRecordingUpdate(params: { id: string, changedBy?: string, checkIn?: CheckIn, onSwitchOff?: OnSwitchOff, recordTimes?: boolean, retentionDays?: number, storeCoordinates?: boolean, version?: number, idempotencyKey?: string }): Promise<Models.RecordingPolicy>;
    /**
     * Cockpit users only. Switching a recording off needs on_switch_off: keep (until the retention period ends) or delete (now); without it 422 choice_required. Recording stops at once.
     *
     * @param {string} id - The policy.
     * @param {string} changedBy - Ignored.
     * @param {CheckIn} checkIn - Check-in.
     * @param {OnSwitchOff} onSwitchOff - What happens to recorded data when a switch goes off.
     * @param {boolean} recordTimes - Record visit times.
     * @param {number} retentionDays - Days.
     * @param {boolean} storeCoordinates - Store coordinates.
     * @param {number} version - Ignored; the Cockpit form sends it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingPolicy>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsRecordingUpdate(id: string, changedBy?: string, checkIn?: CheckIn, onSwitchOff?: OnSwitchOff, recordTimes?: boolean, retentionDays?: number, storeCoordinates?: boolean, version?: number, idempotencyKey?: string): Promise<Models.RecordingPolicy>;
    visitsRecordingUpdate(
        paramsOrFirst: { id: string, changedBy?: string, checkIn?: CheckIn, onSwitchOff?: OnSwitchOff, recordTimes?: boolean, retentionDays?: number, storeCoordinates?: boolean, version?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (CheckIn)?, (OnSwitchOff)?, (boolean)?, (number)?, (boolean)?, (number)?, (string)?]    
    ): Promise<Models.RecordingPolicy> {
        let params: { id: string, changedBy?: string, checkIn?: CheckIn, onSwitchOff?: OnSwitchOff, recordTimes?: boolean, retentionDays?: number, storeCoordinates?: boolean, version?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, changedBy?: string, checkIn?: CheckIn, onSwitchOff?: OnSwitchOff, recordTimes?: boolean, retentionDays?: number, storeCoordinates?: boolean, version?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                changedBy: rest[0] as string,
                checkIn: rest[1] as CheckIn,
                onSwitchOff: rest[2] as OnSwitchOff,
                recordTimes: rest[3] as boolean,
                retentionDays: rest[4] as number,
                storeCoordinates: rest[5] as boolean,
                version: rest[6] as number,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const id = params.id;
        const changedBy = params.changedBy;
        const checkIn = params.checkIn;
        const onSwitchOff = params.onSwitchOff;
        const recordTimes = params.recordTimes;
        const retentionDays = params.retentionDays;
        const storeCoordinates = params.storeCoordinates;
        const version = params.version;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/recording-policies/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof changedBy !== 'undefined') {
            apiPayload['changed_by'] = changedBy;
        }
        if (typeof checkIn !== 'undefined') {
            apiPayload['check_in'] = checkIn;
        }
        if (typeof onSwitchOff !== 'undefined') {
            apiPayload['on_switch_off'] = onSwitchOff;
        }
        if (typeof recordTimes !== 'undefined') {
            apiPayload['record_times'] = recordTimes;
        }
        if (typeof retentionDays !== 'undefined') {
            apiPayload['retention_days'] = retentionDays;
        }
        if (typeof storeCoordinates !== 'undefined') {
            apiPayload['store_coordinates'] = storeCoordinates;
        }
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
