import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PipelineOpportunitiesListOrder } from '../enums/pipeline-opportunities-list-order';
import { PipelineOpportunitiesListStatus } from '../enums/pipeline-opportunities-list-status';
import { PipelineOpportunitiesListQueue } from '../enums/pipeline-opportunities-list-queue';

export class PipelineOpportunities {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The opportunities the caller reaches: a sales user those they own and those of customers in the scope of their read right; a Cockpit user all. Queues: open, closing_this_month, overdue, stuck, needs_attention, unassigned, owner_inactive, won, lost, trash (trash needs the delete right).
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {PipelineOpportunitiesListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.pipelineId - Only this pipeline.
     * @param {string} params.stageId - Only this stage.
     * @param {PipelineOpportunitiesListStatus} params.status - Only this status.
     * @param {string} params.owner - Only this owner.
     * @param {string} params.organizationId - Only this customer.
     * @param {string} params.contactId - Only this person.
     * @param {PipelineOpportunitiesListQueue} params.queue - A queue.
     * @param {string} params.closeFrom - Expected close on or after.
     * @param {string} params.closeTo - Expected close on or before.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpportunityList>}
     */
    pipelineOpportunitiesList(params?: { limit?: number, offset?: number, order?: PipelineOpportunitiesListOrder, pipelineId?: string, stageId?: string, status?: PipelineOpportunitiesListStatus, owner?: string, organizationId?: string, contactId?: string, queue?: PipelineOpportunitiesListQueue, closeFrom?: string, closeTo?: string }): Promise<Models.OpportunityList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'pipelineId', 'stageId', 'status', 'owner', 'organizationId', 'contactId', 'queue', 'closeFrom', 'closeTo']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const pipelineId = params?.pipelineId;
        const stageId = params?.stageId;
        const status = params?.status;
        const owner = params?.owner;
        const organizationId = params?.organizationId;
        const contactId = params?.contactId;
        const queue = params?.queue;
        const closeFrom = params?.closeFrom;
        const closeTo = params?.closeTo;


        const apiPath = '/v1/pipeline/opportunities';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "pipeline_id", pipelineId);
        Client.appendQuery(uri, "stage_id", stageId);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "queue", queue);
        Client.appendQuery(uri, "close_from", closeFrom);
        Client.appendQuery(uri, "close_to", closeTo);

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
     * Creates an open opportunity for a customer in the caller's scope, or for a person. The caller owns it; naming another owner needs the assign right. The probability is the stage's. With client_id, a repeat by the same person answers the existing opportunity with 200. Files one line in the customer's timeline and moves the person's funnel stage to opportunity, never backwards.
     *
     * @param {string} params.title - What might be sold.
     * @param {string} params.clientId - A UUID the device made.
     * @param {string} params.contactId - The person; their customer is taken when none is named.
     * @param {string} params.currency - ISO 4217; default the pipeline's.
     * @param {number} params.estimate - The estimated value.
     * @param {string} params.expectedCloseOn - Expected close date.
     * @param {string} params.nextStep - The next step.
     * @param {string} params.organizationId - The customer; or name a person.
     * @param {string} params.owner - The owner; default the caller.
     * @param {string} params.ownerName - The owner's name.
     * @param {string} params.pipelineId - The pipeline; default the default pipeline.
     * @param {string} params.source - Where it came from, free text.
     * @param {string} params.stageId - An open stage of it; default its first.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesCreate(params: { title: string, clientId?: string, contactId?: string, currency?: string, estimate?: number, expectedCloseOn?: string, nextStep?: string, organizationId?: string, owner?: string, ownerName?: string, pipelineId?: string, source?: string, stageId?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['title', 'clientId', 'contactId', 'currency', 'estimate', 'expectedCloseOn', 'nextStep', 'organizationId', 'owner', 'ownerName', 'pipelineId', 'source', 'stageId', 'idempotencyKey']);
        const title = params?.title;
        const clientId = params?.clientId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const estimate = params?.estimate;
        const expectedCloseOn = params?.expectedCloseOn;
        const nextStep = params?.nextStep;
        const organizationId = params?.organizationId;
        const owner = params?.owner;
        const ownerName = params?.ownerName;
        const pipelineId = params?.pipelineId;
        const source = params?.source;
        const stageId = params?.stageId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/pipeline/opportunities';
        const apiPayload: Payload = {};
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof estimate !== 'undefined') {
            apiPayload['estimate'] = estimate;
        }
        if (typeof expectedCloseOn !== 'undefined') {
            apiPayload['expected_close_on'] = expectedCloseOn;
        }
        if (typeof nextStep !== 'undefined') {
            apiPayload['next_step'] = nextStep;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        if (typeof ownerName !== 'undefined') {
            apiPayload['owner_name'] = ownerName;
        }
        if (typeof pipelineId !== 'undefined') {
            apiPayload['pipeline_id'] = pipelineId;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * Moves it to the trash: it leaves every list, board and figure, and can be restored.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One opportunity in reach with its interests and linked quotes; outside the scope it does not exist (404).
     *
     * @param {string} params.id - The opportunity.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpportunityDetail>}
     */
    pipelineOpportunitiesGet(params: { id: string }): Promise<Models.OpportunityDetail> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the title, estimate, currency, expected close date, next step or source, based on a version. A won or lost opportunity changes only its next step. The probability, the owner and the stage change elsewhere.
     *
     * @param {string} params.id - The opportunity.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.contactId - The person; their customer is taken when none is named.
     * @param {string} params.currency - ISO 4217; default the pipeline's.
     * @param {number} params.estimate - The estimated value.
     * @param {string} params.expectedCloseOn - Expected close date.
     * @param {string} params.nextStep - The next step.
     * @param {string} params.organizationId - The customer; or name a person.
     * @param {string} params.pipelineId - The pipeline; default the default pipeline.
     * @param {string} params.source - Where it came from, free text.
     * @param {string} params.stageId - An open stage of it; default its first.
     * @param {string} params.title - What might be sold.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesUpdate(params: { id: string, baseVersion?: number, contactId?: string, currency?: string, estimate?: number, expectedCloseOn?: string, nextStep?: string, organizationId?: string, pipelineId?: string, source?: string, stageId?: string, title?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'baseVersion', 'contactId', 'currency', 'estimate', 'expectedCloseOn', 'nextStep', 'organizationId', 'pipelineId', 'source', 'stageId', 'title', 'idempotencyKey']);
        const id = params?.id;
        const baseVersion = params?.baseVersion;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const estimate = params?.estimate;
        const expectedCloseOn = params?.expectedCloseOn;
        const nextStep = params?.nextStep;
        const organizationId = params?.organizationId;
        const pipelineId = params?.pipelineId;
        const source = params?.source;
        const stageId = params?.stageId;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof estimate !== 'undefined') {
            apiPayload['estimate'] = estimate;
        }
        if (typeof expectedCloseOn !== 'undefined') {
            apiPayload['expected_close_on'] = expectedCloseOn;
        }
        if (typeof nextStep !== 'undefined') {
            apiPayload['next_step'] = nextStep;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof pipelineId !== 'undefined') {
            apiPayload['pipeline_id'] = pipelineId;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * Sets the owner (or null for nobody), takes it out of the queue owner inactive and tells the new owner when somebody else gave it. Publishes opportunity.owner_changed.
     *
     * @param {string} params.id - The opportunity.
     * @param {string | null} params.owner - The new owner.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.ownerName - Their name.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesAssign(params: { id: string, owner: string | null, baseVersion?: number, ownerName?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'owner', 'baseVersion', 'ownerName', 'idempotencyKey']);
        const id = params?.id;
        const owner = params?.owner;
        const baseVersion = params?.baseVersion;
        const ownerName = params?.ownerName;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof owner === 'undefined') {
            throw new RevenexxException('Missing required parameter: "owner"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/assign'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        if (typeof ownerName !== 'undefined') {
            apiPayload['owner_name'] = ownerName;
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
     * Every stage entered, in time order: from, to, when, who or automation, why, the value, currency and probability at entry, and the days in the stage.
     *
     * @param {string} params.id - The opportunity.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StageHistory>}
     */
    pipelineOpportunitiesHistory(params: { id: string }): Promise<Models.StageHistory> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/history'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The unpriced list of products or categories with a quantity, and the opportunity's version to save it against.
     *
     * @param {string} params.id - The opportunity.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Interests>}
     */
    pipelineOpportunitiesInterests(params: { id: string }): Promise<Models.Interests> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/interests'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Replaces the list (at most 100): each names a product or a category with a positive quantity, never a price. The list never changes the value.
     *
     * @param {string} params.id - The opportunity.
     * @param {Models.InterestIn[]} params.items - The whole list.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpportunityDetail>}
     */
    pipelineOpportunitiesInterestsSave(params: { id: string, items: Models.InterestIn[], baseVersion?: number, idempotencyKey?: string }): Promise<Models.OpportunityDetail> {
        Client.onlyParams(arguments, ['id', 'items', 'baseVersion', 'idempotencyKey']);
        const id = params?.id;
        const items = params?.items;
        const baseVersion = params?.baseVersion;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/interests'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"categoryRef":{"wire":"category_ref","children":null},"productRef":{"wire":"product_ref","children":null}});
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
     * Puts it in its pipeline's lost stage with a reason from the list (required while the tenant asks for one) and a note. A lost one is answered unchanged.
     *
     * @param {string} params.id - The opportunity.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.lostNote - A note.
     * @param {string} params.lostReason - A code of the loss reasons.
     * @param {string} params.stageId - The target stage.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesLose(params: { id: string, baseVersion?: number, lostNote?: string, lostReason?: string, stageId?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'baseVersion', 'lostNote', 'lostReason', 'stageId', 'idempotencyKey']);
        const id = params?.id;
        const baseVersion = params?.baseVersion;
        const lostNote = params?.lostNote;
        const lostReason = params?.lostReason;
        const stageId = params?.stageId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/lose'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof lostNote !== 'undefined') {
            apiPayload['lost_note'] = lostNote;
        }
        if (typeof lostReason !== 'undefined') {
            apiPayload['lost_reason'] = lostReason;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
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
     * Moves an open opportunity between open stages, forward or back, also into another pipeline (cause pipeline_changed). A move never closes: won and lost go through win and lose. A move to the stage it stands in changes nothing.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.stageId - The target stage.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesMove(params: { id: string, stageId: string, baseVersion?: number, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'stageId', 'baseVersion', 'idempotencyKey']);
        const id = params?.id;
        const stageId = params?.stageId;
        const baseVersion = params?.baseVersion;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof stageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "stageId"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/move'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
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
     * The linked quotes with their number, status, total under the pipeline's value basis, currency, validity and which is primary.
     *
     * @param {string} params.id - The opportunity.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkedQuotes>}
     */
    pipelineOpportunitiesQuotes(params: { id: string }): Promise<Models.LinkedQuotes> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/quotes'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Links a quote of the same customer (or, for a person alone, the same person) that the caller can read. A quote belongs to at most one opportunity. The first link is primary. Clears the flag quote_ended.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.quoteId - The quote.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesQuoteLink(params: { id: string, quoteId: string, baseVersion?: number, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'quoteId', 'baseVersion', 'idempotencyKey']);
        const id = params?.id;
        const quoteId = params?.quoteId;
        const baseVersion = params?.baseVersion;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof quoteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quoteId"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/quotes'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof quoteId !== 'undefined') {
            apiPayload['quote_id'] = quoteId;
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
     * Removes the link. Unlinking the primary quote makes the most recently sent open one primary; with no quote left the value is the estimate.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.quoteId - The quote.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesQuoteUnlink(params: { id: string, quoteId: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'quoteId', 'idempotencyKey']);
        const id = params?.id;
        const quoteId = params?.quoteId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof quoteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quoteId"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/quotes/{quote_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{quote_id}', encodeURIComponent(Client.simpleValue(quoteId)));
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
     * Makes the linked quote primary; the value follows it.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.quoteId - The quote.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesQuotePrimary(params: { id: string, quoteId: string, baseVersion?: number, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'quoteId', 'baseVersion', 'idempotencyKey']);
        const id = params?.id;
        const quoteId = params?.quoteId;
        const baseVersion = params?.baseVersion;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof quoteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quoteId"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/quotes/{quote_id}/primary'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{quote_id}', encodeURIComponent(Client.simpleValue(quoteId)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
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
     * Opens it again in the stage it was closed from, or in the open stage named. An open one is answered unchanged.
     *
     * @param {string} params.id - The opportunity.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.stageId - An open stage of its pipeline.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesReopen(params: { id: string, baseVersion?: number, stageId?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'baseVersion', 'stageId', 'idempotencyKey']);
        const id = params?.id;
        const baseVersion = params?.baseVersion;
        const stageId = params?.stageId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/reopen'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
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
     * Brings it back into its stage with its history, interests and linked quotes.
     *
     * @param {string} params.id - The opportunity.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpportunityDetail>}
     */
    pipelineOpportunitiesRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.OpportunityDetail> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Puts it in its pipeline's won stage, whatever the won rule, with the cause manual. A won one is answered unchanged. Files a timeline line, moves the person's funnel stage to customer, publishes opportunity.won.
     *
     * @param {string} params.id - The opportunity.
     * @param {number} params.baseVersion - The version this change was based on; an outdated one answers 409 version_conflict with the opportunity as it is. Without it the change applies to the opportunity as it is now.
     * @param {string} params.stageId - The target stage.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Opportunity>}
     */
    pipelineOpportunitiesWin(params: { id: string, baseVersion?: number, stageId?: string, idempotencyKey?: string }): Promise<Models.Opportunity> {
        Client.onlyParams(arguments, ['id', 'baseVersion', 'stageId', 'idempotencyKey']);
        const id = params?.id;
        const baseVersion = params?.baseVersion;
        const stageId = params?.stageId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/opportunities/{id}/win'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseVersion !== 'undefined') {
            apiPayload['base_version'] = baseVersion;
        }
        if (typeof stageId !== 'undefined') {
            apiPayload['stage_id'] = stageId;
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
