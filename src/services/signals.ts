import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Signals {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Permanently deletes hints that were done, dismissed or resolved longer ago than the tenant setting `retention_days` (default 90), and briefings of that age. Open and snoozed hints are kept. Once a hint is deleted, the same cause can raise it again. One call deletes at most 5000 hints of each closed state. A sales user is refused with 403 `operators_only`.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsCleanup>}
     */
    signalsCleanup(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsCleanup> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/cleanup';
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
     * Returns the open and snoozed hints of all customers, by priority and then newest first. `unassigned=true` keeps only the hints nobody has been given. `page.total` is the number of hints that match; at most 5000 are read. A sales user is refused with 403 `operators_only`.
     *
     * @param {boolean} params.unassigned - Only the hints of customers nobody carries.
     * @param {number} params.limit - Page size (default 100).
     * @param {number} params.offset - Row offset.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsOpenHints>}
     */
    signalsHintsList(params?: { unassigned?: boolean, limit?: number, offset?: number }): Promise<Models.SignalsOpenHints> {
        Client.onlyParams(arguments, ['unassigned', 'limit', 'offset']);
        const unassigned = params?.unassigned;
        const limit = params?.limit;
        const offset = params?.offset;


        const apiPath = '/v1/signals/hints';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "unassigned", unassigned);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * Makes the Cockpit user the recipient of an unassigned hint, so it appears among their own hints. A hint that is closed or unknown answers 404, and one that already has a recipient 409 `not_unassigned`. A sales user is refused with 403 `operators_only`.
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsHintsTake(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint> {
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

        const apiPath = '/v1/signals/hints/{id}/take'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Off until the tenant switches the setting briefing_enabled on. Without the switch or a model the text is null and the list stands alone; status says why.
     *
     * @param {string} params.locale - The language of the text, e.g. de or en (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsBriefing>}
     */
    signalsMyBriefingGet(params?: { locale?: string }): Promise<Models.SignalsBriefing> {
        Client.onlyParams(arguments, ['locale']);
        const locale = params?.locale;


        const apiPath = '/v1/signals/my/briefing';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "locale", locale);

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
     * Answers a signed-in sales user, or a Cockpit user the gateway names; anyone else is refused with 403 person_unknown.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMyHints>}
     */
    signalsMyHintsList(): Promise<Models.SignalsMyHints> {

        const apiPath = '/v1/signals/my/hints';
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
     * Returns one hint of the caller with the figures that caused it in `facts`, closed hints included. An unknown id and another person's hint both answer 404. A call that names no person is refused with 403 `person_unknown`.
     *
     * @param {string} params.id - The id of a hint.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsGet(params: { id: string }): Promise<Models.SignalsHint> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/signals/my/hints/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Closes the hint with state `dismissed`, for a hint the caller will not act on. The same cause does not raise a new hint for the caller while the closed one is kept. A hint that is already closed is refused with 409 `hint_closed`, and another person's hint answers 404.
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsDismiss(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint> {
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

        const apiPath = '/v1/signals/my/hints/{id}/dismiss'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Closes the hint with state `done`. The same cause does not raise a new hint for the caller while the closed one is kept. A hint that is already closed is refused with 409 `hint_closed`, and another person's hint answers 404.
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsDone(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint> {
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

        const apiPath = '/v1/signals/my/hints/{id}/done'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Hides the hint from the caller's list until the given moment; send `until` or `hours`, and `until` wins when both are sent. A missing, past or more than 30 days distant moment is refused with 400 `invalid_value`. Snoozing a snoozed hint replaces the moment. A closed hint is refused with 409 `hint_closed`, and another person's hint answers 404.
     *
     * @param {string} params.id - The id of a hint.
     * @param {number} params.hours - Or how many hours from now.
     * @param {string} params.until - When the hint comes back.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsSnooze(params: { id: string, hours?: number, until?: string, idempotencyKey?: string }): Promise<Models.SignalsHint> {
        Client.onlyParams(arguments, ['id', 'hours', 'until', 'idempotencyKey']);
        const id = params?.id;
        const hours = params?.hours;
        const until = params?.until;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/signals/my/hints/{id}/snooze'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof hours !== 'undefined') {
            apiPayload['hours'] = hours;
        }
        if (typeof until !== 'undefined') {
            apiPayload['until'] = until;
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
     * Returns the keys of the rules the caller has muted, in rule order; the list is empty when none is muted. A call that names no person is refused with 403 `person_unknown`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMutes>}
     */
    signalsMyMutesGet(): Promise<Models.SignalsMutes> {

        const apiPath = '/v1/signals/my/mutes';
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
     * Replaces the caller's muted rules with the list sent, so send every rule that should stay muted; an empty list unmutes all. A muted rule creates no new hint for the caller, and hints already open stay. A missing list or an unknown key is refused with 400 `invalid_value`, and a call that names no person with 403 `person_unknown`.
     *
     * @param {string[]} params.rules - The rule keys to mute; the rest are unmuted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMutes>}
     */
    signalsMyMutesUpdate(params: { rules: string[], idempotencyKey?: string }): Promise<Models.SignalsMutes> {
        Client.onlyParams(arguments, ['rules', 'idempotencyKey']);
        const rules = params?.rules;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof rules === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rules"');
        }

        const apiPath = '/v1/signals/my/mutes';
        const apiPayload: Payload = {};
        if (typeof rules !== 'undefined') {
            apiPayload['rules'] = rules;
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
     * Seeds the ten rules when the tenant has none. A rule whose app is not installed, or whose read the tenant did not consent to, is answered as unavailable with the app it needs.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRuleList>}
     */
    signalsRulesList(): Promise<Models.SignalsRuleList> {

        const apiPath = '/v1/signals/rules';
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
     * Creates the rows of the rules the tenant does not have yet, with the shipped thresholds and priority, and switched on. A rule that already has a row stays untouched, so a repeat answers `seeded` 0. A sales user is refused with 403 `operators_only`.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRulesSeeded>}
     */
    signalsRulesDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsRulesSeeded> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/rules/defaults';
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
     * The write of the Cockpit form Signals › Rules › one rule. A null for a threshold the rule does not have is dropped (the form nulls the fields it hides); a value for one is refused (400 not_a_threshold_of_this_rule), so is one out of range (400 invalid_threshold) and a rule other than the row's (400 rule_mismatch). Answers the row as stored.
     *
     * @param {string} params.id - The id of a stored rule row (rule_settings).
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} params.enabled - On or off.
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {number} params.priority - 1 to 99; 1 is the highest.
     * @param {string} params.rule - The row's rule key; read only.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRuleSettings>}
     */
    signalsRulesSettingsUpdate(params: { id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string }): Promise<Models.SignalsRuleSettings> {
        Client.onlyParams(arguments, ['id', 'days', 'enabled', 'factor', 'minOrders', 'minValue', 'percent', 'priority', 'rule', 'idempotencyKey']);
        const id = params?.id;
        const days = params?.days;
        const enabled = params?.enabled;
        const factor = params?.factor;
        const minOrders = params?.minOrders;
        const minValue = params?.minValue;
        const percent = params?.percent;
        const priority = params?.priority;
        const rule = params?.rule;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/signals/rules/{id}/settings'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof rule !== 'undefined') {
            apiPayload['rule'] = rule;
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
     * Returns one rule with its switch, priority, current and shipped thresholds, and whether the apps it reads can be read now. Like the list, it first creates any missing rule rows. A key that is not one of the ten rules answers 404 `unknown_rule`.
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     */
    signalsRulesGet(params: { rule: string }): Promise<Models.SignalsRule> {
        Client.onlyParams(arguments, ['rule']);
        const rule = params?.rule;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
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
     * A threshold the rule does not have is refused (400 not_a_threshold_of_this_rule), and so is one out of range (400 invalid_threshold).
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} params.enabled - On or off.
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {number} params.priority - 1 to 99; 1 is the highest.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     */
    signalsRulesUpdate(params: { rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string }): Promise<Models.SignalsRule> {
        Client.onlyParams(arguments, ['rule', 'days', 'enabled', 'factor', 'minOrders', 'minValue', 'percent', 'priority', 'idempotencyKey']);
        const rule = params?.rule;
        const days = params?.days;
        const enabled = params?.enabled;
        const factor = params?.factor;
        const minOrders = params?.minOrders;
        const minValue = params?.minValue;
        const percent = params?.percent;
        const priority = params?.priority;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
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
     * Tries the stored rule with the thresholds in the body, also when the rule is off. `count` leaves out hints that already exist for the same cause and person, and for `promotion_fits` it covers only promotions no run has looked at yet. `count` is null for a rule that fires on events or cannot be read. A threshold the rule does not have is refused with 400 `not_a_threshold_of_this_rule`, one out of range with 400 `invalid_threshold`.
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsDryRunResult>}
     */
    signalsRulesDryRun(params: { rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string }): Promise<Models.SignalsDryRunResult> {
        Client.onlyParams(arguments, ['rule', 'days', 'factor', 'minOrders', 'minValue', 'percent', 'idempotencyKey']);
        const rule = params?.rule;
        const days = params?.days;
        const factor = params?.factor;
        const minOrders = params?.minOrders;
        const minValue = params?.minValue;
        const percent = params?.percent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}/dry-run'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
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
     * Does what the hourly schedule does: opens snoozed hints whose time has passed, creates hints for new causes of the hourly rules and sends the notices that go with them. Open hints whose cause is gone are closed as `resolved`. A rule that is off, unavailable or unreadable is skipped. A sales user is refused with 403 `operators_only`.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRunReport>}
     */
    signalsRun(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsRunReport> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/run';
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
     * A sales user needs revenexx.signals.team.read: at the level all every team is answered, below it only their own team. An operator reads every team and the unassigned count.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsTeamCounts>}
     */
    signalsTeamCounts(): Promise<Models.SignalsTeamCounts> {

        const apiPath = '/v1/signals/team/counts';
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
