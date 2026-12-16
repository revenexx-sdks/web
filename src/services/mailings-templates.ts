import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class MailingsTemplates {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The saved marketing contents of the mail editor, each named by the mail it belongs to, so a variant picks another content by name rather than by key.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingTemplateOptions>}
     */
    mailingsTemplatesList(): Promise<Models.MailingTemplateOptions> {

        const apiPath = '/v1/mailings/templates';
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
