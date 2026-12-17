import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class VisitsTeam {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Per person in the caller's team scope (all for a Cockpit user): visits completed, appointments planned, reports submitted, tasks open and done, activities logged. Refused with 409 team_view_off while the tenant switched the team view off.
     *
     * @param {string} params.from - First day; default 30 days back.
     * @param {string} params.to - Last day; default today.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TeamSummary>}
     */
    visitsTeamSummary(params?: { from?: string, to?: string }): Promise<Models.TeamSummary>;
    /**
     * Per person in the caller's team scope (all for a Cockpit user): visits completed, appointments planned, reports submitted, tasks open and done, activities logged. Refused with 409 team_view_off while the tenant switched the team view off.
     *
     * @param {string} from - First day; default 30 days back.
     * @param {string} to - Last day; default today.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TeamSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    visitsTeamSummary(from?: string, to?: string): Promise<Models.TeamSummary>;
    visitsTeamSummary(
        paramsOrFirst?: { from?: string, to?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TeamSummary> {
        let params: { from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { from?: string, to?: string };
        } else {
            params = {
                from: paramsOrFirst as string,
                to: rest[0] as string            
            };
        }
        
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/visits/team/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
