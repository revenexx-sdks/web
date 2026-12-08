import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Connect {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Called by an app, with the platform's app context, for a connection its own manifest declares under `connections`. The tenant is the credential's; provider and scopes come from the declaration, and `scopes` can only narrow them. The answer is never cached by the gateway and carries `Cache-Control: no-store`.
     *
     * @param {string} params.key - The connection's `key` in the app's manifest.
     * @param {string[]} params.scopes - Only these of the declared scopes. Omit for all of them.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    connectCreateToken(params: { key: string, scopes?: string[] }): Promise<{}>;
    /**
     * Called by an app, with the platform's app context, for a connection its own manifest declares under `connections`. The tenant is the credential's; provider and scopes come from the declaration, and `scopes` can only narrow them. The answer is never cached by the gateway and carries `Cache-Control: no-store`.
     *
     * @param {string} key - The connection's `key` in the app's manifest.
     * @param {string[]} scopes - Only these of the declared scopes. Omit for all of them.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    connectCreateToken(key: string, scopes?: string[]): Promise<{}>;
    connectCreateToken(
        paramsOrFirst: { key: string, scopes?: string[] } | string,
        ...rest: [(string[])?]    
    ): Promise<{}> {
        let params: { key: string, scopes?: string[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, scopes?: string[] };
        } else {
            params = {
                key: paramsOrFirst as string,
                scopes: rest[0] as string[]            
            };
        }
        
        const key = params.key;
        const scopes = params.scopes;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/connect/tokens';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
