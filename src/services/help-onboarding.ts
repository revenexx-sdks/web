import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class HelpOnboarding {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Per contact the start checklist and the tours, whether a prepared list was used, and the tours a sales user can show. A sales user needs revenexx.help.onboarding.read and the customer in its scope.
     *
     * @param {string} params.organizationId - The customer.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerOnboarding>}
     */
    helpOnboardingGet(params: { organizationId: string, lang?: string }): Promise<Models.CustomerOnboarding>;
    /**
     * Per contact the start checklist and the tours, whether a prepared list was used, and the tours a sales user can show. A sales user needs revenexx.help.onboarding.read and the customer in its scope.
     *
     * @param {string} organizationId - The customer.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CustomerOnboarding>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpOnboardingGet(organizationId: string, lang?: string): Promise<Models.CustomerOnboarding>;
    helpOnboardingGet(
        paramsOrFirst: { organizationId: string, lang?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.CustomerOnboarding> {
        let params: { organizationId: string, lang?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId: string, lang?: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                lang: rest[0] as string            
            };
        }
        
        const organizationId = params.organizationId;
        const lang = params.lang;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/help/customers/{organization_id}/onboarding'.replace('{organization_id}', encodeURIComponent(Client.simpleValue(organizationId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);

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
