import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysStats {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List step counters
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.journeyId - Keep only rows whose `journey_id` equals this.
     * @param {string} params.version - Keep only rows whose `version` equals this.
     * @param {string} params.stepKey - Keep only rows whose `step_key` equals this.
     * @param {string} params.entered - Keep only rows whose `entered` equals this.
     * @param {string} params.passed - Keep only rows whose `passed` equals this.
     * @param {string} params.sent - Keep only rows whose `sent` equals this.
     * @param {string} params.skipped - Keep only rows whose `skipped` equals this.
     * @param {string} params.failed - Keep only rows whose `failed` equals this.
     * @param {string} params.exited - Keep only rows whose `exited` equals this.
     * @param {string} params.clicked - Keep only rows whose `clicked` equals this.
     * @param {string} params.goalReached - Keep only rows whose `goal_reached` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.JourneyStepStats[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysStatsList(params?: { limit?: number, offset?: number, order?: string, id?: string, journeyId?: string, version?: string, stepKey?: string, entered?: string, passed?: string, sent?: string, skipped?: string, failed?: string, exited?: string, clicked?: string, goalReached?: string }): Promise<{ items?: Models.JourneyStepStats[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'journeyId', 'version', 'stepKey', 'entered', 'passed', 'sent', 'skipped', 'failed', 'exited', 'clicked', 'goalReached']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const journeyId = params?.journeyId;
        const version = params?.version;
        const stepKey = params?.stepKey;
        const entered = params?.entered;
        const passed = params?.passed;
        const sent = params?.sent;
        const skipped = params?.skipped;
        const failed = params?.failed;
        const exited = params?.exited;
        const clicked = params?.clicked;
        const goalReached = params?.goalReached;


        const apiPath = '/v1/journeys/step-stats';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "journey_id", journeyId);
        Client.appendQuery(uri, "version", version);
        Client.appendQuery(uri, "step_key", stepKey);
        Client.appendQuery(uri, "entered", entered);
        Client.appendQuery(uri, "passed", passed);
        Client.appendQuery(uri, "sent", sent);
        Client.appendQuery(uri, "skipped", skipped);
        Client.appendQuery(uri, "failed", failed);
        Client.appendQuery(uri, "exited", exited);
        Client.appendQuery(uri, "clicked", clicked);
        Client.appendQuery(uri, "goal_reached", goalReached);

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
     * Returns the counters of one step in one journey version, such as how many entered, passed, were sent a message or left. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyStepStats>}
     */
    journeysStatsGet(params: { id: string }): Promise<Models.JourneyStepStats> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/step-stats/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
