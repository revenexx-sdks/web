import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class MailingsVariants {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?mailing_id=` for the variants of one mailing. Each row carries its share, the content it overrides, whether it won and its figures.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.mailingId - Keep only rows whose `mailing_id` equals this.
     * @param {string} params.isWinner - Keep only rows whose `is_winner` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.MailingVariant[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    mailingsVariantsList(params?: { limit?: number, offset?: number, order?: string, id?: string, mailingId?: string, isWinner?: string }): Promise<{ items?: Models.MailingVariant[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'mailingId', 'isWinner']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const mailingId = params?.mailingId;
        const isWinner = params?.isWinner;


        const apiPath = '/v1/mailings/variants';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "mailing_id", mailingId);
        Client.appendQuery(uri, "is_winner", isWinner);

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
     * A mailing with two to five variants is an A/B test. A variant overrides the subject, the preview text or the template and takes the rest from the mailing. Only while the mailing is a draft (or cancelled or failed with nobody reached).
     *
     * @param {string} params.mailingId - The mailing this row belongs to.
     * @param {string} params.label - What the variant is called, e.g. A. Empty on create: the next free letter.
     * @param {number} params.position - Its place among the variants; on a tie the first wins.
     * @param {string} params.previewText - Its preview text. Empty: the mailing preview text.
     * @param {number} params.share - Percent of the audience that receives this variant, 1 to 100; all variants together at most 100. Omitted on create: the mailing `ab_test_share` (20 by default), or what is left.
     * @param {string} params.subject - Its subject line. Empty: the mailing subject.
     * @param {string} params.templateKey - Its marketing template. Empty: the mailing template.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingVariant>}
     */
    mailingsVariantsCreate(params: { mailingId: string, label?: string, position?: number, previewText?: string, share?: number, subject?: string, templateKey?: string, idempotencyKey?: string }): Promise<Models.MailingVariant> {
        Client.onlyParams(arguments, ['mailingId', 'label', 'position', 'previewText', 'share', 'subject', 'templateKey', 'idempotencyKey']);
        const mailingId = params?.mailingId;
        const label = params?.label;
        const position = params?.position;
        const previewText = params?.previewText;
        const share = params?.share;
        const subject = params?.subject;
        const templateKey = params?.templateKey;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof mailingId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "mailingId"');
        }

        const apiPath = '/v1/mailings/variants';
        const apiPayload: Payload = {};
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof mailingId !== 'undefined') {
            apiPayload['mailing_id'] = mailingId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof previewText !== 'undefined') {
            apiPayload['preview_text'] = previewText;
        }
        if (typeof share !== 'undefined') {
            apiPayload['share'] = share;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof templateKey !== 'undefined') {
            apiPayload['template_key'] = templateKey;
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
     * Only while the mailing is open. A mailing left with one variant does not pass the checklist; with none it is a mailing without a test.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    mailingsVariantsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/mailings/variants/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one A/B variant with its share, the content it overrides, whether it won and its figures. An empty override means the variant takes that value from the mailing. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingVariant>}
     */
    mailingsVariantsGet(params: { id: string }): Promise<Models.MailingVariant> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/mailings/variants/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One field or the whole row as read back: id, mailing_id, figures and timestamps are ignored. Only while the mailing is open.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.label - What the variant is called, e.g. A. Empty on create: the next free letter.
     * @param {number} params.position - Its place among the variants; on a tie the first wins.
     * @param {string} params.previewText - Its preview text. Empty: the mailing preview text.
     * @param {number} params.share - Percent of the audience that receives this variant, 1 to 100; all variants together at most 100. Omitted on create: the mailing `ab_test_share` (20 by default), or what is left.
     * @param {string} params.subject - Its subject line. Empty: the mailing subject.
     * @param {string} params.templateKey - Its marketing template. Empty: the mailing template.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingVariant>}
     */
    mailingsVariantsUpdate(params: { id: string, label?: string, position?: number, previewText?: string, share?: number, subject?: string, templateKey?: string, idempotencyKey?: string }): Promise<Models.MailingVariant> {
        Client.onlyParams(arguments, ['id', 'label', 'position', 'previewText', 'share', 'subject', 'templateKey', 'idempotencyKey']);
        const id = params?.id;
        const label = params?.label;
        const position = params?.position;
        const previewText = params?.previewText;
        const share = params?.share;
        const subject = params?.subject;
        const templateKey = params?.templateKey;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/mailings/variants/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof label !== 'undefined') {
            apiPayload['label'] = label;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof previewText !== 'undefined') {
            apiPayload['preview_text'] = previewText;
        }
        if (typeof share !== 'undefined') {
            apiPayload['share'] = share;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof templateKey !== 'undefined') {
            apiPayload['template_key'] = templateKey;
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
     * While the variants go out or the test waits, under any rule: the variant becomes the winner, decided by hand, and the rest of the audience receives it with the next send run.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingVariantWinResult>}
     */
    mailingsVariantsWin(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.MailingVariantWinResult> {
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

        const apiPath = '/v1/mailings/variants/{id}/win'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
