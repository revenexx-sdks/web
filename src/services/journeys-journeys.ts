import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { TriggerKind } from '../enums/trigger-kind';
import { Lang } from '../enums/lang';

export class JourneysJourneys {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every journey of this tenant, without the trash unless `trashed` asks for it. Filter `?status=live`, `?campaign_ref=` for the journeys a campaign claimed (the calendar reads `live_from`/`live_until`), `running_from`/`running_to` for the journeys live at some moment of a period, `created_from`/`created_to` for those created in it, `audience_id` and `audience_code` for those that name an audience. These are read from at most 1000 candidate rows, newest change first; `capped: true` in the answer says the read was cut and the oldest may be missing.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.runningFrom - Keep journeys live at some moment from this day on: not archived before it (`live_until`). A date is the whole day, UTC; a date-time is taken as it is.
     * @param {string} params.runningTo - Keep journeys live at some moment up to this day: went live (`live_from`) on or before it. A paused journey counts as live until it is archived.
     * @param {string} params.createdFrom - Keep journeys created on or after this day.
     * @param {string} params.createdTo - Keep journeys created on or before this day.
     * @param {string} params.audienceId - Keep journeys that name this audience: an audience trigger on it, or an add-to-audience step in the live or draft version — what audiences lists as where it is used. Send `audience_code` with it: an audience trigger may name its audience by code alone.
     * @param {string} params.audienceCode - Keep journeys that name the audience by this code: an audience trigger or an add-to-audience step naming it. With `audience_id` as well, a journey naming either answers.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.description - Keep only rows whose `description` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.triggerKind - Keep only rows whose `trigger_kind` equals this.
     * @param {string} params.reenrol - Keep only rows whose `reenrol` equals this.
     * @param {string} params.reenrolGapDays - Keep only rows whose `reenrol_gap_days` equals this.
     * @param {string} params.campaignRef - Keep only rows whose `campaign_ref` equals this.
     * @param {string} params.templateCode - Keep only rows whose `template_code` equals this.
     * @param {string} params.currentVersion - Keep only rows whose `current_version` equals this.
     * @param {string} params.draftVersion - Keep only rows whose `draft_version` equals this.
     * @param {string} params.triggerRanOn - Keep only rows whose `trigger_ran_on` equals this.
     * @param {string} params.enrolledCount - Keep only rows whose `enrolled_count` equals this.
     * @param {string} params.activeCount - Keep only rows whose `active_count` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysJourneysList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string }): Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every journey of this tenant, without the trash unless `trashed` asks for it. Filter `?status=live`, `?campaign_ref=` for the journeys a campaign claimed (the calendar reads `live_from`/`live_until`), `running_from`/`running_to` for the journeys live at some moment of a period, `created_from`/`created_to` for those created in it, `audience_id` and `audience_code` for those that name an audience. These are read from at most 1000 candidate rows, newest change first; `capped: true` in the answer says the read was cut and the oldest may be missing.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} runningFrom - Keep journeys live at some moment from this day on: not archived before it (`live_until`). A date is the whole day, UTC; a date-time is taken as it is.
     * @param {string} runningTo - Keep journeys live at some moment up to this day: went live (`live_from`) on or before it. A paused journey counts as live until it is archived.
     * @param {string} createdFrom - Keep journeys created on or after this day.
     * @param {string} createdTo - Keep journeys created on or before this day.
     * @param {string} audienceId - Keep journeys that name this audience: an audience trigger on it, or an add-to-audience step in the live or draft version — what audiences lists as where it is used. Send `audience_code` with it: an audience trigger may name its audience by code alone.
     * @param {string} audienceCode - Keep journeys that name the audience by this code: an audience trigger or an add-to-audience step naming it. With `audience_id` as well, a journey naming either answers.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} name - Keep only rows whose `name` equals this.
     * @param {string} description - Keep only rows whose `description` equals this.
     * @param {string} status - Keep only rows whose `status` equals this.
     * @param {string} triggerKind - Keep only rows whose `trigger_kind` equals this.
     * @param {string} reenrol - Keep only rows whose `reenrol` equals this.
     * @param {string} reenrolGapDays - Keep only rows whose `reenrol_gap_days` equals this.
     * @param {string} campaignRef - Keep only rows whose `campaign_ref` equals this.
     * @param {string} templateCode - Keep only rows whose `template_code` equals this.
     * @param {string} currentVersion - Keep only rows whose `current_version` equals this.
     * @param {string} draftVersion - Keep only rows whose `draft_version` equals this.
     * @param {string} triggerRanOn - Keep only rows whose `trigger_ran_on` equals this.
     * @param {string} enrolledCount - Keep only rows whose `enrolled_count` equals this.
     * @param {string} activeCount - Keep only rows whose `active_count` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysList(limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string): Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    journeysJourneysList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string } | number,
        ...rest: [(number)?, (string)?, (Trashed)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                trashed: rest[2] as Trashed,
                runningFrom: rest[3] as string,
                runningTo: rest[4] as string,
                createdFrom: rest[5] as string,
                createdTo: rest[6] as string,
                audienceId: rest[7] as string,
                audienceCode: rest[8] as string,
                id: rest[9] as string,
                name: rest[10] as string,
                description: rest[11] as string,
                status: rest[12] as string,
                triggerKind: rest[13] as string,
                reenrol: rest[14] as string,
                reenrolGapDays: rest[15] as string,
                campaignRef: rest[16] as string,
                templateCode: rest[17] as string,
                currentVersion: rest[18] as string,
                draftVersion: rest[19] as string,
                triggerRanOn: rest[20] as string,
                enrolledCount: rest[21] as string,
                activeCount: rest[22] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const trashed = params.trashed;
        const runningFrom = params.runningFrom;
        const runningTo = params.runningTo;
        const createdFrom = params.createdFrom;
        const createdTo = params.createdTo;
        const audienceId = params.audienceId;
        const audienceCode = params.audienceCode;
        const id = params.id;
        const name = params.name;
        const description = params.description;
        const status = params.status;
        const triggerKind = params.triggerKind;
        const reenrol = params.reenrol;
        const reenrolGapDays = params.reenrolGapDays;
        const campaignRef = params.campaignRef;
        const templateCode = params.templateCode;
        const currentVersion = params.currentVersion;
        const draftVersion = params.draftVersion;
        const triggerRanOn = params.triggerRanOn;
        const enrolledCount = params.enrolledCount;
        const activeCount = params.activeCount;


        const apiPath = '/v1/journeys/journeys';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "running_from", runningFrom);
        Client.appendQuery(uri, "running_to", runningTo);
        Client.appendQuery(uri, "created_from", createdFrom);
        Client.appendQuery(uri, "created_to", createdTo);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "audience_code", audienceCode);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "trigger_kind", triggerKind);
        Client.appendQuery(uri, "reenrol", reenrol);
        Client.appendQuery(uri, "reenrol_gap_days", reenrolGapDays);
        Client.appendQuery(uri, "campaign_ref", campaignRef);
        Client.appendQuery(uri, "template_code", templateCode);
        Client.appendQuery(uri, "current_version", currentVersion);
        Client.appendQuery(uri, "draft_version", draftVersion);
        Client.appendQuery(uri, "trigger_ran_on", triggerRanOn);
        Client.appendQuery(uri, "enrolled_count", enrolledCount);
        Client.appendQuery(uri, "active_count", activeCount);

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
     * Creates the journey as a draft with version 1. `steps` and `entry` may come along; otherwise the draft starts empty. The answer carries `problems` — what stands between the draft and going live.
     *
     * @param {string} params.name - What the journey is called, e.g. Warenkorb-Erinnerung.
     * @param {string} params.campaignRef - The campaign that claimed this journey, written by the campaigns app.
     * @param {string} params.currency - The currency revenue is stated in.
     * @param {string} params.description - What the journey is for.
     * @param {string} params.entry - The first step. Defaults to the first listed.
     * @param {any} params.goalConfig - The goal: `{ kind: event, topic, match }` or `{ kind: condition, match, rules }`; empty for none. Frozen while live.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {boolean} params.reenrol - Whether a person who finished may enter again. Off by default.
     * @param {number} params.reenrolGapDays - The least number of days between two entries. Empty means the tenant default.
     * @param {({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]} params.steps - 
     * @param {any} params.triggerConfig - The trigger: `{ topic, filter: [{ field, op, value }] }` for an event, `{ audience_id | audience_code }`, `{ stage }`, `{ field, offset_days }`. Frozen while live.
     * @param {TriggerKind} params.triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysJourneysCreate(params: { name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string }): Promise<Models.Journey>;
    /**
     * Creates the journey as a draft with version 1. `steps` and `entry` may come along; otherwise the draft starts empty. The answer carries `problems` — what stands between the draft and going live.
     *
     * @param {string} name - What the journey is called, e.g. Warenkorb-Erinnerung.
     * @param {string} campaignRef - The campaign that claimed this journey, written by the campaigns app.
     * @param {string} currency - The currency revenue is stated in.
     * @param {string} description - What the journey is for.
     * @param {string} entry - The first step. Defaults to the first listed.
     * @param {any} goalConfig - The goal: `{ kind: event, topic, match }` or `{ kind: condition, match, rules }`; empty for none. Frozen while live.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {boolean} reenrol - Whether a person who finished may enter again. Off by default.
     * @param {number} reenrolGapDays - The least number of days between two entries. Empty means the tenant default.
     * @param {({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]} steps - 
     * @param {any} triggerConfig - The trigger: `{ topic, filter: [{ field, op, value }] }` for an event, `{ audience_id | audience_code }`, `{ stage }`, `{ field, offset_days }`. Frozen while live.
     * @param {TriggerKind} triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysCreate(name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string): Promise<Models.Journey>;
    journeysJourneysCreate(
        paramsOrFirst: { name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (any)?, (any)?, (boolean)?, (number)?, (({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[])?, (any)?, (TriggerKind)?, (string)?]    
    ): Promise<Models.Journey> {
        let params: { name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                campaignRef: rest[0] as string,
                currency: rest[1] as string,
                description: rest[2] as string,
                entry: rest[3] as string,
                goalConfig: rest[4] as any,
                metadata: rest[5] as any,
                reenrol: rest[6] as boolean,
                reenrolGapDays: rest[7] as number,
                steps: rest[8] as ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[],
                triggerConfig: rest[9] as any,
                triggerKind: rest[10] as TriggerKind,
                idempotencyKey: rest[11] as string            
            };
        }
        
        const name = params.name;
        const campaignRef = params.campaignRef;
        const currency = params.currency;
        const description = params.description;
        const entry = params.entry;
        const goalConfig = params.goalConfig;
        const metadata = params.metadata;
        const reenrol = params.reenrol;
        const reenrolGapDays = params.reenrolGapDays;
        const steps = params.steps;
        const triggerConfig = params.triggerConfig;
        const triggerKind = params.triggerKind;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/journeys/journeys';
        const apiPayload: Payload = {};
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof entry !== 'undefined') {
            apiPayload['entry'] = entry;
        }
        if (typeof goalConfig !== 'undefined') {
            apiPayload['goal_config'] = goalConfig;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof reenrol !== 'undefined') {
            apiPayload['reenrol'] = reenrol;
        }
        if (typeof reenrolGapDays !== 'undefined') {
            apiPayload['reenrol_gap_days'] = reenrolGapDays;
        }
        if (typeof steps !== 'undefined') {
            apiPayload['steps'] = steps;
        }
        if (typeof triggerConfig !== 'undefined') {
            apiPayload['trigger_config'] = triggerConfig;
        }
        if (typeof triggerKind !== 'undefined') {
            apiPayload['trigger_kind'] = triggerKind;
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
     * Every journey in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    journeysJourneysEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult>;
    /**
     * Every journey in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysEmptyTrash(idempotencyKey?: string): Promise<Models.TrashEmptyResult>;
    journeysJourneysEmptyTrash(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashEmptyResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/journeys/journeys/trash/empty';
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
     * What the nightly purge does, callable by hand: every journey in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    journeysJourneysPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult>;
    /**
     * What the nightly purge does, callable by hand: every journey in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysPurge(idempotencyKey?: string): Promise<Models.TrashPurgeResult>;
    journeysJourneysPurge(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashPurgeResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/journeys/journeys/trash/purge';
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
     * The first DELETE moves the journey into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. Only a draft that never went live goes into the trash; a journey people have been through is refused (`trash_blocked`, blocker `journey_published`) — archive it instead. A DELETE on a journey already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    journeysJourneysDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult>;
    /**
     * The first DELETE moves the journey into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. Only a draft that never went live goes into the trash; a journey people have been through is refused (`trash_blocked`, blocker `journey_published`) — archive it instead. A DELETE on a journey already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysDelete(id: string, idempotencyKey?: string): Promise<Models.TrashDeleteResult>;
    journeysJourneysDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashDeleteResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysJourneysGet(params: { id: string }): Promise<Models.Journey>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysGet(id: string): Promise<Models.Journey>;
    journeysJourneysGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Journey> {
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

        const apiPath = '/v1/journeys/journeys/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Name, description, re-enrolment, campaign. The trigger and the goal change only while the journey is not live. Status changes go through publish, pause, resume and archive.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.campaignRef - The campaign that claimed this journey, written by the campaigns app.
     * @param {string} params.currency - The currency revenue is stated in.
     * @param {string} params.description - What the journey is for.
     * @param {any} params.goalConfig - The goal: `{ kind: event, topic, match }` or `{ kind: condition, match, rules }`; empty for none. Frozen while live.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - What the journey is called, e.g. Warenkorb-Erinnerung.
     * @param {boolean} params.reenrol - Whether a person who finished may enter again. Off by default.
     * @param {number} params.reenrolGapDays - The least number of days between two entries. Empty means the tenant default.
     * @param {any} params.triggerConfig - The trigger: `{ topic, filter: [{ field, op, value }] }` for an event, `{ audience_id | audience_code }`, `{ stage }`, `{ field, offset_days }`. Frozen while live.
     * @param {TriggerKind} params.triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysJourneysUpdate(params: { id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string }): Promise<Models.Journey>;
    /**
     * Name, description, re-enrolment, campaign. The trigger and the goal change only while the journey is not live. Status changes go through publish, pause, resume and archive.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} campaignRef - The campaign that claimed this journey, written by the campaigns app.
     * @param {string} currency - The currency revenue is stated in.
     * @param {string} description - What the journey is for.
     * @param {any} goalConfig - The goal: `{ kind: event, topic, match }` or `{ kind: condition, match, rules }`; empty for none. Frozen while live.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} name - What the journey is called, e.g. Warenkorb-Erinnerung.
     * @param {boolean} reenrol - Whether a person who finished may enter again. Off by default.
     * @param {number} reenrolGapDays - The least number of days between two entries. Empty means the tenant default.
     * @param {any} triggerConfig - The trigger: `{ topic, filter: [{ field, op, value }] }` for an event, `{ audience_id | audience_code }`, `{ stage }`, `{ field, offset_days }`. Frozen while live.
     * @param {TriggerKind} triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysUpdate(id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string): Promise<Models.Journey>;
    journeysJourneysUpdate(
        paramsOrFirst: { id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (any)?, (any)?, (string)?, (boolean)?, (number)?, (any)?, (TriggerKind)?, (string)?]    
    ): Promise<Models.Journey> {
        let params: { id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: TriggerKind, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                campaignRef: rest[0] as string,
                currency: rest[1] as string,
                description: rest[2] as string,
                goalConfig: rest[3] as any,
                metadata: rest[4] as any,
                name: rest[5] as string,
                reenrol: rest[6] as boolean,
                reenrolGapDays: rest[7] as number,
                triggerConfig: rest[8] as any,
                triggerKind: rest[9] as TriggerKind,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const id = params.id;
        const campaignRef = params.campaignRef;
        const currency = params.currency;
        const description = params.description;
        const goalConfig = params.goalConfig;
        const metadata = params.metadata;
        const name = params.name;
        const reenrol = params.reenrol;
        const reenrolGapDays = params.reenrolGapDays;
        const triggerConfig = params.triggerConfig;
        const triggerKind = params.triggerKind;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof goalConfig !== 'undefined') {
            apiPayload['goal_config'] = goalConfig;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof reenrol !== 'undefined') {
            apiPayload['reenrol'] = reenrol;
        }
        if (typeof reenrolGapDays !== 'undefined') {
            apiPayload['reenrol_gap_days'] = reenrolGapDays;
        }
        if (typeof triggerConfig !== 'undefined') {
            apiPayload['trigger_config'] = triggerConfig;
        }
        if (typeof triggerKind !== 'undefined') {
            apiPayload['trigger_kind'] = triggerKind;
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
     * Nobody enters again; everyone still inside leaves with the reason journey_archived (up to 500 at once, the rest with the next runs).
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyArchived>}
     */
    journeysJourneysArchive(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.JourneyArchived>;
    /**
     * Nobody enters again; everyone still inside leaves with the reason journey_archived (up to 500 at once, the rest with the next runs).
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyArchived>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysArchive(id: string, data: object, idempotencyKey?: string): Promise<Models.JourneyArchived>;
    journeysJourneysArchive(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.JourneyArchived> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For a test or for support: the person enters the live version now, under the same re-enrolment rules as a trigger.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - 
     * @param {object} params.data - Payload the steps may read, as a trigger would carry it.
     * @param {string} params.email - 
     * @param {string} params.key - Makes a resent request enrol once.
     * @param {string} params.market - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Enrollment>}
     */
    journeysJourneysEnrol(params: { id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string }): Promise<Models.Enrollment>;
    /**
     * For a test or for support: the person enters the live version now, under the same re-enrolment rules as a trigger.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} contactId - 
     * @param {object} data - Payload the steps may read, as a trigger would carry it.
     * @param {string} email - 
     * @param {string} key - Makes a resent request enrol once.
     * @param {string} market - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Enrollment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysEnrol(id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string): Promise<Models.Enrollment>;
    journeysJourneysEnrol(
        paramsOrFirst: { id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Enrollment> {
        let params: { id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                contactId: rest[0] as string,
                data: rest[1] as object,
                email: rest[2] as string,
                key: rest[3] as string,
                market: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const id = params.id;
        const contactId = params.contactId;
        const data = params.data;
        const email = params.email;
        const key = params.key;
        const market = params.market;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/enrol'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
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
     * What the canvas draws: the steps and edges of one version, the trigger, the goal, and the problems that would refuse publishing.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.version - `draft` (default: the draft, else the live version), `live`, or a number.
     * @throws {RevenexxException}
     * @returns {Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>}
     */
    journeysJourneysGraph(params: { id: string, version?: string }): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>;
    /**
     * What the canvas draws: the steps and edges of one version, the trigger, the goal, and the problems that would refuse publishing.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} version - `draft` (default: the draft, else the live version), `live`, or a number.
     * @throws {RevenexxException}
     * @returns {Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysGraph(id: string, version?: string): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>;
    journeysJourneysGraph(
        paramsOrFirst: { id: string, version?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }> {
        let params: { id: string, version?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, version?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                version: rest[0] as string            
            };
        }
        
        const id = params.id;
        const version = params.version;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/graph'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "version", version);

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
     * Writes the draft, creating it as the next version when the journey has none — a live version is never edited. A graph with problems is saved; publishing refuses it.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]} params.steps - 
     * @param {string} params.entry - The first step. Defaults to the first listed.
     * @param {string} params.notes - What changed.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>}
     */
    journeysJourneysSaveGraph(params: { id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string }): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>;
    /**
     * Writes the draft, creating it as the next version when the journey has none — a live version is never edited. A graph with problems is saved; publishing refuses it.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]} steps - 
     * @param {string} entry - The first step. Defaults to the first listed.
     * @param {string} notes - What changed.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysSaveGraph(id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }>;
    journeysJourneysSaveGraph(
        paramsOrFirst: { id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string } | string,
        ...rest: [(({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[])?, (string)?, (string)?, (string)?]    
    ): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }> {
        let params: { id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                steps: rest[0] as ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[],
                entry: rest[1] as string,
                notes: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const steps = params.steps;
        const entry = params.entry;
        const notes = params.notes;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof steps === 'undefined') {
            throw new RevenexxException('Missing required parameter: "steps"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/graph'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof entry !== 'undefined') {
            apiPayload['entry'] = entry;
        }
        if (typeof notes !== 'undefined') {
            apiPayload['notes'] = notes;
        }
        if (typeof steps !== 'undefined') {
            apiPayload['steps'] = steps;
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
     * Nobody enters, nobody moves; everyone stays at their step. Waits that pass during the pause run after resume, in the job's budgeted chunks.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysJourneysPause(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Journey>;
    /**
     * Nobody enters, nobody moves; everyone stays at their step. Waits that pass during the pause run after resume, in the job's budgeted chunks.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysPause(id: string, data: object, idempotencyKey?: string): Promise<Models.Journey>;
    journeysJourneysPause(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.Journey> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/pause'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Checks the draft, the trigger and the goal; makes the draft the live version and retires the one before. Running enrollments finish on their own version. A paused journey stays paused.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyPublished>}
     */
    journeysJourneysPublish(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.JourneyPublished>;
    /**
     * Checks the draft, the trigger and the goal; makes the draft the live version and retires the one before. Running enrollments finish on their own version. A paused journey stays paused.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyPublished>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysPublish(id: string, data: object, idempotencyKey?: string): Promise<Models.JourneyPublished>;
    journeysJourneysPublish(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.JourneyPublished> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Per step: waiting now, entered, passed, sent, skipped and why, failed, exited and why, clicked, goal reached, revenue. Per version: enrolled, active, completed, goal reached, exited, failed, conversion. `step_bars` and `exit_bars` are the same figures as bar-list rows in the language of Accept-Language: who entered each step with the drop-off, and why people left.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.version - A version number, `live` (default) or `draft`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyReport>}
     */
    journeysJourneysReport(params: { id: string, version?: string }): Promise<Models.JourneyReport>;
    /**
     * Per step: waiting now, entered, passed, sent, skipped and why, failed, exited and why, clicked, goal reached, revenue. Per version: enrolled, active, completed, goal reached, exited, failed, conversion. `step_bars` and `exit_bars` are the same figures as bar-list rows in the language of Accept-Language: who entered each step with the drop-off, and why people left.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} version - A version number, `live` (default) or `draft`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyReport>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysReport(id: string, version?: string): Promise<Models.JourneyReport>;
    journeysJourneysReport(
        paramsOrFirst: { id: string, version?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.JourneyReport> {
        let params: { id: string, version?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, version?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                version: rest[0] as string            
            };
        }
        
        const id = params.id;
        const version = params.version;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/report'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "version", version);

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
     * Clears the trash marks on the journey. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    journeysJourneysRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult>;
    /**
     * Clears the trash marks on the journey. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysRestore(id: string, idempotencyKey?: string): Promise<Models.TrashRestoreResult>;
    journeysJourneysRestore(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashRestoreResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysJourneysResume(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Journey>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysResume(id: string, data: object, idempotencyKey?: string): Promise<Models.Journey>;
    journeysJourneysResume(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.Journey> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/resume'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The step job, limited to one live journey — what the Cockpit offers on a test journey instead of waiting for the next five-minute tick.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     */
    journeysJourneysRun(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.StepRunResult>;
    /**
     * The step job, limited to one live journey — what the Cockpit offers on a test journey instead of waiting for the next five-minute tick.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysRun(id: string, data: object, idempotencyKey?: string): Promise<Models.StepRunResult>;
    journeysJourneysRun(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.StepRunResult> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/run'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The trigger, every step in travel order and the goal as sentences ("Startet, wenn …", "Dann warten: 90 Tage"), each with the gaps it still has and the action that fills them; a Startklar checklist (label, state ok/warning/error, message, action) and a count of what is done and open; and `lines` for a list without a canvas. Worded in the caller language. Decides nothing — publishing refuses on the same problems.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.version - `draft` (default: the draft, else the live version), `live`, or a number.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyStory>}
     */
    journeysJourneysStory(params: { id: string, version?: string }): Promise<Models.JourneyStory>;
    /**
     * The trigger, every step in travel order and the goal as sentences ("Startet, wenn …", "Dann warten: 90 Tage"), each with the gaps it still has and the action that fills them; a Startklar checklist (label, state ok/warning/error, message, action) and a count of what is done and open; and `lines` for a list without a canvas. Worded in the caller language. Decides nothing — publishing refuses on the same problems.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} version - `draft` (default: the draft, else the live version), `live`, or a number.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyStory>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysStory(id: string, version?: string): Promise<Models.JourneyStory>;
    journeysJourneysStory(
        paramsOrFirst: { id: string, version?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.JourneyStory> {
        let params: { id: string, version?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, version?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                version: rest[0] as string            
            };
        }
        
        const id = params.id;
        const version = params.version;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/journeys/{id}/story'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "version", version);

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
     * Entries and reached goals per day over all versions, in the tenant time zone, from the first entry to the last with every day between, at most the latest 60 days.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyTimeline>}
     */
    journeysJourneysTimeline(params: { id: string }): Promise<Models.JourneyTimeline>;
    /**
     * Entries and reached goals per day over all versions, in the tenant time zone, from the first entry to the last with every day between, at most the latest 60 days.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyTimeline>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysTimeline(id: string): Promise<Models.JourneyTimeline>;
    journeysJourneysTimeline(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.JourneyTimeline> {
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

        const apiPath = '/v1/journeys/journeys/{id}/timeline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Cockpit's marketing start page „Was steht an?“: running automations and the people inside as a KPI, paused automations that still hold people as something that needs attention, the busiest running automations as ongoing items. Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect: an automation has no date to plan.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; not used.
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneySummary>}
     */
    journeysJourneysSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.JourneySummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: running automations and the people inside as a KPI, paused automations that still hold people as something that needs attention, the busiest running automations as ongoing items. Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect: an automation has no date to plan.
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; not used.
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneySummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJourneysSummary(lang?: Lang, from?: string, to?: string): Promise<Models.JourneySummary>;
    journeysJourneysSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.JourneySummary> {
        let params: { lang?: Lang, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lang' in paramsOrFirst || 'from' in paramsOrFirst || 'to' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lang?: Lang, from?: string, to?: string };
        } else {
            params = {
                lang: paramsOrFirst as Lang,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const lang = params.lang;
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/journeys/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
