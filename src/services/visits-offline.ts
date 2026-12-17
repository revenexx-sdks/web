import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class VisitsOffline {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The caller's appointments of the next 14 days, open visits, open tasks, own activities of the last 30 days, templates, value lists and the recording policy, with the time it was made.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.OfflineBundle>}
     */
    visitsOfflineBundle(): Promise<Models.OfflineBundle> {

        const apiPath = '/v1/visits/offline-bundle';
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
