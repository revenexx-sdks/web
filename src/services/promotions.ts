import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PromotionBundleWriteAllocation } from '../enums/promotion-bundle-write-allocation';
import { PromotionBundlePatchAllocation } from '../enums/promotion-bundle-patch-allocation';
import { PromotionConditionWriteKind } from '../enums/promotion-condition-write-kind';
import { PromotionConditionWriteMatchMode } from '../enums/promotion-condition-write-match-mode';
import { ConditionValidateRequestKind } from '../enums/condition-validate-request-kind';
import { ConditionValidateRequestMatchMode } from '../enums/condition-validate-request-match-mode';
import { PromotionConditionPatchKind } from '../enums/promotion-condition-patch-kind';
import { PromotionConditionPatchMatchMode } from '../enums/promotion-condition-patch-match-mode';
import { PromotionEffectWriteKind } from '../enums/promotion-effect-write-kind';
import { PromotionEffectWriteTargetScope } from '../enums/promotion-effect-write-target-scope';
import { PromotionEffectWriteUnitChoice } from '../enums/promotion-effect-write-unit-choice';
import { PromotionEffectWriteValueType } from '../enums/promotion-effect-write-value-type';
import { PromotionEffectPatchKind } from '../enums/promotion-effect-patch-kind';
import { PromotionEffectPatchTargetScope } from '../enums/promotion-effect-patch-target-scope';
import { PromotionEffectPatchUnitChoice } from '../enums/promotion-effect-patch-unit-choice';
import { PromotionEffectPatchValueType } from '../enums/promotion-effect-patch-value-type';
import { StackingGroupWriteMode } from '../enums/stacking-group-write-mode';
import { StackingGroupPatchMode } from '../enums/stacking-group-patch-mode';
import { Trashed } from '../enums/trashed';
import { PromotionWriteConditionMatch } from '../enums/promotion-write-condition-match';
import { PromotionWriteReach } from '../enums/promotion-write-reach';
import { PromotionWriteRecurrenceKind } from '../enums/promotion-write-recurrence-kind';
import { PromotionWriteReturnBehaviour } from '../enums/promotion-write-return-behaviour';
import { PromotionWriteStatus } from '../enums/promotion-write-status';
import { PromotionPatchConditionMatch } from '../enums/promotion-patch-condition-match';
import { PromotionPatchReach } from '../enums/promotion-patch-reach';
import { PromotionPatchRecurrenceKind } from '../enums/promotion-patch-recurrence-kind';
import { PromotionPatchReturnBehaviour } from '../enums/promotion-patch-return-behaviour';
import { PromotionPatchStatus } from '../enums/promotion-patch-status';
import { PromotionCopyRequestParts } from '../enums/promotion-copy-request-parts';
import { PromotionEndRequestWhen } from '../enums/promotion-end-request-when';
import { Lang } from '../enums/lang';

