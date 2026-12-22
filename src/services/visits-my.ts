import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class VisitsMy {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The caller's own appointments of the day in time order, tasks due by its end, open visits, and busy times.
     *
     * @param {string} params.date - The day; default today.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Agenda>}
     */
    visitsAgendaDay(params?: { date?: string }): Promise<Models.Agenda> {
        Client.onlyParams(arguments, ['date']);
        const date = params?.date;


        const apiPath = '/v1/visits/agenda';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "date", date);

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
     * Every recording in plain words, whether it is on, who can see it, and the retention period. No setting switches this answer off.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.RecordingStatement>}
     */
    visitsMyRecording(): Promise<Models.RecordingStatement> {

        const apiPath = '/v1/visits/my/recording';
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
