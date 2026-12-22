import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ReviewsPrivacy {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Stars and text stay so product figures do not move; name, contact and company are cleared, and the person's review links are removed. The same happens on `customers.contact.deleted` and `marketing_consents.consents.erased`.
     *
     * @param {string} params.contactId - The contact.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ contact_id?: string; requests_removed?: number; reviews_anonymised?: number }>}
     */
    reviewsPrivacyAnonymise(params: { contactId: string, data: object, idempotencyKey?: string }): Promise<{ contact_id?: string; requests_removed?: number; reviews_anonymised?: number }> {
        Client.onlyParams(arguments, ['contactId', 'data', 'idempotencyKey']);
        const contactId = params?.contactId;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/reviews/contacts/{contact_id}/anonymise'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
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
