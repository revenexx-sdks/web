import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysTimeline {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?enrollment_id=` for one person's timeline.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.enrollmentId - Keep only rows whose `enrollment_id` equals this.
     * @param {string} params.journeyId - Keep only rows whose `journey_id` equals this.
     * @param {string} params.version - Keep only rows whose `version` equals this.
     * @param {string} params.stepKey - Keep only rows whose `step_key` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.outcome - Keep only rows whose `outcome` equals this.
     * @param {string} params.eventKey - Keep only rows whose `event_key` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.EnrollmentEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysTimelineList(params?: { limit?: number, offset?: number, order?: string, id?: string, enrollmentId?: string, journeyId?: string, version?: string, stepKey?: string, kind?: string, outcome?: string, eventKey?: string }): Promise<{ items?: Models.EnrollmentEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'enrollmentId', 'journeyId', 'version', 'stepKey', 'kind', 'outcome', 'eventKey']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const enrollmentId = params?.enrollmentId;
        const journeyId = params?.journeyId;
        const version = params?.version;
        const stepKey = params?.stepKey;
        const kind = params?.kind;
        const outcome = params?.outcome;
        const eventKey = params?.eventKey;


        const apiPath = '/v1/journeys/enrollment-events';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "enrollment_id", enrollmentId);
        Client.appendQuery(uri, "journey_id", journeyId);
        Client.appendQuery(uri, "version", version);
        Client.appendQuery(uri, "step_key", stepKey);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "outcome", outcome);
        Client.appendQuery(uri, "event_key", eventKey);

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
     * Returns one entry in the history of an enrollment: what happened, at which step, when and with what outcome. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EnrollmentEvent>}
     */
    journeysTimelineGet(params: { id: string }): Promise<Models.EnrollmentEvent> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/enrollment-events/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