export class Promotions {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The offers that count items rather than money: buy three pay two, the cheapest of any four free, a packet of coffee with every machine. A bundle forms from the units a cart holds and repeats up to a cap.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.unitsRequired - Keep only rows whose `units_required` equals this.
     * @param {string} params.maxPerCart - Keep only rows whose `max_per_cart` equals this.
     * @param {string} params.allocation - Keep only rows whose `allocation` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PromotionBundle[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsBundlesList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, name?: string, unitsRequired?: string, maxPerCart?: string, allocation?: string }): Promise<{ items?: Models.PromotionBundle[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'promotionId', 'name', 'unitsRequired', 'maxPerCart', 'allocation']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const promotionId = params?.promotionId;
        const name = params?.name;
        const unitsRequired = params?.unitsRequired;
        const maxPerCart = params?.maxPerCart;
        const allocation = params?.allocation;


        const apiPath = '/v1/promotions/bundles';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "units_required", unitsRequired);
        Client.appendQuery(uri, "max_per_cart", maxPerCart);
        Client.appendQuery(uri, "allocation", allocation);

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
     * Adds a bundle to a promotion. It discounts through an effect of kind `bundle` that names it. `units_required` is 2 unless the body says otherwise. A `promotion_id` that names no promotion is refused with 400 `foreign_key_violation`.
     *
     * @param {string} params.name - What the bundle is called, and what every discount it produces is attributed to.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {PromotionBundleWriteAllocation} params.allocation - How the units that form a bundle are picked: `best_for_buyer` ranks them by price so whichever unit the effect discounts is worth as much as the cart permits, `cart_order` takes the first it finds. Empty follows the tenant default.
     * @param {number} params.maxPerCart - How often the bundle may repeat in one cart. Empty repeats as often as the cart allows.
     * @param {any} params.selectors - What counts towards the bundle, as a list of `{match, quantity}` — which is what expresses "one machine and one packet of coffee" rather than two units of anything.
     * @param {number} params.unitsRequired - How many units make one bundle, when no selectors are stated.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionBundle>}
     */
    promotionsBundlesCreate(params: { name: string, promotionId: string, allocation?: PromotionBundleWriteAllocation, maxPerCart?: number, selectors?: any, unitsRequired?: number, idempotencyKey?: string }): Promise<Models.PromotionBundle> {
        Client.onlyParams(arguments, ['name', 'promotionId', 'allocation', 'maxPerCart', 'selectors', 'unitsRequired', 'idempotencyKey']);
        const name = params?.name;
        const promotionId = params?.promotionId;
        const allocation = params?.allocation;
        const maxPerCart = params?.maxPerCart;
        const selectors = params?.selectors;
        const unitsRequired = params?.unitsRequired;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof promotionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "promotionId"');
        }

        const apiPath = '/v1/promotions/bundles';
        const apiPayload: Payload = {};
        if (typeof allocation !== 'undefined') {
            apiPayload['allocation'] = allocation;
        }
        if (typeof maxPerCart !== 'undefined') {
            apiPayload['max_per_cart'] = maxPerCart;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof selectors !== 'undefined') {
            apiPayload['selectors'] = selectors;
        }
        if (typeof unitsRequired !== 'undefined') {
            apiPayload['units_required'] = unitsRequired;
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
     * Removes the bundle for good, together with the effects that name it. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    promotionsBundlesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/bundles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one bundle with its selectors and limits. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionBundle>}
     */
    promotionsBundlesGet(params: { id: string }): Promise<Models.PromotionBundle> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/bundles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names and leaves the rest as they are. An empty body is refused with 400 `empty_update`, and an unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {PromotionBundlePatchAllocation} params.allocation - How the units that form a bundle are picked: `best_for_buyer` ranks them by price so whichever unit the effect discounts is worth as much as the cart permits, `cart_order` takes the first it finds. Empty follows the tenant default.
     * @param {number} params.maxPerCart - How often the bundle may repeat in one cart. Empty repeats as often as the cart allows.
     * @param {string} params.name - What the bundle is called, and what every discount it produces is attributed to.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {any} params.selectors - What counts towards the bundle, as a list of `{match, quantity}` — which is what expresses "one machine and one packet of coffee" rather than two units of anything.
     * @param {number} params.unitsRequired - How many units make one bundle, when no selectors are stated.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionBundle>}
     */
    promotionsBundlesUpdate(params: { id: string, allocation?: PromotionBundlePatchAllocation, maxPerCart?: number, name?: string, promotionId?: string, selectors?: any, unitsRequired?: number, idempotencyKey?: string }): Promise<Models.PromotionBundle> {
        Client.onlyParams(arguments, ['id', 'allocation', 'maxPerCart', 'name', 'promotionId', 'selectors', 'unitsRequired', 'idempotencyKey']);
        const id = params?.id;
        const allocation = params?.allocation;
        const maxPerCart = params?.maxPerCart;
        const name = params?.name;
        const promotionId = params?.promotionId;
        const selectors = params?.selectors;
        const unitsRequired = params?.unitsRequired;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/bundles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof allocation !== 'undefined') {
            apiPayload['allocation'] = allocation;
        }
        if (typeof maxPerCart !== 'undefined') {
            apiPayload['max_per_cart'] = maxPerCart;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof selectors !== 'undefined') {
            apiPayload['selectors'] = selectors;
        }
        if (typeof unitsRequired !== 'undefined') {
            apiPayload['units_required'] = unitsRequired;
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
     * The tree that decides which purchases a promotion catches. A row is either a group, which says whether all or any of what it holds must hold, or a question, which asks one thing from a closed vocabulary. Read the assembled tree at GET /promotions/promotions/{id}/conditions.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.parentId - Keep only rows whose `parent_id` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.matchMode - Keep only rows whose `match_mode` equals this.
     * @param {string} params.negate - Keep only rows whose `negate` equals this.
     * @param {string} params.subject - Keep only rows whose `subject` equals this.
     * @param {string} params.comparison - Keep only rows whose `comparison` equals this.
     * @param {string} params.rightSubject - Keep only rows whose `right_subject` equals this.
     * @param {string} params.summary - Keep only rows whose `summary` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PromotionCondition[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsConditionsList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, comparison?: string, rightSubject?: string, summary?: string, position?: string }): Promise<{ items?: Models.PromotionCondition[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'promotionId', 'parentId', 'kind', 'matchMode', 'negate', 'subject', 'comparison', 'rightSubject', 'summary', 'position']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const promotionId = params?.promotionId;
        const parentId = params?.parentId;
        const kind = params?.kind;
        const matchMode = params?.matchMode;
        const negate = params?.negate;
        const subject = params?.subject;
        const comparison = params?.comparison;
        const rightSubject = params?.rightSubject;
        const summary = params?.summary;
        const position = params?.position;


        const apiPath = '/v1/promotions/conditions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "parent_id", parentId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "match_mode", matchMode);
        Client.appendQuery(uri, "negate", negate);
        Client.appendQuery(uri, "subject", subject);
        Client.appendQuery(uri, "comparison", comparison);
        Client.appendQuery(uri, "right_subject", rightSubject);
        Client.appendQuery(uri, "summary", summary);
        Client.appendQuery(uri, "position", position);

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
     * Adds a group or a question to the condition tree of a promotion and rewrites the summary texts. A question with an unknown `subject` or `comparison`, a `between` without both values, or a place deeper than the tenant allows is refused with 400. For `in` and `not_in` a comma, semicolon or line separated string is stored as a list, and numeric text for a number comparison is stored as a number. The `summary` fields are written by the app.
     *
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {number} params.addend - Added to the right-hand subject after the factor.
     * @param {any} params.compareValue - What the subject is compared against.
     * @param {any} params.compareValueTo - The upper end of a `between` comparison.
     * @param {string} params.comparison - How the subject is compared: eq, neq, gt, gte, lt, lte, between, in, not_in, is_true, is_false.
     * @param {number} params.factor - Multiplies the right-hand subject before the comparison.
     * @param {PromotionConditionWriteKind} params.kind - Whether this row is a `group` (which holds others) or a `question` (which asks one thing).
     * @param {PromotionConditionWriteMatchMode} params.matchMode - For a group: whether `all` of it must hold, or `any` of it.
     * @param {boolean} params.negate - Turns the row around. Excluding a range from an offer is how a merchant protects their margin.
     * @param {string} params.parentId - The group this row sits inside. Rows with no parent are the outermost level.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {string} params.rightSubject - Compare against another subject instead of a literal — "a fifth more than they usually spend", which no fixed threshold can express for a thousand buyers.
     * @param {string} params.subject - What a question asks about — one of a closed vocabulary. A subject accepted at write time and unrecognised at checkout is a promotion that silently never fires, so an unknown one is refused here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCondition>}
     */
    promotionsConditionsCreate(params: { promotionId: string, addend?: number, compareValue?: any, compareValueTo?: any, comparison?: string, factor?: number, kind?: PromotionConditionWriteKind, matchMode?: PromotionConditionWriteMatchMode, negate?: boolean, parentId?: string, position?: number, rightSubject?: string, subject?: string, idempotencyKey?: string }): Promise<Models.PromotionCondition> {
        Client.onlyParams(arguments, ['promotionId', 'addend', 'compareValue', 'compareValueTo', 'comparison', 'factor', 'kind', 'matchMode', 'negate', 'parentId', 'position', 'rightSubject', 'subject', 'idempotencyKey']);
        const promotionId = params?.promotionId;
        const addend = params?.addend;
        const compareValue = params?.compareValue;
        const compareValueTo = params?.compareValueTo;
        const comparison = params?.comparison;
        const factor = params?.factor;
        const kind = params?.kind;
        const matchMode = params?.matchMode;
        const negate = params?.negate;
        const parentId = params?.parentId;
        const position = params?.position;
        const rightSubject = params?.rightSubject;
        const subject = params?.subject;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof promotionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "promotionId"');
        }

        const apiPath = '/v1/promotions/conditions';
        const apiPayload: Payload = {};
        if (typeof addend !== 'undefined') {
            apiPayload['addend'] = addend;
        }
        if (typeof compareValue !== 'undefined') {
            apiPayload['compare_value'] = compareValue;
        }
        if (typeof compareValueTo !== 'undefined') {
            apiPayload['compare_value_to'] = compareValueTo;
        }
        if (typeof comparison !== 'undefined') {
            apiPayload['comparison'] = comparison;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof matchMode !== 'undefined') {
            apiPayload['match_mode'] = matchMode;
        }
        if (typeof negate !== 'undefined') {
            apiPayload['negate'] = negate;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof rightSubject !== 'undefined') {
            apiPayload['right_subject'] = rightSubject;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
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
     * What an editor calls while a merchant is still typing, so an unknown subject or a comparison that needs a second value is caught in the form rather than on save.
     *
     * @param {any} params.compareValue - What the subject is compared against.
     * @param {any} params.compareValueTo - The upper end of a `between` comparison.
     * @param {string} params.comparison - How the subject is compared: eq, neq, gt, gte, lt, lte, between, in, not_in, is_true, is_false.
     * @param {number} params.depth - The level the condition would sit at, 1 for the outermost. Deeper than the tenant allows is refused. Default 1.
     * @param {ConditionValidateRequestKind} params.kind - Whether this row is a `group` (which holds others) or a `question` (which asks one thing).
     * @param {ConditionValidateRequestMatchMode} params.matchMode - For a group: whether `all` of it must hold, or `any` of it.
     * @param {string} params.rightSubject - Compare against another subject instead of a literal — "a fifth more than they usually spend", which no fixed threshold can express for a thousand buyers.
     * @param {string} params.subject - What a question asks about — one of a closed vocabulary. A subject accepted at write time and unrecognised at checkout is a promotion that silently never fires, so an unknown one is refused here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConditionValidation>}
     */
    promotionsConditionsValidate(params?: { compareValue?: any, compareValueTo?: any, comparison?: string, depth?: number, kind?: ConditionValidateRequestKind, matchMode?: ConditionValidateRequestMatchMode, rightSubject?: string, subject?: string, idempotencyKey?: string }): Promise<Models.ConditionValidation> {
        Client.onlyParams(arguments, ['compareValue', 'compareValueTo', 'comparison', 'depth', 'kind', 'matchMode', 'rightSubject', 'subject', 'idempotencyKey']);
        const compareValue = params?.compareValue;
        const compareValueTo = params?.compareValueTo;
        const comparison = params?.comparison;
        const depth = params?.depth;
        const kind = params?.kind;
        const matchMode = params?.matchMode;
        const rightSubject = params?.rightSubject;
        const subject = params?.subject;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/promotions/conditions/validate';
        const apiPayload: Payload = {};
        if (typeof compareValue !== 'undefined') {
            apiPayload['compare_value'] = compareValue;
        }
        if (typeof compareValueTo !== 'undefined') {
            apiPayload['compare_value_to'] = compareValueTo;
        }
        if (typeof comparison !== 'undefined') {
            apiPayload['comparison'] = comparison;
        }
        if (typeof depth !== 'undefined') {
            apiPayload['depth'] = depth;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof matchMode !== 'undefined') {
            apiPayload['match_mode'] = matchMode;
        }
        if (typeof rightSubject !== 'undefined') {
            apiPayload['right_subject'] = rightSubject;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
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
     * Removes the condition for good. Deleting a group also deletes everything inside it. The summary texts of the promotion are written again. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedId>}
     */
    promotionsConditionsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedId> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/conditions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one row of a condition tree, either a group or a question, with its sentence in `summary`. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCondition>}
     */
    promotionsConditionsGet(params: { id: string }): Promise<Models.PromotionCondition> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/conditions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. The resulting row is checked and normalised as on create, and its sentence and the summary texts of the promotion are written again. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.addend - Added to the right-hand subject after the factor.
     * @param {any} params.compareValue - What the subject is compared against.
     * @param {any} params.compareValueTo - The upper end of a `between` comparison.
     * @param {string} params.comparison - How the subject is compared: eq, neq, gt, gte, lt, lte, between, in, not_in, is_true, is_false.
     * @param {number} params.factor - Multiplies the right-hand subject before the comparison.
     * @param {PromotionConditionPatchKind} params.kind - Whether this row is a `group` (which holds others) or a `question` (which asks one thing).
     * @param {PromotionConditionPatchMatchMode} params.matchMode - For a group: whether `all` of it must hold, or `any` of it.
     * @param {boolean} params.negate - Turns the row around. Excluding a range from an offer is how a merchant protects their margin.
     * @param {string} params.parentId - The group this row sits inside. Rows with no parent are the outermost level.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {string} params.rightSubject - Compare against another subject instead of a literal — "a fifth more than they usually spend", which no fixed threshold can express for a thousand buyers.
     * @param {string} params.subject - What a question asks about — one of a closed vocabulary. A subject accepted at write time and unrecognised at checkout is a promotion that silently never fires, so an unknown one is refused here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCondition>}
     */
    promotionsConditionsUpdate(params: { id: string, addend?: number, compareValue?: any, compareValueTo?: any, comparison?: string, factor?: number, kind?: PromotionConditionPatchKind, matchMode?: PromotionConditionPatchMatchMode, negate?: boolean, parentId?: string, position?: number, promotionId?: string, rightSubject?: string, subject?: string, idempotencyKey?: string }): Promise<Models.PromotionCondition> {
        Client.onlyParams(arguments, ['id', 'addend', 'compareValue', 'compareValueTo', 'comparison', 'factor', 'kind', 'matchMode', 'negate', 'parentId', 'position', 'promotionId', 'rightSubject', 'subject', 'idempotencyKey']);
        const id = params?.id;
        const addend = params?.addend;
        const compareValue = params?.compareValue;
        const compareValueTo = params?.compareValueTo;
        const comparison = params?.comparison;
        const factor = params?.factor;
        const kind = params?.kind;
        const matchMode = params?.matchMode;
        const negate = params?.negate;
        const parentId = params?.parentId;
        const position = params?.position;
        const promotionId = params?.promotionId;
        const rightSubject = params?.rightSubject;
        const subject = params?.subject;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/conditions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof addend !== 'undefined') {
            apiPayload['addend'] = addend;
        }
        if (typeof compareValue !== 'undefined') {
            apiPayload['compare_value'] = compareValue;
        }
        if (typeof compareValueTo !== 'undefined') {
            apiPayload['compare_value_to'] = compareValueTo;
        }
        if (typeof comparison !== 'undefined') {
            apiPayload['comparison'] = comparison;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof matchMode !== 'undefined') {
            apiPayload['match_mode'] = matchMode;
        }
        if (typeof negate !== 'undefined') {
            apiPayload['negate'] = negate;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof rightSubject !== 'undefined') {
            apiPayload['right_subject'] = rightSubject;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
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
     * Effects a tenant invents: unlock a download, extend a warranty, add a gift message. The engine validates the payload when the promotion is WRITTEN and hands it back verbatim when it applies — it never interprets one.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.shapeVersion - Keep only rows whose `shape_version` equals this.
     * @param {string} params.carriesAmount - Keep only rows whose `carries_amount` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CustomEffectType[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsCustomEffectTypesList(params?: { limit?: number, offset?: number, order?: string, id?: string, name?: string, shapeVersion?: string, carriesAmount?: string, active?: string }): Promise<{ items?: Models.CustomEffectType[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'name', 'shapeVersion', 'carriesAmount', 'active']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const name = params?.name;
        const shapeVersion = params?.shapeVersion;
        const carriesAmount = params?.carriesAmount;
        const active = params?.active;


        const apiPath = '/v1/promotions/custom-effect-types';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "shape_version", shapeVersion);
        Client.appendQuery(uri, "carries_amount", carriesAmount);
        Client.appendQuery(uri, "active", active);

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
     * Registers an effect type of the tenant with `shape_version` 1, active unless the body says otherwise. `name` is required, and a name already in use is refused with 409 `conflict`. In `payload_shape.properties` a plain string is stored as the description of that field.
     *
     * @param {string} params.name - The identifier whatever consumes this effect dispatches on. Unique per tenant.
     * @param {boolean} params.active - Whether a promotion may newly use this type. An inactive type stays valid on every effect already written against it, which keeps applying and keeps its title; a new effect of it, or an effect moved onto it, is refused with 409. Every type is active until a merchant says otherwise.
     * @param {boolean} params.carriesAmount - When true, an effect of this type must also name an amount shape and a target scope, and then goes through exactly the caps, budgets, stacking and rounding a discount does. When false it carries no money at all.
     * @param {any} params.description - What the type is for, for the person configuring a promotion — rarely the person who registered it.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {any} params.payloadShape - The JSON Schema an effect payload of this type is checked against, when the promotion is WRITTEN rather than at a till. It may grow and may not shrink while effects exist against it.
     * @param {any} params.title - What the type is called where an effect is written. Per locale.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomEffectType>}
     */
    promotionsCustomEffectTypesCreate(params: { name: string, active?: boolean, carriesAmount?: boolean, description?: any, metadata?: any, payloadShape?: any, title?: any, idempotencyKey?: string }): Promise<Models.CustomEffectType> {
        Client.onlyParams(arguments, ['name', 'active', 'carriesAmount', 'description', 'metadata', 'payloadShape', 'title', 'idempotencyKey']);
        const name = params?.name;
        const active = params?.active;
        const carriesAmount = params?.carriesAmount;
        const description = params?.description;
        const metadata = params?.metadata;
        const payloadShape = params?.payloadShape;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/promotions/custom-effect-types';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof carriesAmount !== 'undefined') {
            apiPayload['carries_amount'] = carriesAmount;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof payloadShape !== 'undefined') {
            apiPayload['payload_shape'] = payloadShape;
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
     * Removes the type for good. A type that any effect uses is refused with 409 `conflict`, which names the promotions; set `active` to false to stop new use. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedId>}
     */
    promotionsCustomEffectTypesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedId> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/custom-effect-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one registered effect type with its payload shape and `shape_version`. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomEffectType>}
     */
    promotionsCustomEffectTypesGet(params: { id: string }): Promise<Models.CustomEffectType> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/custom-effect-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. A `payload_shape` that differs from the stored one raises `shape_version` by one. While effects use the type, removing a property or requiring a new one is refused with 409 `conflict`, which names the promotions. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Whether a promotion may newly use this type. An inactive type stays valid on every effect already written against it, which keeps applying and keeps its title; a new effect of it, or an effect moved onto it, is refused with 409. Every type is active until a merchant says otherwise.
     * @param {boolean} params.carriesAmount - When true, an effect of this type must also name an amount shape and a target scope, and then goes through exactly the caps, budgets, stacking and rounding a discount does. When false it carries no money at all.
     * @param {any} params.description - What the type is for, for the person configuring a promotion — rarely the person who registered it.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - The identifier whatever consumes this effect dispatches on. Unique per tenant.
     * @param {any} params.payloadShape - The JSON Schema an effect payload of this type is checked against, when the promotion is WRITTEN rather than at a till. It may grow and may not shrink while effects exist against it.
     * @param {any} params.title - What the type is called where an effect is written. Per locale.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomEffectType>}
     */
    promotionsCustomEffectTypesUpdate(params: { id: string, active?: boolean, carriesAmount?: boolean, description?: any, metadata?: any, name?: string, payloadShape?: any, title?: any, idempotencyKey?: string }): Promise<Models.CustomEffectType> {
        Client.onlyParams(arguments, ['id', 'active', 'carriesAmount', 'description', 'metadata', 'name', 'payloadShape', 'title', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const carriesAmount = params?.carriesAmount;
        const description = params?.description;
        const metadata = params?.metadata;
        const name = params?.name;
        const payloadShape = params?.payloadShape;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/custom-effect-types/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof carriesAmount !== 'undefined') {
            apiPayload['carries_amount'] = carriesAmount;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof payloadShape !== 'undefined') {
            apiPayload['payload_shape'] = payloadShape;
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
     * What a promotion takes off. Three amount shapes against six target scopes — the unit price, the line total, the cart subtotal, the grand total, the shipping cost, the payment fee — plus free items, surcharges, notices, bundles and types a tenant registered itself.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.promotionId - Keep only rows whose `promotion_id` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.valueType - Keep only rows whose `value_type` equals this.
     * @param {string} params.targetScope - Keep only rows whose `target_scope` equals this.
     * @param {string} params.bundleId - Keep only rows whose `bundle_id` equals this.
     * @param {string} params.unitChoice - Keep only rows whose `unit_choice` equals this.
     * @param {string} params.unitPosition - Keep only rows whose `unit_position` equals this.
     * @param {string} params.spread - Keep only rows whose `spread` equals this.
     * @param {string} params.freeItemQuantity - Keep only rows whose `free_item_quantity` equals this.
     * @param {string} params.requiresChoice - Keep only rows whose `requires_choice` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PromotionEffect[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsEffectsList(params?: { limit?: number, offset?: number, order?: string, id?: string, promotionId?: string, position?: string, kind?: string, valueType?: string, targetScope?: string, bundleId?: string, unitChoice?: string, unitPosition?: string, spread?: string, freeItemQuantity?: string, requiresChoice?: string }): Promise<{ items?: Models.PromotionEffect[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'promotionId', 'position', 'kind', 'valueType', 'targetScope', 'bundleId', 'unitChoice', 'unitPosition', 'spread', 'freeItemQuantity', 'requiresChoice']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const promotionId = params?.promotionId;
        const position = params?.position;
        const kind = params?.kind;
        const valueType = params?.valueType;
        const targetScope = params?.targetScope;
        const bundleId = params?.bundleId;
        const unitChoice = params?.unitChoice;
        const unitPosition = params?.unitPosition;
        const spread = params?.spread;
        const freeItemQuantity = params?.freeItemQuantity;
        const requiresChoice = params?.requiresChoice;


        const apiPath = '/v1/promotions/effects';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "promotion_id", promotionId);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "value_type", valueType);
        Client.appendQuery(uri, "target_scope", targetScope);
        Client.appendQuery(uri, "bundle_id", bundleId);
        Client.appendQuery(uri, "unit_choice", unitChoice);
        Client.appendQuery(uri, "unit_position", unitPosition);
        Client.appendQuery(uri, "spread", spread);
        Client.appendQuery(uri, "free_item_quantity", freeItemQuantity);
        Client.appendQuery(uri, "requires_choice", requiresChoice);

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
     * Adds an effect to a promotion. `kind` is required: `discount`, `surcharge` and `bundle` need `value_type` and `amount`, a discount also `target_scope`, a bundle effect `bundle_id`, a free item `free_items` and a custom effect `custom_type_id`. A surcharge is refused with 400 while the tenant has surcharges switched off, and an inactive custom type with 409 `custom_type_inactive`. A custom payload must carry the fields its type requires and stay within 8192 bytes. The summary texts and product marks of the promotion are updated.
     *
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {number} params.amount - The figure the value type is read with.
     * @param {any} params.appliesTo - Which goods the effect touches, as `{skus, product_ids, categories, attribute}`. Empty touches every line. `exclude: {skus, product_ids, categories, attribute}` (or the flat `exclude_skus`, `exclude_product_ids`, `exclude_categories`, `exclude_attribute` the Cockpit writes) takes lines back out: any one criterion is enough, and an excluded line is neither reduced nor counted into the amount a cart-wide effect is measured on. An excluded attribute names both `name` and `value`, and `exclude` takes no other keys; anything else is refused with 400.
     * @param {string} params.bundleId - The bundle a bundle effect discounts.
     * @param {any} params.customPayload - What a custom effect carries. Checked against the type shape when the promotion is written, and handed back unchanged when it applies.
     * @param {number} params.customShapeVersion - The shape version the payload was checked against.
     * @param {string} params.customTypeId - The registered type a custom effect is of.
     * @param {number} params.freeItemQuantity - How many of the free item.
     * @param {any} params.freeItems - The items a free-item effect adds, or offers a choice between.
     * @param {PromotionEffectWriteKind} params.kind - What the effect does: `discount`, `free_item`, `surcharge`, `notice`, `bundle` or `custom`.
     * @param {number} params.maxDiscount - A ceiling on a percentage effect. "20% off, up to 50 euro" is an ordinary offer, and a merchant who cannot express the cap writes the percentage smaller.
     * @param {any} params.message - What a notice says, per locale. A notice carries no amount.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {boolean} params.requiresChoice - When true, the buyer picks one of the items and the chosen one is what is held and committed.
     * @param {boolean} params.spread - Whether the discount is distributed across the bundle units in proportion to price. A bill showing one line at minus thirty and three at full price cannot be returned line by line.
     * @param {PromotionEffectWriteTargetScope} params.targetScope - Which amount the effect is measured against: the unit price, the line total, the cart subtotal, the grand total, the shipping cost or the payment fee.
     * @param {PromotionEffectWriteUnitChoice} params.unitChoice - Which unit inside a formed bundle is discounted: `cheapest`, `dearest`, `position` or `all`.
     * @param {number} params.unitPosition - Which unit, when unit_choice is `position`.
     * @param {PromotionEffectWriteValueType} params.valueType - How the amount is stated: `percentage`, `amount`, or `fixed_price` (charge this instead).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionEffect>}
     */
    promotionsEffectsCreate(params: { promotionId: string, amount?: number, appliesTo?: any, bundleId?: string, customPayload?: any, customShapeVersion?: number, customTypeId?: string, freeItemQuantity?: number, freeItems?: any, kind?: PromotionEffectWriteKind, maxDiscount?: number, message?: any, metadata?: any, position?: number, requiresChoice?: boolean, spread?: boolean, targetScope?: PromotionEffectWriteTargetScope, unitChoice?: PromotionEffectWriteUnitChoice, unitPosition?: number, valueType?: PromotionEffectWriteValueType, idempotencyKey?: string }): Promise<Models.PromotionEffect> {
        Client.onlyParams(arguments, ['promotionId', 'amount', 'appliesTo', 'bundleId', 'customPayload', 'customShapeVersion', 'customTypeId', 'freeItemQuantity', 'freeItems', 'kind', 'maxDiscount', 'message', 'metadata', 'position', 'requiresChoice', 'spread', 'targetScope', 'unitChoice', 'unitPosition', 'valueType', 'idempotencyKey']);
        const promotionId = params?.promotionId;
        const amount = params?.amount;
        const appliesTo = params?.appliesTo;
        const bundleId = params?.bundleId;
        const customPayload = params?.customPayload;
        const customShapeVersion = params?.customShapeVersion;
        const customTypeId = params?.customTypeId;
        const freeItemQuantity = params?.freeItemQuantity;
        const freeItems = params?.freeItems;
        const kind = params?.kind;
        const maxDiscount = params?.maxDiscount;
        const message = params?.message;
        const metadata = params?.metadata;
        const position = params?.position;
        const requiresChoice = params?.requiresChoice;
        const spread = params?.spread;
        const targetScope = params?.targetScope;
        const unitChoice = params?.unitChoice;
        const unitPosition = params?.unitPosition;
        const valueType = params?.valueType;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof promotionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "promotionId"');
        }

        const apiPath = '/v1/promotions/effects';
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof appliesTo !== 'undefined') {
            apiPayload['applies_to'] = appliesTo;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundle_id'] = bundleId;
        }
        if (typeof customPayload !== 'undefined') {
            apiPayload['custom_payload'] = customPayload;
        }
        if (typeof customShapeVersion !== 'undefined') {
            apiPayload['custom_shape_version'] = customShapeVersion;
        }
        if (typeof customTypeId !== 'undefined') {
            apiPayload['custom_type_id'] = customTypeId;
        }
        if (typeof freeItemQuantity !== 'undefined') {
            apiPayload['free_item_quantity'] = freeItemQuantity;
        }
        if (typeof freeItems !== 'undefined') {
            apiPayload['free_items'] = freeItems;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof maxDiscount !== 'undefined') {
            apiPayload['max_discount'] = maxDiscount;
        }
        if (typeof message !== 'undefined') {
            apiPayload['message'] = message;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof requiresChoice !== 'undefined') {
            apiPayload['requires_choice'] = requiresChoice;
        }
        if (typeof spread !== 'undefined') {
            apiPayload['spread'] = spread;
        }
        if (typeof targetScope !== 'undefined') {
            apiPayload['target_scope'] = targetScope;
        }
        if (typeof unitChoice !== 'undefined') {
            apiPayload['unit_choice'] = unitChoice;
        }
        if (typeof unitPosition !== 'undefined') {
            apiPayload['unit_position'] = unitPosition;
        }
        if (typeof valueType !== 'undefined') {
            apiPayload['value_type'] = valueType;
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
     * Removes the effect for good and updates the summary texts and product marks of its promotion. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedId>}
     */
    promotionsEffectsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedId> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/effects/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one effect with its sentence in `summary`. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionEffect>}
     */
    promotionsEffectsGet(params: { id: string }): Promise<Models.PromotionEffect> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/effects/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. The resulting effect is checked as on create, so an incomplete one is refused with 400. Moving it onto an inactive custom type is refused with 409 `custom_type_inactive`; an effect already of that type keeps it. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.amount - The figure the value type is read with.
     * @param {any} params.appliesTo - Which goods the effect touches, as `{skus, product_ids, categories, attribute}`. Empty touches every line. `exclude: {skus, product_ids, categories, attribute}` (or the flat `exclude_skus`, `exclude_product_ids`, `exclude_categories`, `exclude_attribute` the Cockpit writes) takes lines back out: any one criterion is enough, and an excluded line is neither reduced nor counted into the amount a cart-wide effect is measured on. An excluded attribute names both `name` and `value`, and `exclude` takes no other keys; anything else is refused with 400.
     * @param {string} params.bundleId - The bundle a bundle effect discounts.
     * @param {any} params.customPayload - What a custom effect carries. Checked against the type shape when the promotion is written, and handed back unchanged when it applies.
     * @param {number} params.customShapeVersion - The shape version the payload was checked against.
     * @param {string} params.customTypeId - The registered type a custom effect is of.
     * @param {number} params.freeItemQuantity - How many of the free item.
     * @param {any} params.freeItems - The items a free-item effect adds, or offers a choice between.
     * @param {PromotionEffectPatchKind} params.kind - What the effect does: `discount`, `free_item`, `surcharge`, `notice`, `bundle` or `custom`.
     * @param {number} params.maxDiscount - A ceiling on a percentage effect. "20% off, up to 50 euro" is an ordinary offer, and a merchant who cannot express the cap writes the percentage smaller.
     * @param {any} params.message - What a notice says, per locale. A notice carries no amount.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {string} params.promotionId - The promotion this row belongs to. Deleting the promotion deletes it.
     * @param {boolean} params.requiresChoice - When true, the buyer picks one of the items and the chosen one is what is held and committed.
     * @param {boolean} params.spread - Whether the discount is distributed across the bundle units in proportion to price. A bill showing one line at minus thirty and three at full price cannot be returned line by line.
     * @param {PromotionEffectPatchTargetScope} params.targetScope - Which amount the effect is measured against: the unit price, the line total, the cart subtotal, the grand total, the shipping cost or the payment fee.
     * @param {PromotionEffectPatchUnitChoice} params.unitChoice - Which unit inside a formed bundle is discounted: `cheapest`, `dearest`, `position` or `all`.
     * @param {number} params.unitPosition - Which unit, when unit_choice is `position`.
     * @param {PromotionEffectPatchValueType} params.valueType - How the amount is stated: `percentage`, `amount`, or `fixed_price` (charge this instead).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionEffect>}
     */
    promotionsEffectsUpdate(params: { id: string, amount?: number, appliesTo?: any, bundleId?: string, customPayload?: any, customShapeVersion?: number, customTypeId?: string, freeItemQuantity?: number, freeItems?: any, kind?: PromotionEffectPatchKind, maxDiscount?: number, message?: any, metadata?: any, position?: number, promotionId?: string, requiresChoice?: boolean, spread?: boolean, targetScope?: PromotionEffectPatchTargetScope, unitChoice?: PromotionEffectPatchUnitChoice, unitPosition?: number, valueType?: PromotionEffectPatchValueType, idempotencyKey?: string }): Promise<Models.PromotionEffect> {
        Client.onlyParams(arguments, ['id', 'amount', 'appliesTo', 'bundleId', 'customPayload', 'customShapeVersion', 'customTypeId', 'freeItemQuantity', 'freeItems', 'kind', 'maxDiscount', 'message', 'metadata', 'position', 'promotionId', 'requiresChoice', 'spread', 'targetScope', 'unitChoice', 'unitPosition', 'valueType', 'idempotencyKey']);
        const id = params?.id;
        const amount = params?.amount;
        const appliesTo = params?.appliesTo;
        const bundleId = params?.bundleId;
        const customPayload = params?.customPayload;
        const customShapeVersion = params?.customShapeVersion;
        const customTypeId = params?.customTypeId;
        const freeItemQuantity = params?.freeItemQuantity;
        const freeItems = params?.freeItems;
        const kind = params?.kind;
        const maxDiscount = params?.maxDiscount;
        const message = params?.message;
        const metadata = params?.metadata;
        const position = params?.position;
        const promotionId = params?.promotionId;
        const requiresChoice = params?.requiresChoice;
        const spread = params?.spread;
        const targetScope = params?.targetScope;
        const unitChoice = params?.unitChoice;
        const unitPosition = params?.unitPosition;
        const valueType = params?.valueType;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/effects/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof appliesTo !== 'undefined') {
            apiPayload['applies_to'] = appliesTo;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundle_id'] = bundleId;
        }
        if (typeof customPayload !== 'undefined') {
            apiPayload['custom_payload'] = customPayload;
        }
        if (typeof customShapeVersion !== 'undefined') {
            apiPayload['custom_shape_version'] = customShapeVersion;
        }
        if (typeof customTypeId !== 'undefined') {
            apiPayload['custom_type_id'] = customTypeId;
        }
        if (typeof freeItemQuantity !== 'undefined') {
            apiPayload['free_item_quantity'] = freeItemQuantity;
        }
        if (typeof freeItems !== 'undefined') {
            apiPayload['free_items'] = freeItems;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof maxDiscount !== 'undefined') {
            apiPayload['max_discount'] = maxDiscount;
        }
        if (typeof message !== 'undefined') {
            apiPayload['message'] = message;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof promotionId !== 'undefined') {
            apiPayload['promotion_id'] = promotionId;
        }
        if (typeof requiresChoice !== 'undefined') {
            apiPayload['requires_choice'] = requiresChoice;
        }
        if (typeof spread !== 'undefined') {
            apiPayload['spread'] = spread;
        }
        if (typeof targetScope !== 'undefined') {
            apiPayload['target_scope'] = targetScope;
        }
        if (typeof unitChoice !== 'undefined') {
            apiPayload['unit_choice'] = unitChoice;
        }
        if (typeof unitPosition !== 'undefined') {
            apiPayload['unit_position'] = unitPosition;
        }
        if (typeof valueType !== 'undefined') {
            apiPayload['value_type'] = valueType;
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
     * The sets promotions are weighed in. Whether two offers add up, compete on value or shadow each other is a property of the SET, which a flag on one promotion cannot state. Groups nest, and a nested group competes in its parent as one entry worth what it gives in total.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.mode - Keep only rows whose `mode` equals this.
     * @param {string} params.parentId - Keep only rows whose `parent_id` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.StackingGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsGroupsList(params?: { limit?: number, offset?: number, order?: string, id?: string, code?: string, name?: string, mode?: string, parentId?: string, position?: string, active?: string }): Promise<{ items?: Models.StackingGroup[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'code', 'name', 'mode', 'parentId', 'position', 'active']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const code = params?.code;
        const name = params?.name;
        const mode = params?.mode;
        const parentId = params?.parentId;
        const position = params?.position;
        const active = params?.active;


        const apiPath = '/v1/promotions/groups';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "mode", mode);
        Client.appendQuery(uri, "parent_id", parentId);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "active", active);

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
     * Creates a stacking group; `mode` is `stack` and `active` is true unless the body says otherwise. A parent that would put the group deeper than the tenant setting `max_nesting_depth` (default 3) is refused with 400. An inactive parent is refused with 409 `group_inactive`, and a `code` already in use with 409 `unique_violation`.
     *
     * @param {string} params.code - The stable identifier a merchant refers to the group by. Unique per tenant.
     * @param {string} params.name - What the group is called in the Cockpit.
     * @param {boolean} params.active - Whether promotions and groups may newly be put into this group. An inactive group keeps what is already in it and goes on weighing those promotions by its mode exactly as before; putting a promotion or a group into it is refused with 409. Every group is active until a merchant says otherwise.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Sommeraktion", "en": "Summer sale"}`. What a storefront shows; `name` is what a merchant searches by.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {StackingGroupWriteMode} params.mode - How the promotions in this group are weighed: `stack` (all of them add up), `highest_value` (only the one worth most) or `first_match` (only the first that matches, by priority).
     * @param {string} params.parentId - The group this one sits inside. A nested group is weighed among its own members first, then competes in its parent as ONE entry worth what it gives in total.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StackingGroup>}
     */
    promotionsGroupsCreate(params: { code: string, name: string, active?: boolean, labels?: any, metadata?: any, mode?: StackingGroupWriteMode, parentId?: string, position?: number, idempotencyKey?: string }): Promise<Models.StackingGroup> {
        Client.onlyParams(arguments, ['code', 'name', 'active', 'labels', 'metadata', 'mode', 'parentId', 'position', 'idempotencyKey']);
        const code = params?.code;
        const name = params?.name;
        const active = params?.active;
        const labels = params?.labels;
        const metadata = params?.metadata;
        const mode = params?.mode;
        const parentId = params?.parentId;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/promotions/groups';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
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
     * Removes the group for good. Its promotions and child groups are kept and no longer belong to a group, so those promotions follow the tenant default for stacking. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    promotionsGroupsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one stacking group with its mode, its parent group and whether it still takes new members. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StackingGroup>}
     */
    promotionsGroupsGet(params: { id: string }): Promise<Models.StackingGroup> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. Naming the group as its own parent, or a parent that is nested too deep, is refused with 400. Moving it into an inactive group is refused with 409 `group_inactive`. Setting `active` to false keeps what is already in the group. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Whether promotions and groups may newly be put into this group. An inactive group keeps what is already in it and goes on weighing those promotions by its mode exactly as before; putting a promotion or a group into it is refused with 409. Every group is active until a merchant says otherwise.
     * @param {string} params.code - The stable identifier a merchant refers to the group by. Unique per tenant.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Sommeraktion", "en": "Summer sale"}`. What a storefront shows; `name` is what a merchant searches by.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {StackingGroupPatchMode} params.mode - How the promotions in this group are weighed: `stack` (all of them add up), `highest_value` (only the one worth most) or `first_match` (only the first that matches, by priority).
     * @param {string} params.name - What the group is called in the Cockpit.
     * @param {string} params.parentId - The group this one sits inside. A nested group is weighed among its own members first, then competes in its parent as ONE entry worth what it gives in total.
     * @param {number} params.position - Order among siblings, ascending. Two rows with the same position are ordered by their id, so a list never shuffles between reads.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StackingGroup>}
     */
    promotionsGroupsUpdate(params: { id: string, active?: boolean, code?: string, labels?: any, metadata?: any, mode?: StackingGroupPatchMode, name?: string, parentId?: string, position?: number, idempotencyKey?: string }): Promise<Models.StackingGroup> {
        Client.onlyParams(arguments, ['id', 'active', 'code', 'labels', 'metadata', 'mode', 'name', 'parentId', 'position', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const code = params?.code;
        const labels = params?.labels;
        const metadata = params?.metadata;
        const mode = params?.mode;
        const name = params?.name;
        const parentId = params?.parentId;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/groups/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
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
     * Every promotion this tenant has written down, whatever state it is in. Filter `?status=active` for the ones that may apply at all — whether one is live ALSO depends on its window and its recurrence, which GET /promotions/promotions/{id}/state answers.
     *
     * @param {number} params.limit - Page size (default 50). Values above 200 are treated as 200: the list answers at most 200 records per page and never refuses a larger value.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {Trashed} params.trashed - Whether promotions in the trash are listed: `exclude` (default) leaves them out, `only` is the trash itself, `include` lists both.
     * @param {string} params.runningFrom - Keep only the promotions still running on or after this day (`YYYY-MM-DD`, from its start in UTC) or instant: their window ends then or later, or has no end. With `running_to`, the promotions running at some point in the period. Anything else is a 400 `invalid_value` naming the parameter.
     * @param {string} params.runningTo - Keep only the promotions that have started by this day (`YYYY-MM-DD`, to its end in UTC) or instant: their window opens then or earlier, or has no start. A `running_from` after it is a 400 `invalid_value`.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.name - Keep only rows whose `name` equals this.
     * @param {string} params.description - Keep only rows whose `description` equals this.
     * @param {string} params.reach - Keep only rows whose `reach` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.effectiveState - Keep only rows whose `effective_state` equals this.
     * @param {string} params.priority - Keep only rows whose `priority` equals this.
     * @param {string} params.exclusive - Keep only rows whose `exclusive` equals this.
     * @param {string} params.groupId - Keep only rows whose `group_id` equals this.
     * @param {string} params.searchBestCombination - Keep only rows whose `search_best_combination` equals this.
     * @param {string} params.conditionMatch - Keep only rows whose `condition_match` equals this.
     * @param {string} params.campaignRef - Keep only the promotions one campaign claimed — what the campaigns calendar reads (`?campaign_ref={campaign_id}`, RAD-288).
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Promotion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    promotionsList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, runningFrom?: string, runningTo?: string, id?: string, code?: string, name?: string, description?: string, reach?: string, status?: string, effectiveState?: string, priority?: string, exclusive?: string, groupId?: string, searchBestCombination?: string, conditionMatch?: string, campaignRef?: string }): Promise<{ items?: Models.Promotion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'trashed', 'runningFrom', 'runningTo', 'id', 'code', 'name', 'description', 'reach', 'status', 'effectiveState', 'priority', 'exclusive', 'groupId', 'searchBestCombination', 'conditionMatch', 'campaignRef']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const trashed = params?.trashed;
        const runningFrom = params?.runningFrom;
        const runningTo = params?.runningTo;
        const id = params?.id;
        const code = params?.code;
        const name = params?.name;
        const description = params?.description;
        const reach = params?.reach;
        const status = params?.status;
        const effectiveState = params?.effectiveState;
        const priority = params?.priority;
        const exclusive = params?.exclusive;
        const groupId = params?.groupId;
        const searchBestCombination = params?.searchBestCombination;
        const conditionMatch = params?.conditionMatch;
        const campaignRef = params?.campaignRef;


        const apiPath = '/v1/promotions/promotions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "running_from", runningFrom);
        Client.appendQuery(uri, "running_to", runningTo);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "reach", reach);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "effective_state", effectiveState);
        Client.appendQuery(uri, "priority", priority);
        Client.appendQuery(uri, "exclusive", exclusive);
        Client.appendQuery(uri, "group_id", groupId);
        Client.appendQuery(uri, "search_best_combination", searchBestCombination);
        Client.appendQuery(uri, "condition_match", conditionMatch);
        Client.appendQuery(uri, "campaign_ref", campaignRef);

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
     * Creates a promotion, as a draft that applies on its own unless `status` or `reach` say otherwise. Without a `code` one is formed from the `name`; a code held by a promotion in the trash is refused with 409 `in_trash`, any other taken code with 409 `unique_violation`. An inactive `group_id` is refused with 409 `group_inactive`. A running total or a trash field with a value is refused with 400 `read_only_field`, and a recurrence stated both by weekdays and by days of the month with 400.
     *
     * @param {string} params.name - What the promotion is called.
     * @param {any} params.audienceChannels - Who it is for, by channel: a list of channel codes, one of which the cart must arrive through. Empty is every channel. Checked before the conditions, like a question that must hold.
     * @param {any} params.audienceRoles - Who it is for, by role: a list of role keys, one of which the buying contact must carry. Empty is every role.
     * @param {any} params.audienceSegments - Who it is for, by segment: a list of segment codes, one of which the buying organisation must be in — asked of customers, and never held when customers cannot say. Empty is everybody.
     * @param {number} params.budgetDiscount - The most this promotion may give away in total. Reaching it stops the promotion rather than refusing the cart.
     * @param {number} params.budgetRedemptions - The most times it may be redeemed in total.
     * @param {string} params.campaignRef - The campaign this promotion belongs to — the id of a campaign in the campaigns app, written when that app claims the promotion (`PUT { campaign_ref }`, null releases it). Filterable, so the campaigns calendar finds a campaign's promotions. Nothing in an evaluation reads it; `redemption.committed` carries it for attribution.
     * @param {string} params.channelId - The sales channel this promotion is limited to. Empty applies in every channel.
     * @param {string} params.code - The short identifier a merchant recognises the promotion by. Unique per tenant.
     * @param {PromotionWriteConditionMatch} params.conditionMatch - How the outermost conditions are held together when they are a flat list: `all` or `any`.
     * @param {string} params.currency - The currency this promotion is stated in. A cart in another currency skips it rather than inventing an exchange rate. Empty applies in every currency.
     * @param {string} params.deletedAt - When the promotion was moved to the trash. Empty for a promotion that is not in it. A trashed promotion applies nowhere and keeps its code reserved.
     * @param {string} params.deletedBy - Who moved it to the trash, as the platform named them — an email, or `system`.
     * @param {string} params.deletedById - The platform subject of whoever moved it to the trash. Kept apart from the name so the history can be pseudonymised.
     * @param {string} params.description - What the promotion is for, in the merchant own words.
     * @param {string} params.endsAt - When it stops. Empty means it runs until somebody stops it.
     * @param {boolean} params.exclusive - When true, this promotion applying ends the whole evaluation across every group — the "cannot be combined with anything" printed on a voucher.
     * @param {string} params.groupId - The stacking group this promotion is weighed in. A promotion in no group follows the tenant default.
     * @param {string} params.labelId - The label from the products app's label library (the id of a `badges` row there) the promotion puts on its products while it is scheduled or running, with its own window. Empty (null or an empty string) puts none. Only an offer every shopper can get is labelled: one that needs a code, names a channel, segment, role or market, or asks about the buyer is not.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Sommeraktion", "en": "Summer sale"}`. What a storefront shows; `name` is what a merchant searches by.
     * @param {number} params.limitPerContact - How often one person may redeem it.
     * @param {number} params.limitPerOrganization - How often one company may redeem it. In B2B this is usually what a merchant means by "once per customer".
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {number} params.priority - Higher goes first. The order decides the money as soon as two effects touch the same amount, and a tie is settled by creation time so one cart never produces two different bills.
     * @param {any} params.productIds - The same, by product id.
     * @param {any} params.productSkus - The products this promotion is about, by SKU, beside those its effects select. What it marks with its label and the product attribute — also when it takes nothing off because the price comes from a dated price list.
     * @param {any} params.productSync - What was last applied to products: the label and window, the products resolved and the ones that named nothing, whether the attribute is set and on which products (`attribute_products`), an attribute products lacks (`attribute_missing`), why the promotion marks nothing (`withheld`: `code`, `audience`, `market`, `buyer_condition`), the products out of stock, `state` (`synced`, `pending` while a large set is still being written, or `failed`) and the error. Written by this app on every write and by the quarter-hourly sweep; never by a caller.
     * @param {string} params.purgeAt - When the daily purge deletes it for good: the moment it was trashed plus the tenant trash retention.
     * @param {string} params.purgeBlockedReason - Why the purge could not delete it for good. Empty unless a purge tried and was refused; cleared on restore.
     * @param {PromotionWriteReach} params.reach - How a buyer arrives at it: `automatic` applies on its own, `code` applies only to a buyer who entered one of its vouchers.
     * @param {any} params.recurrenceDays - Days of the month it runs on: numbers from 1 to 31, or the word `last`. A day a month does not have simply does not occur that month.
     * @param {string} params.recurrenceFrom - Time of day it starts, as HH:MM. A range that crosses midnight is honoured as one range.
     * @param {PromotionWriteRecurrenceKind} params.recurrenceKind - Whether it recurs inside its window, and how: `none`, `weekdays` or `days_of_month`. Never both shapes at once.
     * @param {string} params.recurrenceUntil - Time of day it stops, as HH:MM.
     * @param {any} params.recurrenceWeekdays - Day numbers from 1 (Monday) to 7 (Sunday) the promotion runs on.
     * @param {PromotionWriteReturnBehaviour} params.returnBehaviour - What a return does to this promotion discounts: `reverse_proportionally` gives back what the returned lines carried, `reevaluate` decides again on the goods that were kept. Empty follows the tenant default.
     * @param {boolean} params.searchBestCombination - When true, this promotion is searched against the others that asked for it, and the order giving the buyer most is used. Bounded by a tenant setting; beyond it the stated order is used and the answer says so.
     * @param {string} params.startsAt - When the promotion becomes live. Empty means it is live as soon as it is active.
     * @param {PromotionWriteStatus} params.status - What the merchant set: `draft`, `active`, `paused` or `archived`. What the promotion IS right now also depends on the clock — read `effective_state`.
     * @param {any} params.tags - Free labels a merchant groups promotions by. Carried onto every fact this app publishes.
     * @param {string} params.template - Which template the Cockpit wizard started the promotion from. A record of where it began; nothing reads it.
     * @param {string} params.timezone - The IANA timezone the window and the recurrence are read in. Empty follows the market, then the tenant setting — a merchant means their own midnight.
     * @param {string} params.trashBatch - One id per trash action, shared by everything that went in with it. Restoring brings back exactly that batch.
     * @param {boolean} params.whileInStock - "Solange Vorrat reicht": a product inventories reports with nothing available loses the label and the attribute and is not discounted by this promotion until stock returns.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Promotion>}
     */
    promotionsCreate(params: { name: string, audienceChannels?: any, audienceRoles?: any, audienceSegments?: any, budgetDiscount?: number, budgetRedemptions?: number, campaignRef?: string, channelId?: string, code?: string, conditionMatch?: PromotionWriteConditionMatch, currency?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, description?: string, endsAt?: string, exclusive?: boolean, groupId?: string, labelId?: string, labels?: any, limitPerContact?: number, limitPerOrganization?: number, metadata?: any, priority?: number, productIds?: any, productSkus?: any, productSync?: any, purgeAt?: string, purgeBlockedReason?: string, reach?: PromotionWriteReach, recurrenceDays?: any, recurrenceFrom?: string, recurrenceKind?: PromotionWriteRecurrenceKind, recurrenceUntil?: string, recurrenceWeekdays?: any, returnBehaviour?: PromotionWriteReturnBehaviour, searchBestCombination?: boolean, startsAt?: string, status?: PromotionWriteStatus, tags?: any, template?: string, timezone?: string, trashBatch?: string, whileInStock?: boolean, idempotencyKey?: string }): Promise<Models.Promotion> {
        Client.onlyParams(arguments, ['name', 'audienceChannels', 'audienceRoles', 'audienceSegments', 'budgetDiscount', 'budgetRedemptions', 'campaignRef', 'channelId', 'code', 'conditionMatch', 'currency', 'deletedAt', 'deletedBy', 'deletedById', 'description', 'endsAt', 'exclusive', 'groupId', 'labelId', 'labels', 'limitPerContact', 'limitPerOrganization', 'metadata', 'priority', 'productIds', 'productSkus', 'productSync', 'purgeAt', 'purgeBlockedReason', 'reach', 'recurrenceDays', 'recurrenceFrom', 'recurrenceKind', 'recurrenceUntil', 'recurrenceWeekdays', 'returnBehaviour', 'searchBestCombination', 'startsAt', 'status', 'tags', 'template', 'timezone', 'trashBatch', 'whileInStock', 'idempotencyKey']);
        const name = params?.name;
        const audienceChannels = params?.audienceChannels;
        const audienceRoles = params?.audienceRoles;
        const audienceSegments = params?.audienceSegments;
        const budgetDiscount = params?.budgetDiscount;
        const budgetRedemptions = params?.budgetRedemptions;
        const campaignRef = params?.campaignRef;
        const channelId = params?.channelId;
        const code = params?.code;
        const conditionMatch = params?.conditionMatch;
        const currency = params?.currency;
        const deletedAt = params?.deletedAt;
        const deletedBy = params?.deletedBy;
        const deletedById = params?.deletedById;
        const description = params?.description;
        const endsAt = params?.endsAt;
        const exclusive = params?.exclusive;
        const groupId = params?.groupId;
        const labelId = params?.labelId;
        const labels = params?.labels;
        const limitPerContact = params?.limitPerContact;
        const limitPerOrganization = params?.limitPerOrganization;
        const metadata = params?.metadata;
        const priority = params?.priority;
        const productIds = params?.productIds;
        const productSkus = params?.productSkus;
        const productSync = params?.productSync;
        const purgeAt = params?.purgeAt;
        const purgeBlockedReason = params?.purgeBlockedReason;
        const reach = params?.reach;
        const recurrenceDays = params?.recurrenceDays;
        const recurrenceFrom = params?.recurrenceFrom;
        const recurrenceKind = params?.recurrenceKind;
        const recurrenceUntil = params?.recurrenceUntil;
        const recurrenceWeekdays = params?.recurrenceWeekdays;
        const returnBehaviour = params?.returnBehaviour;
        const searchBestCombination = params?.searchBestCombination;
        const startsAt = params?.startsAt;
        const status = params?.status;
        const tags = params?.tags;
        const template = params?.template;
        const timezone = params?.timezone;
        const trashBatch = params?.trashBatch;
        const whileInStock = params?.whileInStock;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/promotions/promotions';
        const apiPayload: Payload = {};
        if (typeof audienceChannels !== 'undefined') {
            apiPayload['audience_channels'] = audienceChannels;
        }
        if (typeof audienceRoles !== 'undefined') {
            apiPayload['audience_roles'] = audienceRoles;
        }
        if (typeof audienceSegments !== 'undefined') {
            apiPayload['audience_segments'] = audienceSegments;
        }
        if (typeof budgetDiscount !== 'undefined') {
            apiPayload['budget_discount'] = budgetDiscount;
        }
        if (typeof budgetRedemptions !== 'undefined') {
            apiPayload['budget_redemptions'] = budgetRedemptions;
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof conditionMatch !== 'undefined') {
            apiPayload['condition_match'] = conditionMatch;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof deletedAt !== 'undefined') {
            apiPayload['deleted_at'] = deletedAt;
        }
        if (typeof deletedBy !== 'undefined') {
            apiPayload['deleted_by'] = deletedBy;
        }
        if (typeof deletedById !== 'undefined') {
            apiPayload['deleted_by_id'] = deletedById;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof exclusive !== 'undefined') {
            apiPayload['exclusive'] = exclusive;
        }
        if (typeof groupId !== 'undefined') {
            apiPayload['group_id'] = groupId;
        }
        if (typeof labelId !== 'undefined') {
            apiPayload['label_id'] = labelId;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof limitPerContact !== 'undefined') {
            apiPayload['limit_per_contact'] = limitPerContact;
        }
        if (typeof limitPerOrganization !== 'undefined') {
            apiPayload['limit_per_organization'] = limitPerOrganization;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
        }
        if (typeof productSkus !== 'undefined') {
            apiPayload['product_skus'] = productSkus;
        }
        if (typeof productSync !== 'undefined') {
            apiPayload['product_sync'] = productSync;
        }
        if (typeof purgeAt !== 'undefined') {
            apiPayload['purge_at'] = purgeAt;
        }
        if (typeof purgeBlockedReason !== 'undefined') {
            apiPayload['purge_blocked_reason'] = purgeBlockedReason;
        }
        if (typeof reach !== 'undefined') {
            apiPayload['reach'] = reach;
        }
        if (typeof recurrenceDays !== 'undefined') {
            apiPayload['recurrence_days'] = recurrenceDays;
        }
        if (typeof recurrenceFrom !== 'undefined') {
            apiPayload['recurrence_from'] = recurrenceFrom;
        }
        if (typeof recurrenceKind !== 'undefined') {
            apiPayload['recurrence_kind'] = recurrenceKind;
        }
        if (typeof recurrenceUntil !== 'undefined') {
            apiPayload['recurrence_until'] = recurrenceUntil;
        }
        if (typeof recurrenceWeekdays !== 'undefined') {
            apiPayload['recurrence_weekdays'] = recurrenceWeekdays;
        }
        if (typeof returnBehaviour !== 'undefined') {
            apiPayload['return_behaviour'] = returnBehaviour;
        }
        if (typeof searchBestCombination !== 'undefined') {
            apiPayload['search_best_combination'] = searchBestCombination;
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
        if (typeof template !== 'undefined') {
            apiPayload['template'] = template;
        }
        if (typeof timezone !== 'undefined') {
            apiPayload['timezone'] = timezone;
        }
        if (typeof trashBatch !== 'undefined') {
            apiPayload['trash_batch'] = trashBatch;
        }
        if (typeof whileInStock !== 'undefined') {
            apiPayload['while_in_stock'] = whileInStock;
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
     * The question the Cockpit wizard asks before a promotion exists: `ok` is false while any promotion is running, and `overlaps` names them, so the merchant checks the priorities.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionOverlapCheck>}
     */
    promotionsOverlapCheck(): Promise<Models.PromotionOverlapCheck> {

        const apiPath = '/v1/promotions/promotions/overlap-check';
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
     * Every promotion in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. A right of its own, apart from deleting.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionTrashEmptyResult>}
     */
    promotionsEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.PromotionTrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/promotions/promotions/trash/empty';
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
     * What the daily purge does, callable by hand: every promotion in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionPurgeResult>}
     */
    promotionsPurge(params?: { idempotencyKey?: string }): Promise<Models.PromotionPurgeResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/promotions/promotions/trash/purge';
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
     * The first delete moves the promotion to the trash: it applies nowhere, its code stays reserved, and its conditions, effects, bundles, vouchers and batches stay with it untouched. Refused for a promotion that has been redeemed, which is archived instead. The second delete, on a promotion already in the trash, deletes it for good — only then do its parts go and `promotion.deleted` fire.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionDeleteResult>}
     */
    promotionsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.PromotionDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one promotion by its id, a promotion in the trash included. `effective_state` and the summary texts are the stored values; use the state operation for what the clock makes of it now. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Promotion>}
     */
    promotionsGet(params: { id: string }): Promise<Models.Promotion> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. A promotion in the trash is refused with 409 `in_trash`, and pausing a draft with 409 `conflict`. A new code or group is refused as on create. Changing a running total or a trash field is refused with 400 `read_only_field`; sending back the stored value is accepted. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {any} params.audienceChannels - Who it is for, by channel: a list of channel codes, one of which the cart must arrive through. Empty is every channel. Checked before the conditions, like a question that must hold.
     * @param {any} params.audienceRoles - Who it is for, by role: a list of role keys, one of which the buying contact must carry. Empty is every role.
     * @param {any} params.audienceSegments - Who it is for, by segment: a list of segment codes, one of which the buying organisation must be in — asked of customers, and never held when customers cannot say. Empty is everybody.
     * @param {number} params.budgetDiscount - The most this promotion may give away in total. Reaching it stops the promotion rather than refusing the cart.
     * @param {number} params.budgetRedemptions - The most times it may be redeemed in total.
     * @param {string} params.campaignRef - The campaign this promotion belongs to — the id of a campaign in the campaigns app, written when that app claims the promotion (`PUT { campaign_ref }`, null releases it). Filterable, so the campaigns calendar finds a campaign's promotions. Nothing in an evaluation reads it; `redemption.committed` carries it for attribution.
     * @param {string} params.channelId - The sales channel this promotion is limited to. Empty applies in every channel.
     * @param {string} params.code - The short identifier a merchant recognises the promotion by. Unique per tenant.
     * @param {PromotionPatchConditionMatch} params.conditionMatch - How the outermost conditions are held together when they are a flat list: `all` or `any`.
     * @param {string} params.currency - The currency this promotion is stated in. A cart in another currency skips it rather than inventing an exchange rate. Empty applies in every currency.
     * @param {string} params.deletedAt - When the promotion was moved to the trash. Empty for a promotion that is not in it. A trashed promotion applies nowhere and keeps its code reserved.
     * @param {string} params.deletedBy - Who moved it to the trash, as the platform named them — an email, or `system`.
     * @param {string} params.deletedById - The platform subject of whoever moved it to the trash. Kept apart from the name so the history can be pseudonymised.
     * @param {string} params.description - What the promotion is for, in the merchant own words.
     * @param {string} params.endsAt - When it stops. Empty means it runs until somebody stops it.
     * @param {boolean} params.exclusive - When true, this promotion applying ends the whole evaluation across every group — the "cannot be combined with anything" printed on a voucher.
     * @param {string} params.groupId - The stacking group this promotion is weighed in. A promotion in no group follows the tenant default.
     * @param {string} params.labelId - The label from the products app's label library (the id of a `badges` row there) the promotion puts on its products while it is scheduled or running, with its own window. Empty (null or an empty string) puts none. Only an offer every shopper can get is labelled: one that needs a code, names a channel, segment, role or market, or asks about the buyer is not.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Sommeraktion", "en": "Summer sale"}`. What a storefront shows; `name` is what a merchant searches by.
     * @param {number} params.limitPerContact - How often one person may redeem it.
     * @param {number} params.limitPerOrganization - How often one company may redeem it. In B2B this is usually what a merchant means by "once per customer".
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.name - What the promotion is called.
     * @param {number} params.priority - Higher goes first. The order decides the money as soon as two effects touch the same amount, and a tie is settled by creation time so one cart never produces two different bills.
     * @param {any} params.productIds - The same, by product id.
     * @param {any} params.productSkus - The products this promotion is about, by SKU, beside those its effects select. What it marks with its label and the product attribute — also when it takes nothing off because the price comes from a dated price list.
     * @param {any} params.productSync - What was last applied to products: the label and window, the products resolved and the ones that named nothing, whether the attribute is set and on which products (`attribute_products`), an attribute products lacks (`attribute_missing`), why the promotion marks nothing (`withheld`: `code`, `audience`, `market`, `buyer_condition`), the products out of stock, `state` (`synced`, `pending` while a large set is still being written, or `failed`) and the error. Written by this app on every write and by the quarter-hourly sweep; never by a caller.
     * @param {string} params.purgeAt - When the daily purge deletes it for good: the moment it was trashed plus the tenant trash retention.
     * @param {string} params.purgeBlockedReason - Why the purge could not delete it for good. Empty unless a purge tried and was refused; cleared on restore.
     * @param {PromotionPatchReach} params.reach - How a buyer arrives at it: `automatic` applies on its own, `code` applies only to a buyer who entered one of its vouchers.
     * @param {any} params.recurrenceDays - Days of the month it runs on: numbers from 1 to 31, or the word `last`. A day a month does not have simply does not occur that month.
     * @param {string} params.recurrenceFrom - Time of day it starts, as HH:MM. A range that crosses midnight is honoured as one range.
     * @param {PromotionPatchRecurrenceKind} params.recurrenceKind - Whether it recurs inside its window, and how: `none`, `weekdays` or `days_of_month`. Never both shapes at once.
     * @param {string} params.recurrenceUntil - Time of day it stops, as HH:MM.
     * @param {any} params.recurrenceWeekdays - Day numbers from 1 (Monday) to 7 (Sunday) the promotion runs on.
     * @param {PromotionPatchReturnBehaviour} params.returnBehaviour - What a return does to this promotion discounts: `reverse_proportionally` gives back what the returned lines carried, `reevaluate` decides again on the goods that were kept. Empty follows the tenant default.
     * @param {boolean} params.searchBestCombination - When true, this promotion is searched against the others that asked for it, and the order giving the buyer most is used. Bounded by a tenant setting; beyond it the stated order is used and the answer says so.
     * @param {string} params.startsAt - When the promotion becomes live. Empty means it is live as soon as it is active.
     * @param {PromotionPatchStatus} params.status - What the merchant set: `draft`, `active`, `paused` or `archived`. What the promotion IS right now also depends on the clock — read `effective_state`.
     * @param {any} params.tags - Free labels a merchant groups promotions by. Carried onto every fact this app publishes.
     * @param {string} params.template - Which template the Cockpit wizard started the promotion from. A record of where it began; nothing reads it.
     * @param {string} params.timezone - The IANA timezone the window and the recurrence are read in. Empty follows the market, then the tenant setting — a merchant means their own midnight.
     * @param {string} params.trashBatch - One id per trash action, shared by everything that went in with it. Restoring brings back exactly that batch.
     * @param {boolean} params.whileInStock - "Solange Vorrat reicht": a product inventories reports with nothing available loses the label and the attribute and is not discounted by this promotion until stock returns.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Promotion>}
     */
    promotionsUpdate(params: { id: string, audienceChannels?: any, audienceRoles?: any, audienceSegments?: any, budgetDiscount?: number, budgetRedemptions?: number, campaignRef?: string, channelId?: string, code?: string, conditionMatch?: PromotionPatchConditionMatch, currency?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, description?: string, endsAt?: string, exclusive?: boolean, groupId?: string, labelId?: string, labels?: any, limitPerContact?: number, limitPerOrganization?: number, metadata?: any, name?: string, priority?: number, productIds?: any, productSkus?: any, productSync?: any, purgeAt?: string, purgeBlockedReason?: string, reach?: PromotionPatchReach, recurrenceDays?: any, recurrenceFrom?: string, recurrenceKind?: PromotionPatchRecurrenceKind, recurrenceUntil?: string, recurrenceWeekdays?: any, returnBehaviour?: PromotionPatchReturnBehaviour, searchBestCombination?: boolean, startsAt?: string, status?: PromotionPatchStatus, tags?: any, template?: string, timezone?: string, trashBatch?: string, whileInStock?: boolean, idempotencyKey?: string }): Promise<Models.Promotion> {
        Client.onlyParams(arguments, ['id', 'audienceChannels', 'audienceRoles', 'audienceSegments', 'budgetDiscount', 'budgetRedemptions', 'campaignRef', 'channelId', 'code', 'conditionMatch', 'currency', 'deletedAt', 'deletedBy', 'deletedById', 'description', 'endsAt', 'exclusive', 'groupId', 'labelId', 'labels', 'limitPerContact', 'limitPerOrganization', 'metadata', 'name', 'priority', 'productIds', 'productSkus', 'productSync', 'purgeAt', 'purgeBlockedReason', 'reach', 'recurrenceDays', 'recurrenceFrom', 'recurrenceKind', 'recurrenceUntil', 'recurrenceWeekdays', 'returnBehaviour', 'searchBestCombination', 'startsAt', 'status', 'tags', 'template', 'timezone', 'trashBatch', 'whileInStock', 'idempotencyKey']);
        const id = params?.id;
        const audienceChannels = params?.audienceChannels;
        const audienceRoles = params?.audienceRoles;
        const audienceSegments = params?.audienceSegments;
        const budgetDiscount = params?.budgetDiscount;
        const budgetRedemptions = params?.budgetRedemptions;
        const campaignRef = params?.campaignRef;
        const channelId = params?.channelId;
        const code = params?.code;
        const conditionMatch = params?.conditionMatch;
        const currency = params?.currency;
        const deletedAt = params?.deletedAt;
        const deletedBy = params?.deletedBy;
        const deletedById = params?.deletedById;
        const description = params?.description;
        const endsAt = params?.endsAt;
        const exclusive = params?.exclusive;
        const groupId = params?.groupId;
        const labelId = params?.labelId;
        const labels = params?.labels;
        const limitPerContact = params?.limitPerContact;
        const limitPerOrganization = params?.limitPerOrganization;
        const metadata = params?.metadata;
        const name = params?.name;
        const priority = params?.priority;
        const productIds = params?.productIds;
        const productSkus = params?.productSkus;
        const productSync = params?.productSync;
        const purgeAt = params?.purgeAt;
        const purgeBlockedReason = params?.purgeBlockedReason;
        const reach = params?.reach;
        const recurrenceDays = params?.recurrenceDays;
        const recurrenceFrom = params?.recurrenceFrom;
        const recurrenceKind = params?.recurrenceKind;
        const recurrenceUntil = params?.recurrenceUntil;
        const recurrenceWeekdays = params?.recurrenceWeekdays;
        const returnBehaviour = params?.returnBehaviour;
        const searchBestCombination = params?.searchBestCombination;
        const startsAt = params?.startsAt;
        const status = params?.status;
        const tags = params?.tags;
        const template = params?.template;
        const timezone = params?.timezone;
        const trashBatch = params?.trashBatch;
        const whileInStock = params?.whileInStock;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof audienceChannels !== 'undefined') {
            apiPayload['audience_channels'] = audienceChannels;
        }
        if (typeof audienceRoles !== 'undefined') {
            apiPayload['audience_roles'] = audienceRoles;
        }
        if (typeof audienceSegments !== 'undefined') {
            apiPayload['audience_segments'] = audienceSegments;
        }
        if (typeof budgetDiscount !== 'undefined') {
            apiPayload['budget_discount'] = budgetDiscount;
        }
        if (typeof budgetRedemptions !== 'undefined') {
            apiPayload['budget_redemptions'] = budgetRedemptions;
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof conditionMatch !== 'undefined') {
            apiPayload['condition_match'] = conditionMatch;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof deletedAt !== 'undefined') {
            apiPayload['deleted_at'] = deletedAt;
        }
        if (typeof deletedBy !== 'undefined') {
            apiPayload['deleted_by'] = deletedBy;
        }
        if (typeof deletedById !== 'undefined') {
            apiPayload['deleted_by_id'] = deletedById;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof endsAt !== 'undefined') {
            apiPayload['ends_at'] = endsAt;
        }
        if (typeof exclusive !== 'undefined') {
            apiPayload['exclusive'] = exclusive;
        }
        if (typeof groupId !== 'undefined') {
            apiPayload['group_id'] = groupId;
        }
        if (typeof labelId !== 'undefined') {
            apiPayload['label_id'] = labelId;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof limitPerContact !== 'undefined') {
            apiPayload['limit_per_contact'] = limitPerContact;
        }
        if (typeof limitPerOrganization !== 'undefined') {
            apiPayload['limit_per_organization'] = limitPerOrganization;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
        }
        if (typeof productSkus !== 'undefined') {
            apiPayload['product_skus'] = productSkus;
        }
        if (typeof productSync !== 'undefined') {
            apiPayload['product_sync'] = productSync;
        }
        if (typeof purgeAt !== 'undefined') {
            apiPayload['purge_at'] = purgeAt;
        }
        if (typeof purgeBlockedReason !== 'undefined') {
            apiPayload['purge_blocked_reason'] = purgeBlockedReason;
        }
        if (typeof reach !== 'undefined') {
            apiPayload['reach'] = reach;
        }
        if (typeof recurrenceDays !== 'undefined') {
            apiPayload['recurrence_days'] = recurrenceDays;
        }
        if (typeof recurrenceFrom !== 'undefined') {
            apiPayload['recurrence_from'] = recurrenceFrom;
        }
        if (typeof recurrenceKind !== 'undefined') {
            apiPayload['recurrence_kind'] = recurrenceKind;
        }
        if (typeof recurrenceUntil !== 'undefined') {
            apiPayload['recurrence_until'] = recurrenceUntil;
        }
        if (typeof recurrenceWeekdays !== 'undefined') {
            apiPayload['recurrence_weekdays'] = recurrenceWeekdays;
        }
        if (typeof returnBehaviour !== 'undefined') {
            apiPayload['return_behaviour'] = returnBehaviour;
        }
        if (typeof searchBestCombination !== 'undefined') {
            apiPayload['search_best_combination'] = searchBestCombination;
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
        if (typeof template !== 'undefined') {
            apiPayload['template'] = template;
        }
        if (typeof timezone !== 'undefined') {
            apiPayload['timezone'] = timezone;
        }
        if (typeof trashBatch !== 'undefined') {
            apiPayload['trash_batch'] = trashBatch;
        }
        if (typeof whileInStock !== 'undefined') {
            apiPayload['while_in_stock'] = whileInStock;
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
     * The rows of the condition list, built into the tree the engine evaluates, with the depth it reaches. What an editor renders and what a reader checks an offer against.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionConditionTree>}
     */
    promotionsConditions(params: { id: string }): Promise<Models.PromotionConditionTree> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/conditions'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * An empty group holds for nothing or for everything, so whichever a merchant meant, one of the two silently ruins the promotion. This finds those, and a tree deeper than the tenant allows, before a shopper does.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionConditionCheck>}
     */
    promotionsConditionsCheck(params: { id: string, idempotencyKey?: string }): Promise<Models.PromotionConditionCheck> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/conditions/check'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A draft with everything the promotion says about itself, under a new code, plus the parts asked for: `conditions` (the whole tree) and `effects`. Vouchers, redemptions and the budget used are never copied — they are what happened to the original. Answers the new promotion with `copied` counting what came along.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.code - The code of the copy. Unique per tenant, including the trash.
     * @param {PromotionCopyRequestParts[]} params.parts - What comes along. Omitted means both.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionCopy>}
     */
    promotionsCopy(params: { id: string, code: string, parts?: PromotionCopyRequestParts[], idempotencyKey?: string }): Promise<Models.PromotionCopy> {
        Client.onlyParams(arguments, ['id', 'code', 'parts', 'idempotencyKey']);
        const id = params?.id;
        const code = params?.code;
        const parts = params?.parts;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/copy'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof parts !== 'undefined') {
            apiPayload['parts'] = parts;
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
     * Sets the end of a running, scheduled or paused promotion — now, or at a later date — and nothing else, so its redemptions stay as they are. Holds open carts carry keep counting, unless `honour_reservations` is false and it ends now: then they are given back as expired.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.at - When it ends, for `when: at`. Not in the past.
     * @param {boolean} params.honourReservations - Whether holds open carts carry may still be committed (default true).
     * @param {PromotionEndRequestWhen} params.when - Now (default) or at the date in `at`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionEnded>}
     */
    promotionsEnd(params: { id: string, at?: string, honourReservations?: boolean, when?: PromotionEndRequestWhen, idempotencyKey?: string }): Promise<Models.PromotionEnded> {
        Client.onlyParams(arguments, ['id', 'at', 'honourReservations', 'when', 'idempotencyKey']);
        const id = params?.id;
        const at = params?.at;
        const honourReservations = params?.honourReservations;
        const when = params?.when;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/end'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof at !== 'undefined') {
            apiPayload['at'] = at;
        }
        if (typeof honourReservations !== 'undefined') {
            apiPayload['honour_reservations'] = honourReservations;
        }
        if (typeof when !== 'undefined') {
            apiPayload['when'] = when;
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
     * Running or scheduled promotions whose window overlaps this one, that act on the same kind of amount (goods or shipping) and share a market — a promotion in no market is in every one. Each says when and where they meet, and how they combine by exclusivity and priority.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionOverlaps>}
     */
    promotionsOverlaps(params: { id: string }): Promise<Models.PromotionOverlaps> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/overlaps'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Two panels of German sentences for the Cockpit record: `effect` (the sentence, every effect, the goods, whether it combines) and `runtime` (state against release, time left, budget used, a forecast of when the budget runs out at the current pace, and how many carts hold it now). `usage` carries the discount budget, the redemption ceiling and the runtime as rows of label and value with the share gone, worded in the caller language (Accept-Language; German unless English is asked for), the carts holding it as a `footer` row.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionOverview>}
     */
    promotionsOverview(params: { id: string }): Promise<Models.PromotionOverview> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/overview'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Clears the trash marks on the promotion. Its conditions, effects, bundles, vouchers and batches were never touched, so they come back with it, and it applies again exactly as it did before — in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionRestoreResult>}
     */
    promotionsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.PromotionRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Two facts, never one: the state a merchant set, and what the clock has made of it. A surface showing only the first tells a merchant their finished campaign is still running. Also reports whether any buyer can reach it, and what is left of its budget.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionState>}
     */
    promotionsState(params: { id: string }): Promise<Models.PromotionState> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/state'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Redemptions committed per day, and of those the ones later taken back (a cancellation or a return) on the day they were taken back, in the promotion time zone (Europe/Berlin when it names none) — from the first such day to the last with every day between, at most the latest 60 days.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionTimeline>}
     */
    promotionsTimeline(params: { id: string }): Promise<Models.PromotionTimeline> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/promotions/{id}/timeline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Sales Portal and the Sales Companion: the released promotions running now or starting later, running first (the one ending soonest on top), then the coming ones (the next first), the whole list in one answer. Each with its title, window, state, what it gives and what it asks in words (`lang` or Accept-Language, de unless en), the segments, roles and channels it is limited to, its markets, and whether it needs a code — with a code meant to be passed on when there is one (not from a batch, not issued or held for a buyer, needing no reservation). Never a budget, a counter, a result, the description, a draft, a paused, ended or archived promotion, or one whose budget is used up. With `organization_id`: only the promotions that customer fits and has not used, with a code issued to it, if any; an organization outside a sales user's data scope fits none. A SALES USER (a caller the Sales Portal or the Sales Companion asserts) needs revenexx.promotions.read.
     *
     * @param {string} params.state - `running`, `scheduled`, or both comma-separated (default both).
     * @param {string} params.organizationId - Only the promotions this customer fits and has not used.
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesPromotions>}
     */
    promotionsSalesList(params?: { state?: string, organizationId?: string, lang?: Lang }): Promise<Models.SalesPromotions> {
        Client.onlyParams(arguments, ['state', 'organizationId', 'lang']);
        const state = params?.state;
        const organizationId = params?.organizationId;
        const lang = params?.lang;


        const apiPath = '/v1/promotions/sales/promotions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "lang", lang);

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
     * The organizations in the caller's data scope (for revenexx.promotions.read) that fit a running or coming promotion and have not used it. Fits: the segments, figures (revenue, order count, first order) and loyalty tiers the promotion asks about hold for the organization; what only the order decides — the cart, the market, the channel, the role of the contact who orders — counts as still possible and is named in `decided_at_order`. Used: a committed redemption, or a hold still live. An organization whose figures customers or loyalty could not tell is counted in `undetermined`, never listed. At most 500 organizations are judged; `complete` is false when the scope held more. A code issued to the organization comes along. A promotion a sales user may not see (draft, paused, ended, archived, budget used up, in the trash) is a 404. A SALES USER needs revenexx.promotions.read.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesPromotionCustomers>}
     */
    promotionsSalesCustomers(params: { id: string, lang?: Lang }): Promise<Models.SalesPromotionCustomers> {
        Client.onlyParams(arguments, ['id', 'lang']);
        const id = params?.id;
        const lang = params?.lang;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/promotions/sales/promotions/{id}/customers'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);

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
     * For the Cockpit's marketing start page „Was steht an?“: the promotions running now (with how many are scheduled and how many ended this month) and this month's revenue of orders with a promotion, each order once, as KPIs; drafts meant to run by the end of the window but not released, and running promotions whose discount budget is used up or nearly so, as things that need attention; released promotions starting or ending inside the window as upcoming. Plain strings in the language of `lang` or Accept-Language (de unless en). Days are read in each promotion's time zone, Berlin when it names none.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; today when left out.
     * @param {string} params.to - End of the start page's window; 14 days after `from` when left out.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PromotionSummary>}
     */
    promotionsSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.PromotionSummary> {
        Client.onlyParams(arguments, ['lang', 'from', 'to']);
        const lang = params?.lang;
        const from = params?.from;
        const to = params?.to;


        const apiPath = '/v1/promotions/summary';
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
