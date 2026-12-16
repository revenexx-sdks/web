import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { AttributionModel } from '../enums/attribution-model';
import { GoalMetric } from '../enums/goal-metric';
import { CampaignsCampaignsCreateStatus } from '../enums/campaigns-campaigns-create-status';
import { AssetApp } from '../enums/asset-app';
import { CampaignsCampaignsPerformanceModel } from '../enums/campaigns-campaigns-performance-model';
import { Lang } from '../enums/lang';

export class CampaignsCampaigns {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every campaign of this tenant. Filter `?effective_state=running` for what runs now, `?utm_campaign=` to resolve the campaign a tracked landing names, `?audience_id=` for the campaigns that speak to an audience (its „Wo verwendet“): every campaign naming it among its `audience_ids`, with the usual paging, total and other filters, and `audience_id` echoed in `filter`. A version without this filter refuses it with 400 `unknown_filter`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.description - Keep only rows whose `description` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.effectiveState - Keep only rows whose `effective_state` equals this.
     * @param {string} params.startMissed - Keep only rows whose `start_missed` equals this.
     * @param {string} params.ownerId - Keep only rows whose `owner_id` equals this.
     * @param {string} params.firstAudienceId - Keep only rows whose `first_audience_id` equals this.
     * @param {string} params.utmCampaign - Keep only rows whose `utm_campaign` equals this.
     * @param {string} params.goalMetric - Keep only rows whose `goal_metric` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.attributionModel - Keep only rows whose `attribution_model` equals this.
     * @param {string} params.compareCampaignId - Keep only rows whose `compare_campaign_id` equals this.
     * @param {string} params.ordersCount - Keep only rows whose `orders_count` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @param {string} params.deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} params.deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} params.trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} params.purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @param {string} params.audienceId - Keep only the campaigns that name this audience among their `audience_ids`. Echoed in `filter`.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Campaign[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsCampaignsList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, name?: string, description?: string, status?: string, effectiveState?: string, startMissed?: string, ownerId?: string, firstAudienceId?: string, utmCampaign?: string, goalMetric?: string, currency?: string, attributionModel?: string, compareCampaignId?: string, ordersCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, audienceId?: string }): Promise<{ items?: Models.Campaign[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every campaign of this tenant. Filter `?effective_state=running` for what runs now, `?utm_campaign=` to resolve the campaign a tracked landing names, `?audience_id=` for the campaigns that speak to an audience (its „Wo verwendet“): every campaign naming it among its `audience_ids`, with the usual paging, total and other filters, and `audience_id` echoed in `filter`. A version without this filter refuses it with 400 `unknown_filter`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} code - Keep only rows whose `code` equals this.
     * @param {string} name - Keep only rows whose `name` equals this.
     * @param {string} description - Keep only rows whose `description` equals this.
     * @param {string} status - Keep only rows whose `status` equals this.
     * @param {string} effectiveState - Keep only rows whose `effective_state` equals this.
     * @param {string} startMissed - Keep only rows whose `start_missed` equals this.
     * @param {string} ownerId - Keep only rows whose `owner_id` equals this.
     * @param {string} firstAudienceId - Keep only rows whose `first_audience_id` equals this.
     * @param {string} utmCampaign - Keep only rows whose `utm_campaign` equals this.
     * @param {string} goalMetric - Keep only rows whose `goal_metric` equals this.
     * @param {string} currency - Keep only rows whose `currency` equals this.
     * @param {string} attributionModel - Keep only rows whose `attribution_model` equals this.
     * @param {string} compareCampaignId - Keep only rows whose `compare_campaign_id` equals this.
     * @param {string} ordersCount - Keep only rows whose `orders_count` equals this.
     * @param {string} externalId - Keep only rows whose `external_id` equals this.
     * @param {string} deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @param {string} audienceId - Keep only the campaigns that name this audience among their `audience_ids`. Echoed in `filter`.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Campaign[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsList(limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, name?: string, description?: string, status?: string, effectiveState?: string, startMissed?: string, ownerId?: string, firstAudienceId?: string, utmCampaign?: string, goalMetric?: string, currency?: string, attributionModel?: string, compareCampaignId?: string, ordersCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, audienceId?: string): Promise<{ items?: Models.Campaign[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    campaignsCampaignsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, name?: string, description?: string, status?: string, effectiveState?: string, startMissed?: string, ownerId?: string, firstAudienceId?: string, utmCampaign?: string, goalMetric?: string, currency?: string, attributionModel?: string, compareCampaignId?: string, ordersCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, audienceId?: string } | number,
        ...rest: [(number)?, (string)?, (Trashed)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.Campaign[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, name?: string, description?: string, status?: string, effectiveState?: string, startMissed?: string, ownerId?: string, firstAudienceId?: string, utmCampaign?: string, goalMetric?: string, currency?: string, attributionModel?: string, compareCampaignId?: string, ordersCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, audienceId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, name?: string, description?: string, status?: string, effectiveState?: string, startMissed?: string, ownerId?: string, firstAudienceId?: string, utmCampaign?: string, goalMetric?: string, currency?: string, attributionModel?: string, compareCampaignId?: string, ordersCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string, audienceId?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                trashed: rest[2] as Trashed,
                id: rest[3] as string,
                code: rest[4] as string,
                name: rest[5] as string,
                description: rest[6] as string,
                status: rest[7] as string,
                effectiveState: rest[8] as string,
                startMissed: rest[9] as string,
                ownerId: rest[10] as string,
                firstAudienceId: rest[11] as string,
                utmCampaign: rest[12] as string,
                goalMetric: rest[13] as string,
                currency: rest[14] as string,
                attributionModel: rest[15] as string,
                compareCampaignId: rest[16] as string,
                ordersCount: rest[17] as string,
                externalId: rest[18] as string,
                deletedBy: rest[19] as string,
                deletedById: rest[20] as string,
                trashBatch: rest[21] as string,
                purgeBlockedReason: rest[22] as string,
                audienceId: rest[23] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const trashed = params.trashed;
        const id = params.id;
        const code = params.code;
        const name = params.name;
        const description = params.description;
        const status = params.status;
        const effectiveState = params.effectiveState;
        const startMissed = params.startMissed;
        const ownerId = params.ownerId;
        const firstAudienceId = params.firstAudienceId;
        const utmCampaign = params.utmCampaign;
        const goalMetric = params.goalMetric;
        const currency = params.currency;
        const attributionModel = params.attributionModel;
        const compareCampaignId = params.compareCampaignId;
        const ordersCount = params.ordersCount;
        const externalId = params.externalId;
        const deletedBy = params.deletedBy;
        const deletedById = params.deletedById;
        const trashBatch = params.trashBatch;
        const purgeBlockedReason = params.purgeBlockedReason;
        const audienceId = params.audienceId;


        const apiPath = '/v1/campaigns/campaigns';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "effective_state", effectiveState);
        Client.appendQuery(uri, "start_missed", startMissed);
        Client.appendQuery(uri, "owner_id", ownerId);
        Client.appendQuery(uri, "first_audience_id", firstAudienceId);
        Client.appendQuery(uri, "utm_campaign", utmCampaign);
        Client.appendQuery(uri, "goal_metric", goalMetric);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "attribution_model", attributionModel);
        Client.appendQuery(uri, "compare_campaign_id", compareCampaignId);
        Client.appendQuery(uri, "orders_count", ordersCount);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "deleted_by", deletedBy);
        Client.appendQuery(uri, "deleted_by_id", deletedById);
        Client.appendQuery(uri, "trash_batch", trashBatch);
        Client.appendQuery(uri, "purge_blocked_reason", purgeBlockedReason);
        Client.appendQuery(uri, "audience_id", audienceId);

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
     *
     * @param {string} params.name - What the campaign is called, e.g. Black Week 2026.
     * @param {AttributionModel} params.attributionModel - The attribution model this campaign is judged by: first_touch, last_touch, linear or time_decay. Empty means the tenant default. The mirrored figures and a performance read without `?model=` follow it.
     * @param {any} params.audienceIds - The audiences the campaign speaks to, as a list of audience ids of the audiences app, all of equal rank. Duplicates are dropped and an empty list is stored as null. Its reach is read in `GET /campaigns/campaigns/{id}/workspace`, and mails, automations and promotions created from the campaign start with them.
     * @param {string} params.code - The short identifier a marketer recognises the campaign by. Unique per tenant. Made from the name when a create leaves it out (`Frühjahrsaktion 2027` becomes `FRUEHJAHRSAKTION-2027`, then `-2`, `-3` while taken); an update that empties it makes it again.
     * @param {string} params.compareCampaignId - The campaign this one is compared with in its results, e.g. last year's edition. Empty means the latest campaign that ended before this one started.
     * @param {string} params.currency - The currency the budget and the revenue figures are stated in.
     * @param {string} params.description - What the campaign is for, in the marketer own words.
     * @param {string} params.endsAt - When the window closes. Empty means open-ended. Never before `starts_at`.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {GoalMetric} params.goalMetric - The one figure the campaign is judged by: revenue, orders, redemptions, leads, subscriptions or clicks.
     * @param {number} params.goalValue - The target for `goal_metric`. Needs a metric.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.ownerId - Who is responsible: a sales-rep code or a platform user.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.startsAt - When the campaign window opens. Empty means it runs from its release.
     * @param {CampaignsCampaignsCreateStatus} params.status - What the marketer set: `draft`, `active` (released), `completed` or `archived`. What the campaign is doing right now also depends on its window — read `effective_state`.
     * @param {any} params.tags - Free labels a marketer groups campaigns by, as a list of words.
     * @param {string} params.utmCampaign - The value a tracked link carries as utm_campaign, lower case. Unique per tenant; an order arriving with it is credited to this campaign. Filter `?utm_campaign=` to resolve a campaign from a landing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Campaign>}
     */
    campaignsCampaignsCreate(params: { name: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string }): Promise<Models.Campaign>;
    /**
     *
     * @param {string} name - What the campaign is called, e.g. Black Week 2026.
     * @param {AttributionModel} attributionModel - The attribution model this campaign is judged by: first_touch, last_touch, linear or time_decay. Empty means the tenant default. The mirrored figures and a performance read without `?model=` follow it.
     * @param {any} audienceIds - The audiences the campaign speaks to, as a list of audience ids of the audiences app, all of equal rank. Duplicates are dropped and an empty list is stored as null. Its reach is read in `GET /campaigns/campaigns/{id}/workspace`, and mails, automations and promotions created from the campaign start with them.
     * @param {string} code - The short identifier a marketer recognises the campaign by. Unique per tenant. Made from the name when a create leaves it out (`Frühjahrsaktion 2027` becomes `FRUEHJAHRSAKTION-2027`, then `-2`, `-3` while taken); an update that empties it makes it again.
     * @param {string} compareCampaignId - The campaign this one is compared with in its results, e.g. last year's edition. Empty means the latest campaign that ended before this one started.
     * @param {string} currency - The currency the budget and the revenue figures are stated in.
     * @param {string} description - What the campaign is for, in the marketer own words.
     * @param {string} endsAt - When the window closes. Empty means open-ended. Never before `starts_at`.
     * @param {string} externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {GoalMetric} goalMetric - The one figure the campaign is judged by: revenue, orders, redemptions, leads, subscriptions or clicks.
     * @param {number} goalValue - The target for `goal_metric`. Needs a metric.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} ownerId - Who is responsible: a sales-rep code or a platform user.
     * @param {any} sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} startsAt - When the campaign window opens. Empty means it runs from its release.
     * @param {CampaignsCampaignsCreateStatus} status - What the marketer set: `draft`, `active` (released), `completed` or `archived`. What the campaign is doing right now also depends on its window — read `effective_state`.
     * @param {any} tags - Free labels a marketer groups campaigns by, as a list of words.
     * @param {string} utmCampaign - The value a tracked link carries as utm_campaign, lower case. Unique per tenant; an order arriving with it is credited to this campaign. Filter `?utm_campaign=` to resolve a campaign from a landing.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Campaign>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsCreate(name: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string): Promise<Models.Campaign>;
    campaignsCampaignsCreate(
        paramsOrFirst: { name: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string } | string,
        ...rest: [(AttributionModel)?, (any)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (any)?, (GoalMetric)?, (number)?, (any)?, (string)?, (any)?, (string)?, (string)?, (CampaignsCampaignsCreateStatus)?, (any)?, (string)?, (string)?]    
    ): Promise<Models.Campaign> {
        let params: { name: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                attributionModel: rest[0] as AttributionModel,
                audienceIds: rest[1] as any,
                code: rest[2] as string,
                compareCampaignId: rest[3] as string,
                currency: rest[4] as string,
                description: rest[5] as string,
                endsAt: rest[6] as string,
                externalId: rest[7] as string,
                externalRefs: rest[8] as any,
                goalMetric: rest[9] as GoalMetric,
                goalValue: rest[10] as number,
                metadata: rest[11] as any,
                ownerId: rest[12] as string,
                sourceData: rest[13] as any,
                sourceSyncedAt: rest[14] as string,
                startsAt: rest[15] as string,
                status: rest[16] as CampaignsCampaignsCreateStatus,
                tags: rest[17] as any,
                utmCampaign: rest[18] as string,
                idempotencyKey: rest[19] as string            
            };
        }
        
        const name = params.name;
        const attributionModel = params.attributionModel;
        const audienceIds = params.audienceIds;
        const code = params.code;
        const compareCampaignId = params.compareCampaignId;
        const currency = params.currency;
        const description = params.description;
        const endsAt = params.endsAt;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const goalMetric = params.goalMetric;
        const goalValue = params.goalValue;
        const metadata = params.metadata;
        const ownerId = params.ownerId;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const startsAt = params.startsAt;
        const status = params.status;
        const tags = params.tags;
        const utmCampaign = params.utmCampaign;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/campaigns/campaigns';
        const apiPayload: Payload = {};
        if (typeof attributionModel !== 'undefined') {
            apiPayload['attribution_model'] = attributionModel;
        }
        if (typeof audienceIds !== 'undefined') {
            apiPayload['audience_ids'] = audienceIds;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof compareCampaignId !== 'undefined') {
            apiPayload['compare_campaign_id'] = compareCampaignId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof goalMetric !== 'undefined') {
            apiPayload['goal_metric'] = goalMetric;
        }
        if (typeof goalValue !== 'undefined') {
            apiPayload['goal_value'] = goalValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof ownerId !== 'undefined') {
            apiPayload['owner_id'] = ownerId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof utmCampaign !== 'undefined') {
            apiPayload['utm_campaign'] = utmCampaign;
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
     * Every campaign in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    campaignsCampaignsEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult>;
    /**
     * Every campaign in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsEmptyTrash(idempotencyKey?: string): Promise<Models.TrashEmptyResult>;
    campaignsCampaignsEmptyTrash(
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


        const apiPath = '/v1/campaigns/campaigns/trash/empty';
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
     * What the nightly purge does, callable by hand: every campaign in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    campaignsCampaignsPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult>;
    /**
     * What the nightly purge does, callable by hand: every campaign in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsPurge(idempotencyKey?: string): Promise<Models.TrashPurgeResult>;
    campaignsCampaignsPurge(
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


        const apiPath = '/v1/campaigns/campaigns/trash/purge';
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
     * The first DELETE moves the campaign into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. A campaign with attribution facts or touches is refused (`trash_blocked`, blocker `campaign_in_use`) — archive it instead; one still holding assets is not deleted for good (`delete_blocked`, blocker `campaign_has_assets`). A DELETE on a campaign already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    campaignsCampaignsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult>;
    /**
     * The first DELETE moves the campaign into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. A campaign with attribution facts or touches is refused (`trash_blocked`, blocker `campaign_in_use`) — archive it instead; one still holding assets is not deleted for good (`delete_blocked`, blocker `campaign_has_assets`). A DELETE on a campaign already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsDelete(id: string, idempotencyKey?: string): Promise<Models.TrashDeleteResult>;
    campaignsCampaignsDelete(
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

        const apiPath = '/v1/campaigns/campaigns/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @returns {Promise<Models.Campaign>}
     */
    campaignsCampaignsGet(params: { id: string }): Promise<Models.Campaign>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Campaign>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsGet(id: string): Promise<Models.Campaign>;
    campaignsCampaignsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Campaign> {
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

        const apiPath = '/v1/campaigns/campaigns/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {AttributionModel} params.attributionModel - The attribution model this campaign is judged by: first_touch, last_touch, linear or time_decay. Empty means the tenant default. The mirrored figures and a performance read without `?model=` follow it.
     * @param {any} params.audienceIds - The audiences the campaign speaks to, as a list of audience ids of the audiences app, all of equal rank. Duplicates are dropped and an empty list is stored as null. Its reach is read in `GET /campaigns/campaigns/{id}/workspace`, and mails, automations and promotions created from the campaign start with them.
     * @param {string} params.code - The short identifier a marketer recognises the campaign by. Unique per tenant. Made from the name when a create leaves it out (`Frühjahrsaktion 2027` becomes `FRUEHJAHRSAKTION-2027`, then `-2`, `-3` while taken); an update that empties it makes it again.
     * @param {string} params.compareCampaignId - The campaign this one is compared with in its results, e.g. last year's edition. Empty means the latest campaign that ended before this one started.
     * @param {string} params.currency - The currency the budget and the revenue figures are stated in.
     * @param {string} params.description - What the campaign is for, in the marketer own words.
     * @param {string} params.endsAt - When the window closes. Empty means open-ended. Never before `starts_at`.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {GoalMetric} params.goalMetric - The one figure the campaign is judged by: revenue, orders, redemptions, leads, subscriptions or clicks.
     * @param {number} params.goalValue - The target for `goal_metric`. Needs a metric.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - What the campaign is called, e.g. Black Week 2026.
     * @param {string} params.ownerId - Who is responsible: a sales-rep code or a platform user.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.startsAt - When the campaign window opens. Empty means it runs from its release.
     * @param {CampaignsCampaignsCreateStatus} params.status - What the marketer set: `draft`, `active` (released), `completed` or `archived`. What the campaign is doing right now also depends on its window — read `effective_state`.
     * @param {any} params.tags - Free labels a marketer groups campaigns by, as a list of words.
     * @param {string} params.utmCampaign - The value a tracked link carries as utm_campaign, lower case. Unique per tenant; an order arriving with it is credited to this campaign. Filter `?utm_campaign=` to resolve a campaign from a landing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Campaign>}
     */
    campaignsCampaignsUpdate(params: { id: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, name?: string, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string }): Promise<Models.Campaign>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {AttributionModel} attributionModel - The attribution model this campaign is judged by: first_touch, last_touch, linear or time_decay. Empty means the tenant default. The mirrored figures and a performance read without `?model=` follow it.
     * @param {any} audienceIds - The audiences the campaign speaks to, as a list of audience ids of the audiences app, all of equal rank. Duplicates are dropped and an empty list is stored as null. Its reach is read in `GET /campaigns/campaigns/{id}/workspace`, and mails, automations and promotions created from the campaign start with them.
     * @param {string} code - The short identifier a marketer recognises the campaign by. Unique per tenant. Made from the name when a create leaves it out (`Frühjahrsaktion 2027` becomes `FRUEHJAHRSAKTION-2027`, then `-2`, `-3` while taken); an update that empties it makes it again.
     * @param {string} compareCampaignId - The campaign this one is compared with in its results, e.g. last year's edition. Empty means the latest campaign that ended before this one started.
     * @param {string} currency - The currency the budget and the revenue figures are stated in.
     * @param {string} description - What the campaign is for, in the marketer own words.
     * @param {string} endsAt - When the window closes. Empty means open-ended. Never before `starts_at`.
     * @param {string} externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {GoalMetric} goalMetric - The one figure the campaign is judged by: revenue, orders, redemptions, leads, subscriptions or clicks.
     * @param {number} goalValue - The target for `goal_metric`. Needs a metric.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} name - What the campaign is called, e.g. Black Week 2026.
     * @param {string} ownerId - Who is responsible: a sales-rep code or a platform user.
     * @param {any} sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} startsAt - When the campaign window opens. Empty means it runs from its release.
     * @param {CampaignsCampaignsCreateStatus} status - What the marketer set: `draft`, `active` (released), `completed` or `archived`. What the campaign is doing right now also depends on its window — read `effective_state`.
     * @param {any} tags - Free labels a marketer groups campaigns by, as a list of words.
     * @param {string} utmCampaign - The value a tracked link carries as utm_campaign, lower case. Unique per tenant; an order arriving with it is credited to this campaign. Filter `?utm_campaign=` to resolve a campaign from a landing.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Campaign>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsUpdate(id: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, name?: string, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string): Promise<Models.Campaign>;
    campaignsCampaignsUpdate(
        paramsOrFirst: { id: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, name?: string, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string } | string,
        ...rest: [(AttributionModel)?, (any)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (any)?, (GoalMetric)?, (number)?, (any)?, (string)?, (string)?, (any)?, (string)?, (string)?, (CampaignsCampaignsCreateStatus)?, (any)?, (string)?, (string)?]    
    ): Promise<Models.Campaign> {
        let params: { id: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, name?: string, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, attributionModel?: AttributionModel, audienceIds?: any, code?: string, compareCampaignId?: string, currency?: string, description?: string, endsAt?: string, externalId?: string, externalRefs?: any, goalMetric?: GoalMetric, goalValue?: number, metadata?: any, name?: string, ownerId?: string, sourceData?: any, sourceSyncedAt?: string, startsAt?: string, status?: CampaignsCampaignsCreateStatus, tags?: any, utmCampaign?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                attributionModel: rest[0] as AttributionModel,
                audienceIds: rest[1] as any,
                code: rest[2] as string,
                compareCampaignId: rest[3] as string,
                currency: rest[4] as string,
                description: rest[5] as string,
                endsAt: rest[6] as string,
                externalId: rest[7] as string,
                externalRefs: rest[8] as any,
                goalMetric: rest[9] as GoalMetric,
                goalValue: rest[10] as number,
                metadata: rest[11] as any,
                name: rest[12] as string,
                ownerId: rest[13] as string,
                sourceData: rest[14] as any,
                sourceSyncedAt: rest[15] as string,
                startsAt: rest[16] as string,
                status: rest[17] as CampaignsCampaignsCreateStatus,
                tags: rest[18] as any,
                utmCampaign: rest[19] as string,
                idempotencyKey: rest[20] as string            
            };
        }
        
        const id = params.id;
        const attributionModel = params.attributionModel;
        const audienceIds = params.audienceIds;
        const code = params.code;
        const compareCampaignId = params.compareCampaignId;
        const currency = params.currency;
        const description = params.description;
        const endsAt = params.endsAt;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const goalMetric = params.goalMetric;
        const goalValue = params.goalValue;
        const metadata = params.metadata;
        const name = params.name;
        const ownerId = params.ownerId;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const startsAt = params.startsAt;
        const status = params.status;
        const tags = params.tags;
        const utmCampaign = params.utmCampaign;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof attributionModel !== 'undefined') {
            apiPayload['attribution_model'] = attributionModel;
        }
        if (typeof audienceIds !== 'undefined') {
            apiPayload['audience_ids'] = audienceIds;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof compareCampaignId !== 'undefined') {
            apiPayload['compare_campaign_id'] = compareCampaignId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof goalMetric !== 'undefined') {
            apiPayload['goal_metric'] = goalMetric;
        }
        if (typeof goalValue !== 'undefined') {
            apiPayload['goal_value'] = goalValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof ownerId !== 'undefined') {
            apiPayload['owner_id'] = ownerId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof startsAt !== 'undefined') {
            apiPayload['starts_at'] = startsAt;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof utmCampaign !== 'undefined') {
            apiPayload['utm_campaign'] = utmCampaign;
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
     * Claims a promotion, mailing, journey or form by writing the campaign id into its own campaign_ref through the owning app, and records the asset here. Pages and ad campaigns are recorded here only. Attaching what is already attached to this campaign answers the existing row.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.adCampaignLinkId - Shorthand for an ad campaign link of the ads app.
     * @param {AssetApp} params.assetApp - The app that owns the asset.
     * @param {string} params.assetEntity - The kind of record in that app. Defaults per app: promotions, mailings, journeys, forms, pages, ad_campaign_links.
     * @param {string} params.assetId - The asset id in its own app.
     * @param {string} params.formId - Shorthand for a form.
     * @param {string} params.journeyId - Shorthand for an automation.
     * @param {string} params.label - What to call the asset here. Defaults to its own name.
     * @param {string} params.libraryItemId - Shorthand for a page library item, such as a pop-up.
     * @param {string} params.mailingId - Shorthand for a marketing mail.
     * @param {string} params.pageId - Shorthand for a page.
     * @param {string} params.promotionId - Shorthand for a promotion.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAsset>}
     */
    campaignsCampaignsAttach(params: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string }): Promise<Models.CampaignAsset>;
    /**
     * Claims a promotion, mailing, journey or form by writing the campaign id into its own campaign_ref through the owning app, and records the asset here. Pages and ad campaigns are recorded here only. Attaching what is already attached to this campaign answers the existing row.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} adCampaignLinkId - Shorthand for an ad campaign link of the ads app.
     * @param {AssetApp} assetApp - The app that owns the asset.
     * @param {string} assetEntity - The kind of record in that app. Defaults per app: promotions, mailings, journeys, forms, pages, ad_campaign_links.
     * @param {string} assetId - The asset id in its own app.
     * @param {string} formId - Shorthand for a form.
     * @param {string} journeyId - Shorthand for an automation.
     * @param {string} label - What to call the asset here. Defaults to its own name.
     * @param {string} libraryItemId - Shorthand for a page library item, such as a pop-up.
     * @param {string} mailingId - Shorthand for a marketing mail.
     * @param {string} pageId - Shorthand for a page.
     * @param {string} promotionId - Shorthand for a promotion.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAsset>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsAttach(id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string): Promise<Models.CampaignAsset>;
    campaignsCampaignsAttach(
        paramsOrFirst: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (AssetApp)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CampaignAsset> {
        let params: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                adCampaignLinkId: rest[0] as string,
                assetApp: rest[1] as AssetApp,
                assetEntity: rest[2] as string,
                assetId: rest[3] as string,
                formId: rest[4] as string,
                journeyId: rest[5] as string,
                label: rest[6] as string,
                libraryItemId: rest[7] as string,
                mailingId: rest[8] as string,
                pageId: rest[9] as string,
                promotionId: rest[10] as string,
                idempotencyKey: rest[11] as string            
            };
        }
        
        const id = params.id;
        const adCampaignLinkId = params.adCampaignLinkId;
        const assetApp = params.assetApp;
        const assetEntity = params.assetEntity;
        const assetId = params.assetId;
        const formId = params.formId;
        const journeyId = params.journeyId;
        const label = params.label;
        const libraryItemId = params.libraryItemId;
        const mailingId = params.mailingId;
        const pageId = params.pageId;
        const promotionId = params.promotionId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}/attach'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof adCampaignLinkId !== 'undefined') {
            apiPayload['ad_campaign_link_id'] = adCampaignLinkId;
        }
        if (typeof assetApp !== 'undefined') {
            apiPayload['asset_app'] = assetApp;
        }
        if (typeof assetEntity !== 'undefined') {
            apiPayload['asset_entity'] = assetEntity;
        }
        if (typeof assetId !== 'undefined') {
            apiPayload['asset_id'] = assetId;
        }
        if (typeof formId !== 'undefined') {
            apiPayload['form_id'] = formId;
        }
        if (typeof journeyId !== 'undefined') {
            apiPayload['journey_id'] = journeyId;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof libraryItemId !== 'undefined') {
            apiPayload['library_item_id'] = libraryItemId;
        }
        if (typeof mailingId !== 'undefined') {
            apiPayload['mailing_id'] = mailingId;
        }
        if (typeof pageId !== 'undefined') {
            apiPayload['page_id'] = pageId;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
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
     * Reads promotions, mailings, journeys and forms filtered by `campaign_ref` and makes the asset rows follow them: an asset that names this campaign gets a row (moved here from another campaign if needed), a row whose asset no longer names it is released. Pages and ad campaigns are untouched. Idempotent; the hourly `sweep-attribution` run does the same for every campaign that is not archived. An app that did not answer is `false` in `sources` and changes nothing.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignCollectResult>}
     */
    campaignsCampaignsCollect(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.CampaignCollectResult>;
    /**
     * Reads promotions, mailings, journeys and forms filtered by `campaign_ref` and makes the asset rows follow them: an asset that names this campaign gets a row (moved here from another campaign if needed), a row whose asset no longer names it is released. Pages and ad campaigns are untouched. Idempotent; the hourly `sweep-attribution` run does the same for every campaign that is not archived. An app that did not answer is `false` in `sources` and changes nothing.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignCollectResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsCollect(id: string, data: object, idempotencyKey?: string): Promise<Models.CampaignCollectResult>;
    campaignsCampaignsCollect(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.CampaignCollectResult> {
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

        const apiPath = '/v1/campaigns/campaigns/{id}/collect'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Clears the campaign_ref on the asset, if it still names this campaign, and removes the asset row.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.adCampaignLinkId - Shorthand for an ad campaign link of the ads app.
     * @param {AssetApp} params.assetApp - The app that owns the asset.
     * @param {string} params.assetEntity - The kind of record in that app. Defaults per app: promotions, mailings, journeys, forms, pages, ad_campaign_links.
     * @param {string} params.assetId - The asset id in its own app.
     * @param {string} params.formId - Shorthand for a form.
     * @param {string} params.journeyId - Shorthand for an automation.
     * @param {string} params.label - What to call the asset here. Defaults to its own name.
     * @param {string} params.libraryItemId - Shorthand for a page library item, such as a pop-up.
     * @param {string} params.mailingId - Shorthand for a marketing mail.
     * @param {string} params.pageId - Shorthand for a page.
     * @param {string} params.promotionId - Shorthand for a promotion.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAssetDetached>}
     */
    campaignsCampaignsDetach(params: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string }): Promise<Models.CampaignAssetDetached>;
    /**
     * Clears the campaign_ref on the asset, if it still names this campaign, and removes the asset row.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} adCampaignLinkId - Shorthand for an ad campaign link of the ads app.
     * @param {AssetApp} assetApp - The app that owns the asset.
     * @param {string} assetEntity - The kind of record in that app. Defaults per app: promotions, mailings, journeys, forms, pages, ad_campaign_links.
     * @param {string} assetId - The asset id in its own app.
     * @param {string} formId - Shorthand for a form.
     * @param {string} journeyId - Shorthand for an automation.
     * @param {string} label - What to call the asset here. Defaults to its own name.
     * @param {string} libraryItemId - Shorthand for a page library item, such as a pop-up.
     * @param {string} mailingId - Shorthand for a marketing mail.
     * @param {string} pageId - Shorthand for a page.
     * @param {string} promotionId - Shorthand for a promotion.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignAssetDetached>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsDetach(id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string): Promise<Models.CampaignAssetDetached>;
    campaignsCampaignsDetach(
        paramsOrFirst: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (AssetApp)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CampaignAssetDetached> {
        let params: { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, adCampaignLinkId?: string, assetApp?: AssetApp, assetEntity?: string, assetId?: string, formId?: string, journeyId?: string, label?: string, libraryItemId?: string, mailingId?: string, pageId?: string, promotionId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                adCampaignLinkId: rest[0] as string,
                assetApp: rest[1] as AssetApp,
                assetEntity: rest[2] as string,
                assetId: rest[3] as string,
                formId: rest[4] as string,
                journeyId: rest[5] as string,
                label: rest[6] as string,
                libraryItemId: rest[7] as string,
                mailingId: rest[8] as string,
                pageId: rest[9] as string,
                promotionId: rest[10] as string,
                idempotencyKey: rest[11] as string            
            };
        }
        
        const id = params.id;
        const adCampaignLinkId = params.adCampaignLinkId;
        const assetApp = params.assetApp;
        const assetEntity = params.assetEntity;
        const assetId = params.assetId;
        const formId = params.formId;
        const journeyId = params.journeyId;
        const label = params.label;
        const libraryItemId = params.libraryItemId;
        const mailingId = params.mailingId;
        const pageId = params.pageId;
        const promotionId = params.promotionId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}/detach'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof adCampaignLinkId !== 'undefined') {
            apiPayload['ad_campaign_link_id'] = adCampaignLinkId;
        }
        if (typeof assetApp !== 'undefined') {
            apiPayload['asset_app'] = assetApp;
        }
        if (typeof assetEntity !== 'undefined') {
            apiPayload['asset_entity'] = assetEntity;
        }
        if (typeof assetId !== 'undefined') {
            apiPayload['asset_id'] = assetId;
        }
        if (typeof formId !== 'undefined') {
            apiPayload['form_id'] = formId;
        }
        if (typeof journeyId !== 'undefined') {
            apiPayload['journey_id'] = journeyId;
        }
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof libraryItemId !== 'undefined') {
            apiPayload['library_item_id'] = libraryItemId;
        }
        if (typeof mailingId !== 'undefined') {
            apiPayload['mailing_id'] = mailingId;
        }
        if (typeof pageId !== 'undefined') {
            apiPayload['page_id'] = pageId;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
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
     * Adds utm_source (default from the settings), utm_medium, utm_campaign and optionally utm_content and utm_term to a URL, replacing UTM values it already carried. A campaign without a UTM value gets its code slug the first time.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.medium - The channel the link travels in, e.g. email, social, print.
     * @param {string} params.url - The absolute http(s) address to tag.
     * @param {string} params.content - Tells two links of one campaign apart.
     * @param {string} params.source - Overrides the default source.
     * @param {string} params.term - A paid search term.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignLink>}
     */
    campaignsCampaignsLinks(params: { id: string, medium: string, url: string, content?: string, source?: string, term?: string, idempotencyKey?: string }): Promise<Models.CampaignLink>;
    /**
     * Adds utm_source (default from the settings), utm_medium, utm_campaign and optionally utm_content and utm_term to a URL, replacing UTM values it already carried. A campaign without a UTM value gets its code slug the first time.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} medium - The channel the link travels in, e.g. email, social, print.
     * @param {string} url - The absolute http(s) address to tag.
     * @param {string} content - Tells two links of one campaign apart.
     * @param {string} source - Overrides the default source.
     * @param {string} term - A paid search term.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignLink>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsLinks(id: string, medium: string, url: string, content?: string, source?: string, term?: string, idempotencyKey?: string): Promise<Models.CampaignLink>;
    campaignsCampaignsLinks(
        paramsOrFirst: { id: string, medium: string, url: string, content?: string, source?: string, term?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CampaignLink> {
        let params: { id: string, medium: string, url: string, content?: string, source?: string, term?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, medium: string, url: string, content?: string, source?: string, term?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                medium: rest[0] as string,
                url: rest[1] as string,
                content: rest[2] as string,
                source: rest[3] as string,
                term: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const id = params.id;
        const medium = params.medium;
        const url = params.url;
        const content = params.content;
        const source = params.source;
        const term = params.term;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof medium === 'undefined') {
            throw new RevenexxException('Missing required parameter: "medium"');
        }
        if (typeof url === 'undefined') {
            throw new RevenexxException('Missing required parameter: "url"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}/links'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof medium !== 'undefined') {
            apiPayload['medium'] = medium;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof term !== 'undefined') {
            apiPayload['term'] = term;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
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
     * Revenue and orders under the chosen model (first touch, last touch, linear or time decay; the campaign own model, else the tenant default), returns netted out; the same under every model in `by_model`; redemptions, clicks, impressions, subscriptions and leads; goal progress; budget planned and spent with return on ad spend; the same figures per attached asset, a form with its submissions and a page with its views instead of revenue (`metric`, `count`), listed after the revenue ranking. `results`, `goal_rows`, `budget_rows` and `asset_rows` carry the same figures as rows of label and value, worded and formatted in the caller language (Accept-Language; German unless English is asked for); `days` carries clicks, redemptions, sign-ups and credited orders per day.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {CampaignsCampaignsPerformanceModel} params.model - Attribution model. Defaults to the campaign own model, else the tenant setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignPerformance>}
     */
    campaignsCampaignsPerformance(params: { id: string, model?: CampaignsCampaignsPerformanceModel }): Promise<Models.CampaignPerformance>;
    /**
     * Revenue and orders under the chosen model (first touch, last touch, linear or time decay; the campaign own model, else the tenant default), returns netted out; the same under every model in `by_model`; redemptions, clicks, impressions, subscriptions and leads; goal progress; budget planned and spent with return on ad spend; the same figures per attached asset, a form with its submissions and a page with its views instead of revenue (`metric`, `count`), listed after the revenue ranking. `results`, `goal_rows`, `budget_rows` and `asset_rows` carry the same figures as rows of label and value, worded and formatted in the caller language (Accept-Language; German unless English is asked for); `days` carries clicks, redemptions, sign-ups and credited orders per day.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {CampaignsCampaignsPerformanceModel} model - Attribution model. Defaults to the campaign own model, else the tenant setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignPerformance>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsPerformance(id: string, model?: CampaignsCampaignsPerformanceModel): Promise<Models.CampaignPerformance>;
    campaignsCampaignsPerformance(
        paramsOrFirst: { id: string, model?: CampaignsCampaignsPerformanceModel } | string,
        ...rest: [(CampaignsCampaignsPerformanceModel)?]    
    ): Promise<Models.CampaignPerformance> {
        let params: { id: string, model?: CampaignsCampaignsPerformanceModel };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, model?: CampaignsCampaignsPerformanceModel };
        } else {
            params = {
                id: paramsOrFirst as string,
                model: rest[0] as CampaignsCampaignsPerformanceModel            
            };
        }
        
        const id = params.id;
        const model = params.model;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}/performance'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "model", model);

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
     * Clears the trash marks on the campaign. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    campaignsCampaignsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult>;
    /**
     * Clears the trash marks on the campaign. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsRestore(id: string, idempotencyKey?: string): Promise<Models.TrashRestoreResult>;
    campaignsCampaignsRestore(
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

        const apiPath = '/v1/campaigns/campaigns/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Revenue with goal progress and pace (`on_track`, `behind`; `reached`, `missed` once ended), compared with the campaign named in `compare_campaign_id`, else the latest one that ended before this one started — over the same number of days while this one runs, as a whole afterwards. Orders and the average order. Revenue per euro of budget, with how much of the spend the ads app booked. `channels` is what brought the most: each attached mail, automation and promotion, the ad campaigns together with their costs and what came back per euro, and revenue through links and the shop, the most revenue first; after them each attached form with its submissions and each page with its views (`metric`, `count`), outside the revenue ranking — never as 0 €. `view` names the way revenue is counted in one plain sentence, with the other ways and their revenue. Before the start `started` is false and the rows are empty. `headline_rows`, `channel_rows` and `view_rows` carry the same as rows worded in the caller language.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {CampaignsCampaignsPerformanceModel} params.model - The way revenue is counted. Defaults to the campaign own, else the tenant setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignResults>}
     */
    campaignsCampaignsResults(params: { id: string, model?: CampaignsCampaignsPerformanceModel }): Promise<Models.CampaignResults>;
    /**
     * Revenue with goal progress and pace (`on_track`, `behind`; `reached`, `missed` once ended), compared with the campaign named in `compare_campaign_id`, else the latest one that ended before this one started — over the same number of days while this one runs, as a whole afterwards. Orders and the average order. Revenue per euro of budget, with how much of the spend the ads app booked. `channels` is what brought the most: each attached mail, automation and promotion, the ad campaigns together with their costs and what came back per euro, and revenue through links and the shop, the most revenue first; after them each attached form with its submissions and each page with its views (`metric`, `count`), outside the revenue ranking — never as 0 €. `view` names the way revenue is counted in one plain sentence, with the other ways and their revenue. Before the start `started` is false and the rows are empty. `headline_rows`, `channel_rows` and `view_rows` carry the same as rows worded in the caller language.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {CampaignsCampaignsPerformanceModel} model - The way revenue is counted. Defaults to the campaign own, else the tenant setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignResults>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsResults(id: string, model?: CampaignsCampaignsPerformanceModel): Promise<Models.CampaignResults>;
    campaignsCampaignsResults(
        paramsOrFirst: { id: string, model?: CampaignsCampaignsPerformanceModel } | string,
        ...rest: [(CampaignsCampaignsPerformanceModel)?]    
    ): Promise<Models.CampaignResults> {
        let params: { id: string, model?: CampaignsCampaignsPerformanceModel };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, model?: CampaignsCampaignsPerformanceModel };
        } else {
            params = {
                id: paramsOrFirst as string,
                model: rest[0] as CampaignsCampaignsPerformanceModel            
            };
        }
        
        const id = params.id;
        const model = params.model;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/campaigns/{id}/results'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "model", model);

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
     * The campaign as a workspace. `steps` are goal, audience, channels, schedule and result, each `done`, `current` (the first with a gap), `open`, `blocked` (nobody reachable, an app did not answer, a missed start) or `pending` (the result before the start) with a value, a hint and the tab it opens; `next` is the next step with one button, `ready` and `items` the readiness check. `open_points` lists every gap in step order, `next_step` is the first, `can_start` says there is none. `audience` is the reach of the campaign audiences: the union of their members without duplicates, `reachable` counting only members the audiences app marks as allowed to receive marketing; `null` when the audiences app did not answer, `exact: false` when one audience was too large to read whole. `channels` lists every mail, automation, promotion and form that names the campaign in its own app (attached here or not), every page attached here and every ad campaign the ads app maps to it, each with its date and a state (`ready`, `open`, `running`, `done`, `unknown`); a draft mail is judged by the mailings app own check (at most ten per read). Ad rows carry the spend the ads app booked. `prefill` is what a channel created from the campaign starts with. `step_rows`, `open_rows`, `audience_rows` and `channel_rows` carry the same as rows worded in the caller language (Accept-Language; German unless English is asked for). Writes nothing.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignWorkspace>}
     */
    campaignsCampaignsWorkspace(params: { id: string }): Promise<Models.CampaignWorkspace>;
    /**
     * The campaign as a workspace. `steps` are goal, audience, channels, schedule and result, each `done`, `current` (the first with a gap), `open`, `blocked` (nobody reachable, an app did not answer, a missed start) or `pending` (the result before the start) with a value, a hint and the tab it opens; `next` is the next step with one button, `ready` and `items` the readiness check. `open_points` lists every gap in step order, `next_step` is the first, `can_start` says there is none. `audience` is the reach of the campaign audiences: the union of their members without duplicates, `reachable` counting only members the audiences app marks as allowed to receive marketing; `null` when the audiences app did not answer, `exact: false` when one audience was too large to read whole. `channels` lists every mail, automation, promotion and form that names the campaign in its own app (attached here or not), every page attached here and every ad campaign the ads app maps to it, each with its date and a state (`ready`, `open`, `running`, `done`, `unknown`); a draft mail is judged by the mailings app own check (at most ten per read). Ad rows carry the spend the ads app booked. `prefill` is what a channel created from the campaign starts with. `step_rows`, `open_rows`, `audience_rows` and `channel_rows` carry the same as rows worded in the caller language (Accept-Language; German unless English is asked for). Writes nothing.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignWorkspace>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsWorkspace(id: string): Promise<Models.CampaignWorkspace>;
    campaignsCampaignsWorkspace(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CampaignWorkspace> {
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

        const apiPath = '/v1/campaigns/campaigns/{id}/workspace'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Cockpit marketing start page „Was steht an?“: the campaigns running now (with how many start in the window) and those that ended this month (with how many reached their goal) as KPIs; a draft whose window has opened and tasks past their due date as attention; campaign starts and ends and due tasks in the window as upcoming. States are read against now. Archived and trashed campaigns are left out. Plain strings in the language of `lang` or Accept-Language.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise (de unless en).
     * @param {string} params.from - Start of the start page window; today by default.
     * @param {string} params.to - End of the start page window, the whole day; 14 days after today by default.
     * @param {string} params.market - Only campaigns in this market, or in no market.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSummary>}
     */
    campaignsCampaignsSummary(params?: { lang?: Lang, from?: string, to?: string, market?: string }): Promise<Models.CampaignSummary>;
    /**
     * For the Cockpit marketing start page „Was steht an?“: the campaigns running now (with how many start in the window) and those that ended this month (with how many reached their goal) as KPIs; a draft whose window has opened and tasks past their due date as attention; campaign starts and ends and due tasks in the window as upcoming. States are read against now. Archived and trashed campaigns are left out. Plain strings in the language of `lang` or Accept-Language.
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise (de unless en).
     * @param {string} from - Start of the start page window; today by default.
     * @param {string} to - End of the start page window, the whole day; 14 days after today by default.
     * @param {string} market - Only campaigns in this market, or in no market.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCampaignsSummary(lang?: Lang, from?: string, to?: string, market?: string): Promise<Models.CampaignSummary>;
    campaignsCampaignsSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string, market?: string } | Lang,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.CampaignSummary> {
        let params: { lang?: Lang, from?: string, to?: string, market?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lang' in paramsOrFirst || 'from' in paramsOrFirst || 'to' in paramsOrFirst || 'market' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lang?: Lang, from?: string, to?: string, market?: string };
        } else {
            params = {
                lang: paramsOrFirst as Lang,
                from: rest[0] as string,
                to: rest[1] as string,
                market: rest[2] as string            
            };
        }
        
        const lang = params.lang;
        const from = params.from;
        const to = params.to;
        const market = params.market;


        const apiPath = '/v1/campaigns/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);
        Client.appendQuery(uri, "market", market);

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
