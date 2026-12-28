import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class MailingsRecipients {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?mailing_id=` for one mailing, `?outcome=` for one outcome. Written by the send pipeline only.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.mailingId - Keep only rows whose `mailing_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.email - Keep only rows whose `email` equals this.
     * @param {string} params.outcome - Keep only rows whose `outcome` equals this.
     * @param {string} params.reason - Keep only rows whose `reason` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.messageId - Keep only rows whose `message_id` equals this.
     * @param {string} params.variantId - Keep only rows whose `variant_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.MailingRecipient[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    mailingsRecipientsList(params?: { limit?: number, offset?: number, order?: string, id?: string, mailingId?: string, contactId?: string, email?: string, outcome?: string, reason?: string, market?: string, messageId?: string, variantId?: string }): Promise<{ items?: Models.MailingRecipient[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'mailingId', 'contactId', 'email', 'outcome', 'reason', 'market', 'messageId', 'variantId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const mailingId = params?.mailingId;
        const contactId = params?.contactId;
        const email = params?.email;
        const outcome = params?.outcome;
        const reason = params?.reason;
        const market = params?.market;
        const messageId = params?.messageId;
        const variantId = params?.variantId;


        const apiPath = '/v1/mailings/recipients';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "mailing_id", mailingId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "outcome", outcome);
        Client.appendQuery(uri, "reason", reason);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "message_id", messageId);
        Client.appendQuery(uri, "variant_id", variantId);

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
     * Returns one recipient row: one address of one mailing, with its `outcome`, the `reason` when it was not sent to and, where there are any, the voucher code and message id. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingRecipient>}
     */
    mailingsRecipientsGet(params: { id: string }): Promise<Models.MailingRecipient> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/mailings/recipients/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
