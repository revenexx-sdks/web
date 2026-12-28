import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { JourneyWriteTriggerKind } from '../enums/journey-write-trigger-kind';
import { JourneyPatchTriggerKind } from '../enums/journey-patch-trigger-kind';
import { Lang } from '../enums/lang';

export class Journeys {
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
    journeysList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, createdFrom?: string, createdTo?: string, audienceId?: string, audienceCode?: string, id?: string, name?: string, description?: string, status?: string, triggerKind?: string, reenrol?: string, reenrolGapDays?: string, campaignRef?: string, templateCode?: string, currentVersion?: string, draftVersion?: string, triggerRanOn?: string, enrolledCount?: string, activeCount?: string }): Promise<{ capped?: boolean; items?: Models.Journey[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'trashed', 'runningFrom', 'runningTo', 'createdFrom', 'createdTo', 'audienceId', 'audienceCode', 'id', 'name', 'description', 'status', 'triggerKind', 'reenrol', 'reenrolGapDays', 'campaignRef', 'templateCode', 'currentVersion', 'draftVersion', 'triggerRanOn', 'enrolledCount', 'activeCount']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const trashed = params?.trashed;
        const runningFrom = params?.runningFrom;
        const runningTo = params?.runningTo;
        const createdFrom = params?.createdFrom;
        const createdTo = params?.createdTo;
        const audienceId = params?.audienceId;
        const audienceCode = params?.audienceCode;
        const id = params?.id;
        const name = params?.name;
        const description = params?.description;
        const status = params?.status;
        const triggerKind = params?.triggerKind;
        const reenrol = params?.reenrol;
        const reenrolGapDays = params?.reenrolGapDays;
        const campaignRef = params?.campaignRef;
        const templateCode = params?.templateCode;
        const currentVersion = params?.currentVersion;
        const draftVersion = params?.draftVersion;
        const triggerRanOn = params?.triggerRanOn;
        const enrolledCount = params?.enrolledCount;
        const activeCount = params?.activeCount;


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
     * @param {JourneyWriteTriggerKind} params.triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysCreate(params: { name: string, campaignRef?: string, currency?: string, description?: string, entry?: string, goalConfig?: any, metadata?: any, reenrol?: boolean, reenrolGapDays?: number, steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], triggerConfig?: any, triggerKind?: JourneyWriteTriggerKind, idempotencyKey?: string }): Promise<Models.Journey> {
        Client.onlyParams(arguments, ['name', 'campaignRef', 'currency', 'description', 'entry', 'goalConfig', 'metadata', 'reenrol', 'reenrolGapDays', 'steps', 'triggerConfig', 'triggerKind', 'idempotencyKey']);
        const name = params?.name;
        const campaignRef = params?.campaignRef;
        const currency = params?.currency;
        const description = params?.description;
        const entry = params?.entry;
        const goalConfig = params?.goalConfig;
        const metadata = params?.metadata;
        const reenrol = params?.reenrol;
        const reenrolGapDays = params?.reenrolGapDays;
        const steps = params?.steps;
        const triggerConfig = params?.triggerConfig;
        const triggerKind = params?.triggerKind;
        const idempotencyKey = params?.idempotencyKey;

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
    journeysEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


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
    journeysPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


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
    journeysDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
     * Returns one journey with its status, trigger, goal, version numbers and counters. A journey in the trash is returned too, with `deleted_at` set. The steps are not included; read them from the graph of the journey. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysGet(params: { id: string }): Promise<Models.Journey> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {JourneyPatchTriggerKind} params.triggerKind - What enrols: `event`, `audience_join`, `lifecycle_stage` or `date_field`. Frozen while live.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysUpdate(params: { id: string, campaignRef?: string, currency?: string, description?: string, goalConfig?: any, metadata?: any, name?: string, reenrol?: boolean, reenrolGapDays?: number, triggerConfig?: any, triggerKind?: JourneyPatchTriggerKind, idempotencyKey?: string }): Promise<Models.Journey> {
        Client.onlyParams(arguments, ['id', 'campaignRef', 'currency', 'description', 'goalConfig', 'metadata', 'name', 'reenrol', 'reenrolGapDays', 'triggerConfig', 'triggerKind', 'idempotencyKey']);
        const id = params?.id;
        const campaignRef = params?.campaignRef;
        const currency = params?.currency;
        const description = params?.description;
        const goalConfig = params?.goalConfig;
        const metadata = params?.metadata;
        const name = params?.name;
        const reenrol = params?.reenrol;
        const reenrolGapDays = params?.reenrolGapDays;
        const triggerConfig = params?.triggerConfig;
        const triggerKind = params?.triggerKind;
        const idempotencyKey = params?.idempotencyKey;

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
    journeysArchive(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.JourneyArchived> {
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
    journeysEnrol(params: { id: string, contactId?: string, data?: object, email?: string, key?: string, market?: string, idempotencyKey?: string }): Promise<Models.Enrollment> {
        Client.onlyParams(arguments, ['id', 'contactId', 'data', 'email', 'key', 'market', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const data = params?.data;
        const email = params?.email;
        const key = params?.key;
        const market = params?.market;
        const idempotencyKey = params?.idempotencyKey;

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
    journeysGraph(params: { id: string, version?: string }): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }> {
        Client.onlyParams(arguments, ['id', 'version']);
        const id = params?.id;
        const version = params?.version;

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
    journeysSaveGraph(params: { id: string, steps: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[], entry?: string, notes?: string, idempotencyKey?: string }): Promise<{ editable?: boolean; entry?: string | null; goal?: object | null; journey_id?: string; problems?: ({ edge?: ('next' | 'yes' | 'no') | null; kind?: 'no_steps' | 'too_many_steps' | 'no_entry' | 'invalid_key' | 'duplicate_key' | 'unknown_kind' | 'wrong_edge' | 'dangling_edge' | 'loop' | 'unreachable' | 'config' | 'trigger' | 'goal'; problem?: string; step?: string | null })[]; state?: string | null; steps?: ({ config?: object; key: string; kind: 'wait_duration' | 'wait_until_time' | 'wait_for_event' | 'branch_condition' | 'branch_random' | 'send_email' | 'send_sms' | 'send_whatsapp' | 'create_task' | 'set_lifecycle_stage' | 'add_to_audience' | 'update_field' | 'request_review' | 'award_points' | 'webhook' | 'exit'; label?: string | null; next?: string | null; no?: string | null; yes?: string | null })[]; trigger?: object; version?: number | null }> {
        Client.onlyParams(arguments, ['id', 'steps', 'entry', 'notes', 'idempotencyKey']);
        const id = params?.id;
        const steps = params?.steps;
        const entry = params?.entry;
        const notes = params?.notes;
        const idempotencyKey = params?.idempotencyKey;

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
    journeysPause(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Journey> {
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
    journeysPublish(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.JourneyPublished> {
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
    journeysReport(params: { id: string, version?: string }): Promise<Models.JourneyReport> {
        Client.onlyParams(arguments, ['id', 'version']);
        const id = params?.id;
        const version = params?.version;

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
    journeysRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
     * Sets a paused journey live again. Everyone stays at the step they were at, and whatever fell due during the pause is worked by the next runs of the step job. A journey that is not paused is refused with 409 `not_paused`, and one in the trash with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Journey>}
     */
    journeysResume(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Journey> {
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
    journeysRun(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.StepRunResult> {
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
    journeysStory(params: { id: string, version?: string }): Promise<Models.JourneyStory> {
        Client.onlyParams(arguments, ['id', 'version']);
        const id = params?.id;
        const version = params?.version;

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
    journeysTimeline(params: { id: string }): Promise<Models.JourneyTimeline> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
    journeysSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.JourneySummary> {
        Client.onlyParams(arguments, ['lang', 'from', 'to']);
        const lang = params?.lang;
        const from = params?.from;
        const to = params?.to;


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
