import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsVocabulariesGetName } from '../enums/visits-vocabularies-get-name';
import { VisitsVocabularyValuesListVocabulary } from '../enums/visits-vocabulary-values-list-vocabulary';
import { VocabularyValueCreateVocabulary } from '../enums/vocabulary-value-create-vocabulary';
import { VocabularyValueUpdateVocabulary } from '../enums/vocabulary-value-update-vocabulary';

export class VisitsTemplates {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Idempotent: creates what is missing and keeps what the tenant changed.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsSeeded>}
     */
    visitsDefaults(params?: { idempotencyKey?: string }): Promise<Models.VisitsSeeded> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/visits/defaults';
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
     * The tenant's report templates; seeded with one default on first read.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {boolean} params.active - Only active (true) or inactive (false).
     * @param {string} params.code - Only this code.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReportTemplateList>}
     */
    visitsTemplatesList(params?: { limit?: number, offset?: number, active?: boolean, code?: string }): Promise<Models.ReportTemplateList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'active', 'code']);
        const limit = params?.limit;
        const offset = params?.offset;
        const active = params?.active;
        const code = params?.code;


        const apiPath = '/v1/visits/report-templates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "code", code);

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
     * Cockpit users only. Fields are checked by name.
     *
     * @param {string} params.code - A short code, fixed once created.
     * @param {string} params.name - The name.
     * @param {boolean} params.active - Offered for new reports.
     * @param {({ key: string; label?: object | string; options?: any[]; required?: boolean; type: 'text' | 'long_text' | 'select' | 'multi_select' | 'number' | 'boolean' | 'rating' | 'date' | 'photo' })[]} params.fields - The form.
     * @param {boolean} params.isDefault - Make it the default.
     * @param {object} params.labels - Names per language.
     * @param {number} params.position - Order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReportTemplate>}
     */
    visitsTemplatesCreate(params: { code: string, name: string, active?: boolean, fields?: ({ key: string; label?: object | string; options?: any[]; required?: boolean; type: 'text' | 'long_text' | 'select' | 'multi_select' | 'number' | 'boolean' | 'rating' | 'date' | 'photo' })[], isDefault?: boolean, labels?: object, position?: number, idempotencyKey?: string }): Promise<Models.ReportTemplate> {
        Client.onlyParams(arguments, ['code', 'name', 'active', 'fields', 'isDefault', 'labels', 'position', 'idempotencyKey']);
        const code = params?.code;
        const name = params?.name;
        const active = params?.active;
        const fields = params?.fields;
        const isDefault = params?.isDefault;
        const labels = params?.labels;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/visits/report-templates';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof fields !== 'undefined') {
            apiPayload['fields'] = fields;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
     * Refused with 409 template_in_use once a report was filled with it; switch it inactive instead.
     *
     * @param {string} params.id - The template.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deleted>}
     */
    visitsTemplatesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.Deleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/report-templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One template.
     *
     * @param {string} params.id - The template.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReportTemplate>}
     */
    visitsTemplatesGet(params: { id: string }): Promise<Models.ReportTemplate> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/report-templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Cockpit users only. Changing the fields raises the template version; reports keep the version they were filled with.
     *
     * @param {string} params.id - The template.
     * @param {boolean} params.active - Offered for new reports.
     * @param {string} params.code - A short code, fixed once created.
     * @param {({ key: string; label?: object | string; options?: any[]; required?: boolean; type: 'text' | 'long_text' | 'select' | 'multi_select' | 'number' | 'boolean' | 'rating' | 'date' | 'photo' })[]} params.fields - The form.
     * @param {boolean} params.isDefault - Make it the default.
     * @param {object} params.labels - Names per language.
     * @param {string} params.name - The name.
     * @param {number} params.position - Order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReportTemplate>}
     */
    visitsTemplatesUpdate(params: { id: string, active?: boolean, code?: string, fields?: ({ key: string; label?: object | string; options?: any[]; required?: boolean; type: 'text' | 'long_text' | 'select' | 'multi_select' | 'number' | 'boolean' | 'rating' | 'date' | 'photo' })[], isDefault?: boolean, labels?: object, name?: string, position?: number, idempotencyKey?: string }): Promise<Models.ReportTemplate> {
        Client.onlyParams(arguments, ['id', 'active', 'code', 'fields', 'isDefault', 'labels', 'name', 'position', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const code = params?.code;
        const fields = params?.fields;
        const isDefault = params?.isDefault;
        const labels = params?.labels;
        const name = params?.name;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/report-templates/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof fields !== 'undefined') {
            apiPayload['fields'] = fields;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
     * purpose and outcome.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsVocabularyIndex>}
     */
    visitsVocabulariesList(): Promise<Models.VisitsVocabularyIndex> {

        const apiPath = '/v1/visits/vocabularies';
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
     * The words of purpose or outcome, for pickers.
     *
     * @param {VisitsVocabulariesGetName} params.name - purpose or outcome.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsVocabulary>}
     */
    visitsVocabulariesGet(params: { name: VisitsVocabulariesGetName }): Promise<Models.VisitsVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/visits/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
     * The editable rows behind purpose and outcome.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsVocabularyValuesListVocabulary} params.vocabulary - Only this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyValueList>}
     */
    visitsVocabularyValuesList(params?: { limit?: number, offset?: number, vocabulary?: VisitsVocabularyValuesListVocabulary }): Promise<Models.VocabularyValueList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'vocabulary']);
        const limit = params?.limit;
        const offset = params?.offset;
        const vocabulary = params?.vocabulary;


        const apiPath = '/v1/visits/vocabulary-values';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "vocabulary", vocabulary);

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
     * Cockpit users only.
     *
     * @param {string} params.code - The code, fixed once created.
     * @param {VocabularyValueCreateVocabulary} params.vocabulary - The list.
     * @param {boolean} params.active - Offered for new visits.
     * @param {object} params.labels - Labels per language.
     * @param {number} params.position - Order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsVocabularyValue>}
     */
    visitsVocabularyValuesCreate(params: { code: string, vocabulary: VocabularyValueCreateVocabulary, active?: boolean, labels?: object, position?: number, idempotencyKey?: string }): Promise<Models.VisitsVocabularyValue> {
        Client.onlyParams(arguments, ['code', 'vocabulary', 'active', 'labels', 'position', 'idempotencyKey']);
        const code = params?.code;
        const vocabulary = params?.vocabulary;
        const active = params?.active;
        const labels = params?.labels;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof vocabulary === 'undefined') {
            throw new RevenexxException('Missing required parameter: "vocabulary"');
        }

        const apiPath = '/v1/visits/vocabulary-values';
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
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof vocabulary !== 'undefined') {
            apiPayload['vocabulary'] = vocabulary;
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
     * Refused with 409 value_in_use once a visit uses it.
     *
     * @param {string} params.id - The word.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedValue>}
     */
    visitsVocabularyValuesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedValue> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/vocabulary-values/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One word.
     *
     * @param {string} params.id - The word.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsVocabularyValue>}
     */
    visitsVocabularyValuesGet(params: { id: string }): Promise<Models.VisitsVocabularyValue> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/vocabulary-values/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Labels, order and active; the code is fixed.
     *
     * @param {string} params.id - The word.
     * @param {boolean} params.active - Offered for new visits.
     * @param {string} params.code - The code, fixed once created.
     * @param {object} params.labels - Labels per language.
     * @param {number} params.position - Order.
     * @param {VocabularyValueUpdateVocabulary} params.vocabulary - The list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VisitsVocabularyValue>}
     */
    visitsVocabularyValuesUpdate(params: { id: string, active?: boolean, code?: string, labels?: object, position?: number, vocabulary?: VocabularyValueUpdateVocabulary, idempotencyKey?: string }): Promise<Models.VisitsVocabularyValue> {
        Client.onlyParams(arguments, ['id', 'active', 'code', 'labels', 'position', 'vocabulary', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const code = params?.code;
        const labels = params?.labels;
        const position = params?.position;
        const vocabulary = params?.vocabulary;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/vocabulary-values/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof vocabulary !== 'undefined') {
            apiPayload['vocabulary'] = vocabulary;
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
