import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { MarketplaceListInstalledKind } from '../enums/marketplace-list-installed-kind';

export class Marketplace {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The apps, Cubes, integrations and themes the tenant has installed, each with the version it runs and whether it is active or suspended. The tenant is the one the credential belongs to; there is no way to ask about another. Kept for up to a minute.
     *
     * @param {MarketplaceListInstalledKind} params.kind - Only this kind. Omit for all four. Any other value, or any other parameter, is refused with `400`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: ({ installed_at: string | null; installed_version: string | null; kind: 'apps' | 'cubes' | 'integrations' | 'themes'; name: string; owner: string; state: 'active' | 'suspended'; title: string })[] }>}
     */
    marketplaceListInstalled(params?: { kind?: MarketplaceListInstalledKind }): Promise<{ data: ({ installed_at: string | null; installed_version: string | null; kind: 'apps' | 'cubes' | 'integrations' | 'themes'; name: string; owner: string; state: 'active' | 'suspended'; title: string })[] }>;
    /**
     * The apps, Cubes, integrations and themes the tenant has installed, each with the version it runs and whether it is active or suspended. The tenant is the one the credential belongs to; there is no way to ask about another. Kept for up to a minute.
     *
     * @param {MarketplaceListInstalledKind} kind - Only this kind. Omit for all four. Any other value, or any other parameter, is refused with `400`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: ({ installed_at: string | null; installed_version: string | null; kind: 'apps' | 'cubes' | 'integrations' | 'themes'; name: string; owner: string; state: 'active' | 'suspended'; title: string })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketplaceListInstalled(kind?: MarketplaceListInstalledKind): Promise<{ data: ({ installed_at: string | null; installed_version: string | null; kind: 'apps' | 'cubes' | 'integrations' | 'themes'; name: string; owner: string; state: 'active' | 'suspended'; title: string })[] }>;
    marketplaceListInstalled(
        paramsOrFirst?: { kind?: MarketplaceListInstalledKind } | MarketplaceListInstalledKind    
    ): Promise<{ data: ({ installed_at: string | null; installed_version: string | null; kind: 'apps' | 'cubes' | 'integrations' | 'themes'; name: string; owner: string; state: 'active' | 'suspended'; title: string })[] }> {
        let params: { kind?: MarketplaceListInstalledKind };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('kind' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { kind?: MarketplaceListInstalledKind };
        } else {
            params = {
                kind: paramsOrFirst as MarketplaceListInstalledKind            
            };
        }
        
        const kind = params.kind;


        const apiPath = '/v1/marketplace/installed';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "kind", kind);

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
