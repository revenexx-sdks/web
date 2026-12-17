import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class NewsAudiences {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * How many each entry of a draft's audience reaches, counted by the app that knows it (customers, audiences, sales users). An entry whose app cannot be asked is marked `counted: false`.
     *
     * @param {string} params.announcementId - The draft whose audience is counted.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NewsAudiencePreview>}
     */
    newsAudiencesPreview(params?: { announcementId?: string }): Promise<Models.NewsAudiencePreview>;
    /**
     * How many each entry of a draft's audience reaches, counted by the app that knows it (customers, audiences, sales users). An entry whose app cannot be asked is marked `counted: false`.
     *
     * @param {string} announcementId - The draft whose audience is counted.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NewsAudiencePreview>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsAudiencesPreview(announcementId?: string): Promise<Models.NewsAudiencePreview>;
    newsAudiencesPreview(
        paramsOrFirst?: { announcementId?: string } | string    
    ): Promise<Models.NewsAudiencePreview> {
        let params: { announcementId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { announcementId?: string };
        } else {
            params = {
                announcementId: paramsOrFirst as string            
            };
        }
        
        const announcementId = params.announcementId;


        const apiPath = '/v1/news/audiences/preview';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "announcement_id", announcementId);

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
