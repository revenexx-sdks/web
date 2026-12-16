import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Slot } from '../enums/slot';
import { Entity } from '../enums/entity';

export class Company {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Only the brand.
     * 
     * An API key needs the scope `company.brand.read`.
     *
     * @param {string} params.domain - The host the surface runs on, without https.
     * @param {string} params.brandProfile - The profile the surface chose. One that does not exist any more falls back.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrand }>}
     */
    companyGetBrand(params?: { domain?: string, brandProfile?: string }): Promise<{ data: Models.CompanyBrand }>;
    /**
     * Only the brand.
     * 
     * An API key needs the scope `company.brand.read`.
     *
     * @param {string} domain - The host the surface runs on, without https.
     * @param {string} brandProfile - The profile the surface chose. One that does not exist any more falls back.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrand }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetBrand(domain?: string, brandProfile?: string): Promise<{ data: Models.CompanyBrand }>;
    companyGetBrand(
        paramsOrFirst?: { domain?: string, brandProfile?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ data: Models.CompanyBrand }> {
        let params: { domain?: string, brandProfile?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { domain?: string, brandProfile?: string };
        } else {
            params = {
                domain: paramsOrFirst as string,
                brandProfile: rest[0] as string            
            };
        }
        
        const domain = params.domain;
        const brandProfile = params.brandProfile;


        const apiPath = '/v1/company/brand';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "domain", domain);
        Client.appendQuery(uri, "brand_profile", brandProfile);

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
     * The looks the tenant's surfaces choose from, the default first.
     * 
     * An API key needs the scope `company.brands.read`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile[] }>}
     */
    companyListBrandProfiles(): Promise<{ data: Models.CompanyBrandProfile[] }> {

        const apiPath = '/v1/company/brand-profiles';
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

    /**
     * Add a brand profile.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {string | null} params.name - 
     * @param {string | null} params.primaryColor - Such as #f5a300.
     * @param {string} params.accentColor - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyCreateBrandProfile(params: { key: string, name: string | null, primaryColor: string | null, accentColor?: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * Add a brand profile.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {string | null} name - 
     * @param {string | null} primaryColor - Such as #f5a300.
     * @param {string} accentColor - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyCreateBrandProfile(key: string, name: string | null, primaryColor: string | null, accentColor?: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyCreateBrandProfile(
        paramsOrFirst: { key: string, name: string | null, primaryColor: string | null, accentColor?: string } | string,
        ...rest: [(string | null)?, (string | null)?, (string)?]    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string, name: string | null, primaryColor: string | null, accentColor?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, name: string | null, primaryColor: string | null, accentColor?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                name: rest[0] as string | null,
                primaryColor: rest[1] as string | null,
                accentColor: rest[2] as string            
            };
        }
        
        const key = params.key;
        const name = params.name;
        const primaryColor = params.primaryColor;
        const accentColor = params.accentColor;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof primaryColor === 'undefined') {
            throw new RevenexxException('Missing required parameter: "primaryColor"');
        }

        const apiPath = '/v1/company/brand-profiles';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof accentColor !== 'undefined') {
            apiPayload['accent_color'] = accentColor;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof primaryColor !== 'undefined') {
            apiPayload['primary_color'] = primaryColor;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * 409 for the default, for a record of the parent, and while a legal entity or a sub-tenant builds on it. Its pictures stay reachable.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    companyDeleteBrandProfile(params: { key: string, ifMatch: string }): Promise<{}>;
    /**
     * 409 for the default, for a record of the parent, and while a legal entity or a sub-tenant builds on it. Its pictures stay reachable.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyDeleteBrandProfile(key: string, ifMatch: string): Promise<{}>;
    companyDeleteBrandProfile(
        paramsOrFirst: { key: string, ifMatch: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { key: string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One brand profile.
     * 
     * An API key needs the scope `company.brands.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyGetBrandProfile(params: { key: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * One brand profile.
     * 
     * An API key needs the scope `company.brands.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetBrandProfile(key: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyGetBrandProfile(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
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

    /**
     * A colour that no text reads on is stored as given; `contrast` shows what the clients draw.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @param {string} params.accentColor - 
     * @param {string} params.name - 
     * @param {string} params.primaryColor - Such as #f5a300.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyUpdateBrandProfile(params: { key: string, ifMatch: string, accentColor?: string, name?: string, primaryColor?: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * A colour that no text reads on is stored as given; `contrast` shows what the clients draw.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @param {string} accentColor - 
     * @param {string} name - 
     * @param {string} primaryColor - Such as #f5a300.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyUpdateBrandProfile(key: string, ifMatch: string, accentColor?: string, name?: string, primaryColor?: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyUpdateBrandProfile(
        paramsOrFirst: { key: string, ifMatch: string, accentColor?: string, name?: string, primaryColor?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string, ifMatch: string, accentColor?: string, name?: string, primaryColor?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string, accentColor?: string, name?: string, primaryColor?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string,
                accentColor: rest[1] as string,
                name: rest[2] as string,
                primaryColor: rest[3] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;
        const accentColor = params.accentColor;
        const name = params.name;
        const primaryColor = params.primaryColor;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof accentColor !== 'undefined') {
            apiPayload['accent_color'] = accentColor;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof primaryColor !== 'undefined') {
            apiPayload['primary_color'] = primaryColor;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Take a picture out of the profile.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {Slot} params.slot - 
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyDeleteBrandAsset(params: { key: string, slot: Slot, ifMatch: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * Take a picture out of the profile.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {Slot} slot - 
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyDeleteBrandAsset(key: string, slot: Slot, ifMatch: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyDeleteBrandAsset(
        paramsOrFirst: { key: string, slot: Slot, ifMatch: string } | string,
        ...rest: [(Slot)?, (string)?]    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string, slot: Slot, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, slot: Slot, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                slot: rest[0] as Slot,
                ifMatch: rest[1] as string            
            };
        }
        
        const key = params.key;
        const slot = params.slot;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof slot === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slot"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}/assets/{slot}'.replace('{key}', encodeURIComponent(Client.simpleValue(key))).replace('{slot}', encodeURIComponent(Client.simpleValue(slot)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Its content decides what it is. An SVG that could run or fetch something is refused; of the rest only known elements and attributes are kept.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {Slot} params.slot - 
     * @param {string} params.data - The picture itself. A logo is at most 1 MB, a symbol or favicon 512 KB.
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyPutBrandAsset(params: { key: string, slot: Slot, data: string, ifMatch: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * Its content decides what it is. An SVG that could run or fetch something is refused; of the rest only known elements and attributes are kept.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {Slot} slot - 
     * @param {string} data - The picture itself. A logo is at most 1 MB, a symbol or favicon 512 KB.
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyPutBrandAsset(key: string, slot: Slot, data: string, ifMatch: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyPutBrandAsset(
        paramsOrFirst: { key: string, slot: Slot, data: string, ifMatch: string } | string,
        ...rest: [(Slot)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string, slot: Slot, data: string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, slot: Slot, data: string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                slot: rest[0] as Slot,
                data: rest[1] as string,
                ifMatch: rest[2] as string            
            };
        }
        
        const key = params.key;
        const slot = params.slot;
        const data = params.data;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof slot === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slot"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}/assets/{slot}'.replace('{key}', encodeURIComponent(Client.simpleValue(key))).replace('{slot}', encodeURIComponent(Client.simpleValue(slot)));
        const apiPayload: any = data;
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "image/svg+xml",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Make it the default, shown wherever nobody names another.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companySetDefaultBrandProfile(params: { key: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * Make it the default, shown wherever nobody names another.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companySetDefaultBrandProfile(key: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companySetDefaultBrandProfile(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}/default'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Takes the values from right after one entry of the history and saves them as a new change.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} params.key - 
     * @param {number} params.revision - The id of the entry.
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     */
    companyRestoreBrandProfile(params: { key: string, revision: number, ifMatch: string }): Promise<{ data: Models.CompanyBrandProfile }>;
    /**
     * Takes the values from right after one entry of the history and saves them as a new change.
     * 
     * An API key needs the scope `company.brands.write`.
     *
     * @param {string} key - 
     * @param {number} revision - The id of the entry.
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyBrandProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyRestoreBrandProfile(key: string, revision: number, ifMatch: string): Promise<{ data: Models.CompanyBrandProfile }>;
    companyRestoreBrandProfile(
        paramsOrFirst: { key: string, revision: number, ifMatch: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ data: Models.CompanyBrandProfile }> {
        let params: { key: string, revision: number, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, revision: number, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                revision: rest[0] as number,
                ifMatch: rest[1] as string            
            };
        }
        
        const key = params.key;
        const revision = params.revision;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof revision === 'undefined') {
            throw new RevenexxException('Missing required parameter: "revision"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}/restore'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof revision !== 'undefined') {
            apiPayload['revision'] = revision;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What builds on it, and so keeps it from being removed.
     * 
     * An API key needs the scope `company.brands.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyUsage[] }>}
     */
    companyListBrandProfileUsages(params: { key: string }): Promise<{ data: Models.CompanyUsage[] }>;
    /**
     * What builds on it, and so keeps it from being removed.
     * 
     * An API key needs the scope `company.brands.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyUsage[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyListBrandProfileUsages(key: string): Promise<{ data: Models.CompanyUsage[] }>;
    companyListBrandProfileUsages(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyUsage[] }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/brand-profiles/{key}/usages'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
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

    /**
     * The certificates and standards the companies hold.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.legalEntity - Only those this company holds, and those all of them hold.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate[] }>}
     */
    companyListCertificates(params?: { legalEntity?: string }): Promise<{ data: Models.CompanyCertificate[] }>;
    /**
     * The certificates and standards the companies hold.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} legalEntity - Only those this company holds, and those all of them hold.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyListCertificates(legalEntity?: string): Promise<{ data: Models.CompanyCertificate[] }>;
    companyListCertificates(
        paramsOrFirst?: { legalEntity?: string } | string    
    ): Promise<{ data: Models.CompanyCertificate[] }> {
        let params: { legalEntity?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { legalEntity?: string };
        } else {
            params = {
                legalEntity: paramsOrFirst as string            
            };
        }
        
        const legalEntity = params.legalEntity;


        const apiPath = '/v1/company/certificates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "legal_entity", legalEntity);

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
     * Needs a name. It is not public until `public` says so.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.issuer - 
     * @param {string} params.kind - 
     * @param {string} params.legalEntity - Key of the company that holds it. Empty means all of them.
     * @param {string} params.name - 
     * @param {string} params.number - 
     * @param {boolean} params.xpublic - Whether visitors see it.
     * @param {string} params.url - https only.
     * @param {string} params.validUntil - The last day, as YYYY-MM-DD. After it, the certificate is not shown any more.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     */
    companyCreateCertificate(params?: { issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string }): Promise<{ data: Models.CompanyCertificate }>;
    /**
     * Needs a name. It is not public until `public` says so.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} issuer - 
     * @param {string} kind - 
     * @param {string} legalEntity - Key of the company that holds it. Empty means all of them.
     * @param {string} name - 
     * @param {string} number - 
     * @param {boolean} xpublic - Whether visitors see it.
     * @param {string} url - https only.
     * @param {string} validUntil - The last day, as YYYY-MM-DD. After it, the certificate is not shown any more.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyCreateCertificate(issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string): Promise<{ data: Models.CompanyCertificate }>;
    companyCreateCertificate(
        paramsOrFirst?: { issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyCertificate }> {
        let params: { issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string };
        } else {
            params = {
                issuer: paramsOrFirst as string,
                kind: rest[0] as string,
                legalEntity: rest[1] as string,
                name: rest[2] as string,
                number: rest[3] as string,
                xpublic: rest[4] as boolean,
                url: rest[5] as string,
                validUntil: rest[6] as string            
            };
        }
        
        const issuer = params.issuer;
        const kind = params.kind;
        const legalEntity = params.legalEntity;
        const name = params.name;
        const number = params.number;
        const xpublic = params.xpublic;
        const url = params.url;
        const validUntil = params.validUntil;


        const apiPath = '/v1/company/certificates';
        const apiPayload: Payload = {};
        if (typeof issuer !== 'undefined') {
            apiPayload['issuer'] = issuer;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof legalEntity !== 'undefined') {
            apiPayload['legal_entity'] = legalEntity;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        if (typeof xpublic !== 'undefined') {
            apiPayload['public'] = xpublic;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * 409 for one of the parent.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    companyDeleteCertificate(params: { key: string, ifMatch: string }): Promise<{}>;
    /**
     * 409 for one of the parent.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyDeleteCertificate(key: string, ifMatch: string): Promise<{}>;
    companyDeleteCertificate(
        paramsOrFirst: { key: string, ifMatch: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { key: string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/certificates/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One certificate.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     */
    companyGetCertificate(params: { key: string }): Promise<{ data: Models.CompanyCertificate }>;
    /**
     * One certificate.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetCertificate(key: string): Promise<{ data: Models.CompanyCertificate }>;
    companyGetCertificate(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyCertificate }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/certificates/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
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

    /**
     * Change a certificate. Only the fields given change.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @param {string} params.issuer - 
     * @param {string} params.kind - 
     * @param {string} params.legalEntity - Key of the company that holds it. Empty means all of them.
     * @param {string} params.name - 
     * @param {string} params.number - 
     * @param {boolean} params.xpublic - Whether visitors see it.
     * @param {string} params.url - https only.
     * @param {string} params.validUntil - The last day, as YYYY-MM-DD. After it, the certificate is not shown any more.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     */
    companyUpdateCertificate(params: { key: string, ifMatch: string, issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string }): Promise<{ data: Models.CompanyCertificate }>;
    /**
     * Change a certificate. Only the fields given change.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @param {string} issuer - 
     * @param {string} kind - 
     * @param {string} legalEntity - Key of the company that holds it. Empty means all of them.
     * @param {string} name - 
     * @param {string} number - 
     * @param {boolean} xpublic - Whether visitors see it.
     * @param {string} url - https only.
     * @param {string} validUntil - The last day, as YYYY-MM-DD. After it, the certificate is not shown any more.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyUpdateCertificate(key: string, ifMatch: string, issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string): Promise<{ data: Models.CompanyCertificate }>;
    companyUpdateCertificate(
        paramsOrFirst: { key: string, ifMatch: string, issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyCertificate }> {
        let params: { key: string, ifMatch: string, issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string, issuer?: string, kind?: string, legalEntity?: string, name?: string, number?: string, xpublic?: boolean, url?: string, validUntil?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string,
                issuer: rest[1] as string,
                kind: rest[2] as string,
                legalEntity: rest[3] as string,
                name: rest[4] as string,
                number: rest[5] as string,
                xpublic: rest[6] as boolean,
                url: rest[7] as string,
                validUntil: rest[8] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;
        const issuer = params.issuer;
        const kind = params.kind;
        const legalEntity = params.legalEntity;
        const name = params.name;
        const number = params.number;
        const xpublic = params.xpublic;
        const url = params.url;
        const validUntil = params.validUntil;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/certificates/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof issuer !== 'undefined') {
            apiPayload['issuer'] = issuer;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof legalEntity !== 'undefined') {
            apiPayload['legal_entity'] = legalEntity;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        if (typeof xpublic !== 'undefined') {
            apiPayload['public'] = xpublic;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Take the PDF away from a certificate.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     */
    companyDeleteCertificateDocument(params: { key: string, ifMatch: string }): Promise<{ data: Models.CompanyCertificate }>;
    /**
     * Take the PDF away from a certificate.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyDeleteCertificateDocument(key: string, ifMatch: string): Promise<{ data: Models.CompanyCertificate }>;
    companyDeleteCertificateDocument(
        paramsOrFirst: { key: string, ifMatch: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ data: Models.CompanyCertificate }> {
        let params: { key: string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/certificates/{key}/document'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The PDF kept with a certificate.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     */
    companyGetCertificateDocument(params: { key: string }): Promise<ArrayBuffer>;
    /**
     * The PDF kept with a certificate.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetCertificateDocument(key: string): Promise<ArrayBuffer>;
    companyGetCertificateDocument(
        paramsOrFirst: { key: string } | string    
    ): Promise<ArrayBuffer> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/certificates/{key}/document'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/pdf",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload,
            'arrayBuffer'
        );
    }

    /**
     * Keep a PDF with a certificate.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {Blob | ArrayBuffer | Uint8Array | string} params.data - The PDF itself, at most 5 MB.
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     */
    companyPutCertificateDocument(params: { key: string, data: Blob | ArrayBuffer | Uint8Array | string, ifMatch: string }): Promise<{ data: Models.CompanyCertificate }>;
    /**
     * Keep a PDF with a certificate.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {Blob | ArrayBuffer | Uint8Array | string} data - The PDF itself, at most 5 MB.
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyCertificate }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyPutCertificateDocument(key: string, data: Blob | ArrayBuffer | Uint8Array | string, ifMatch: string): Promise<{ data: Models.CompanyCertificate }>;
    companyPutCertificateDocument(
        paramsOrFirst: { key: string, data: Blob | ArrayBuffer | Uint8Array | string, ifMatch: string } | string,
        ...rest: [(Blob | ArrayBuffer | Uint8Array | string)?, (string)?]    
    ): Promise<{ data: Models.CompanyCertificate }> {
        let params: { key: string, data: Blob | ArrayBuffer | Uint8Array | string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, data: Blob | ArrayBuffer | Uint8Array | string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                data: rest[0] as Blob | ArrayBuffer | Uint8Array | string,
                ifMatch: rest[1] as string            
            };
        }
        
        const key = params.key;
        const data = params.data;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/certificates/{key}/document'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: any = data;
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/pdf",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Keys and names for a field in which somebody chooses.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyEntityIndex }>}
     */
    companyListEntities(): Promise<{ data: Models.CompanyEntityIndex }> {

        const apiPath = '/v1/company/entities';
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

    /**
     * The companies the tenant sells as, the default first, 25 a page.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.q - Part of a key, a name, a VAT ID or a city.
     * @param {number} params.page - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity[]; meta: { page: number; pages: number; total: number } }>}
     */
    companyListLegalEntities(params?: { q?: string, page?: number }): Promise<{ data: Models.CompanyLegalEntity[]; meta: { page: number; pages: number; total: number } }>;
    /**
     * The companies the tenant sells as, the default first, 25 a page.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} q - Part of a key, a name, a VAT ID or a city.
     * @param {number} page - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity[]; meta: { page: number; pages: number; total: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyListLegalEntities(q?: string, page?: number): Promise<{ data: Models.CompanyLegalEntity[]; meta: { page: number; pages: number; total: number } }>;
    companyListLegalEntities(
        paramsOrFirst?: { q?: string, page?: number } | string,
        ...rest: [(number)?]    
    ): Promise<{ data: Models.CompanyLegalEntity[]; meta: { page: number; pages: number; total: number } }> {
        let params: { q?: string, page?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { q?: string, page?: number };
        } else {
            params = {
                q: paramsOrFirst as string,
                page: rest[0] as number            
            };
        }
        
        const q = params.q;
        const page = params.page;


        const apiPath = '/v1/company/legal-entities';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "page", page);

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
     * Needs `key`, `legal_name`, `legal_form`, `trading_name`, `address` and `imprint_contact`. The key never changes afterwards. Announced as `revenexx.ledger.profile.changed`.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {object | null} params.address - 
     * @param {object | null} params.imprintContact - 
     * @param {string | null} params.legalForm - 
     * @param {string | null} params.legalName - 
     * @param {string | null} params.tradingName - 
     * @param {string} params.brandProfile - Key of a brand profile. Empty means the default one.
     * @param {object} params.contact - 
     * @param {string} params.description - 
     * @param {object} params.dpo - 
     * @param {string} params.economicId - 
     * @param {string} params.euRepresentative - 
     * @param {string} params.privacyAuthority - 
     * @param {string} params.privacyContactEmail - 
     * @param {string} params.professionalRules - 
     * @param {object} params.register - 
     * @param {any[]} params.representatives - 
     * @param {string} params.supervisoryAuthority - 
     * @param {string} params.taxNumber - Never public. Absent for somebody who does not administer the tenant.
     * @param {string} params.vatId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     */
    companyCreateLegalEntity(params: { key: string, address: object | null, imprintContact: object | null, legalForm: string | null, legalName: string | null, tradingName: string | null, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, vatId?: string }): Promise<{ data: Models.CompanyLegalEntity }>;
    /**
     * Needs `key`, `legal_name`, `legal_form`, `trading_name`, `address` and `imprint_contact`. The key never changes afterwards. Announced as `revenexx.ledger.profile.changed`.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {object | null} address - 
     * @param {object | null} imprintContact - 
     * @param {string | null} legalForm - 
     * @param {string | null} legalName - 
     * @param {string | null} tradingName - 
     * @param {string} brandProfile - Key of a brand profile. Empty means the default one.
     * @param {object} contact - 
     * @param {string} description - 
     * @param {object} dpo - 
     * @param {string} economicId - 
     * @param {string} euRepresentative - 
     * @param {string} privacyAuthority - 
     * @param {string} privacyContactEmail - 
     * @param {string} professionalRules - 
     * @param {object} register - 
     * @param {any[]} representatives - 
     * @param {string} supervisoryAuthority - 
     * @param {string} taxNumber - Never public. Absent for somebody who does not administer the tenant.
     * @param {string} vatId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyCreateLegalEntity(key: string, address: object | null, imprintContact: object | null, legalForm: string | null, legalName: string | null, tradingName: string | null, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, vatId?: string): Promise<{ data: Models.CompanyLegalEntity }>;
    companyCreateLegalEntity(
        paramsOrFirst: { key: string, address: object | null, imprintContact: object | null, legalForm: string | null, legalName: string | null, tradingName: string | null, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, vatId?: string } | string,
        ...rest: [(object | null)?, (object | null)?, (string | null)?, (string | null)?, (string | null)?, (string)?, (object)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (object)?, (any[])?, (string)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyLegalEntity }> {
        let params: { key: string, address: object | null, imprintContact: object | null, legalForm: string | null, legalName: string | null, tradingName: string | null, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, vatId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, address: object | null, imprintContact: object | null, legalForm: string | null, legalName: string | null, tradingName: string | null, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, vatId?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                address: rest[0] as object | null,
                imprintContact: rest[1] as object | null,
                legalForm: rest[2] as string | null,
                legalName: rest[3] as string | null,
                tradingName: rest[4] as string | null,
                brandProfile: rest[5] as string,
                contact: rest[6] as object,
                description: rest[7] as string,
                dpo: rest[8] as object,
                economicId: rest[9] as string,
                euRepresentative: rest[10] as string,
                privacyAuthority: rest[11] as string,
                privacyContactEmail: rest[12] as string,
                professionalRules: rest[13] as string,
                register: rest[14] as object,
                representatives: rest[15] as any[],
                supervisoryAuthority: rest[16] as string,
                taxNumber: rest[17] as string,
                vatId: rest[18] as string            
            };
        }
        
        const key = params.key;
        const address = params.address;
        const imprintContact = params.imprintContact;
        const legalForm = params.legalForm;
        const legalName = params.legalName;
        const tradingName = params.tradingName;
        const brandProfile = params.brandProfile;
        const contact = params.contact;
        const description = params.description;
        const dpo = params.dpo;
        const economicId = params.economicId;
        const euRepresentative = params.euRepresentative;
        const privacyAuthority = params.privacyAuthority;
        const privacyContactEmail = params.privacyContactEmail;
        const professionalRules = params.professionalRules;
        const register = params.register;
        const representatives = params.representatives;
        const supervisoryAuthority = params.supervisoryAuthority;
        const taxNumber = params.taxNumber;
        const vatId = params.vatId;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof address === 'undefined') {
            throw new RevenexxException('Missing required parameter: "address"');
        }
        if (typeof imprintContact === 'undefined') {
            throw new RevenexxException('Missing required parameter: "imprintContact"');
        }
        if (typeof legalForm === 'undefined') {
            throw new RevenexxException('Missing required parameter: "legalForm"');
        }
        if (typeof legalName === 'undefined') {
            throw new RevenexxException('Missing required parameter: "legalName"');
        }
        if (typeof tradingName === 'undefined') {
            throw new RevenexxException('Missing required parameter: "tradingName"');
        }

        const apiPath = '/v1/company/legal-entities';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof address !== 'undefined') {
            apiPayload['address'] = address;
        }
        if (typeof brandProfile !== 'undefined') {
            apiPayload['brand_profile'] = brandProfile;
        }
        if (typeof contact !== 'undefined') {
            apiPayload['contact'] = contact;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof dpo !== 'undefined') {
            apiPayload['dpo'] = dpo;
        }
        if (typeof economicId !== 'undefined') {
            apiPayload['economic_id'] = economicId;
        }
        if (typeof euRepresentative !== 'undefined') {
            apiPayload['eu_representative'] = euRepresentative;
        }
        if (typeof imprintContact !== 'undefined') {
            apiPayload['imprint_contact'] = imprintContact;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof legalName !== 'undefined') {
            apiPayload['legal_name'] = legalName;
        }
        if (typeof privacyAuthority !== 'undefined') {
            apiPayload['privacy_authority'] = privacyAuthority;
        }
        if (typeof privacyContactEmail !== 'undefined') {
            apiPayload['privacy_contact_email'] = privacyContactEmail;
        }
        if (typeof professionalRules !== 'undefined') {
            apiPayload['professional_rules'] = professionalRules;
        }
        if (typeof register !== 'undefined') {
            apiPayload['register'] = register;
        }
        if (typeof representatives !== 'undefined') {
            apiPayload['representatives'] = representatives;
        }
        if (typeof supervisoryAuthority !== 'undefined') {
            apiPayload['supervisory_authority'] = supervisoryAuthority;
        }
        if (typeof taxNumber !== 'undefined') {
            apiPayload['tax_number'] = taxNumber;
        }
        if (typeof tradingName !== 'undefined') {
            apiPayload['trading_name'] = tradingName;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * In a sub-tenant that changed an inherited one, this drops its own values and the record follows the parent again. 409 for the default, for a record of the parent, and while a sub-tenant builds on it. Also 409 while a market or a domain of the tenant names it as its seller, with the code `legal_entity_in_use` and the `usages`; 503 when that cannot be checked.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    companyDeleteLegalEntity(params: { key: string, ifMatch: string }): Promise<{}>;
    /**
     * In a sub-tenant that changed an inherited one, this drops its own values and the record follows the parent again. 409 for the default, for a record of the parent, and while a sub-tenant builds on it. Also 409 while a market or a domain of the tenant names it as its seller, with the code `legal_entity_in_use` and the `usages`; 503 when that cannot be checked.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyDeleteLegalEntity(key: string, ifMatch: string): Promise<{}>;
    companyDeleteLegalEntity(
        paramsOrFirst: { key: string, ifMatch: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { key: string, ifMatch: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/legal-entities/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One legal entity.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     */
    companyGetLegalEntity(params: { key: string }): Promise<{ data: Models.CompanyLegalEntity }>;
    /**
     * One legal entity.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetLegalEntity(key: string): Promise<{ data: Models.CompanyLegalEntity }>;
    companyGetLegalEntity(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyLegalEntity }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/legal-entities/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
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

    /**
     * Null empties a field; in a sub-tenant it follows the parent again. 412 when the record changed since the version in `If-Match`, 428 without one, 409 for a tenant that was taken off.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @param {string} params.ifMatch - The version you read.
     * @param {object} params.address - 
     * @param {string} params.brandProfile - Key of a brand profile. Empty means the default one.
     * @param {object} params.contact - 
     * @param {string} params.description - 
     * @param {object} params.dpo - 
     * @param {string} params.economicId - 
     * @param {string} params.euRepresentative - 
     * @param {object} params.imprintContact - 
     * @param {string} params.legalForm - 
     * @param {string} params.legalName - 
     * @param {string} params.privacyAuthority - 
     * @param {string} params.privacyContactEmail - 
     * @param {string} params.professionalRules - 
     * @param {object} params.register - 
     * @param {any[]} params.representatives - 
     * @param {string} params.supervisoryAuthority - 
     * @param {string} params.taxNumber - Never public. Absent for somebody who does not administer the tenant.
     * @param {string} params.tradingName - 
     * @param {string} params.vatId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     */
    companyUpdateLegalEntity(params: { key: string, ifMatch: string, address?: object, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, imprintContact?: object, legalForm?: string, legalName?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, tradingName?: string, vatId?: string }): Promise<{ data: Models.CompanyLegalEntity }>;
    /**
     * Null empties a field; in a sub-tenant it follows the parent again. 412 when the record changed since the version in `If-Match`, 428 without one, 409 for a tenant that was taken off.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @param {string} ifMatch - The version you read.
     * @param {object} address - 
     * @param {string} brandProfile - Key of a brand profile. Empty means the default one.
     * @param {object} contact - 
     * @param {string} description - 
     * @param {object} dpo - 
     * @param {string} economicId - 
     * @param {string} euRepresentative - 
     * @param {object} imprintContact - 
     * @param {string} legalForm - 
     * @param {string} legalName - 
     * @param {string} privacyAuthority - 
     * @param {string} privacyContactEmail - 
     * @param {string} professionalRules - 
     * @param {object} register - 
     * @param {any[]} representatives - 
     * @param {string} supervisoryAuthority - 
     * @param {string} taxNumber - Never public. Absent for somebody who does not administer the tenant.
     * @param {string} tradingName - 
     * @param {string} vatId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyUpdateLegalEntity(key: string, ifMatch: string, address?: object, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, imprintContact?: object, legalForm?: string, legalName?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, tradingName?: string, vatId?: string): Promise<{ data: Models.CompanyLegalEntity }>;
    companyUpdateLegalEntity(
        paramsOrFirst: { key: string, ifMatch: string, address?: object, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, imprintContact?: object, legalForm?: string, legalName?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, tradingName?: string, vatId?: string } | string,
        ...rest: [(string)?, (object)?, (string)?, (object)?, (string)?, (object)?, (string)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (object)?, (any[])?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ data: Models.CompanyLegalEntity }> {
        let params: { key: string, ifMatch: string, address?: object, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, imprintContact?: object, legalForm?: string, legalName?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, tradingName?: string, vatId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, ifMatch: string, address?: object, brandProfile?: string, contact?: object, description?: string, dpo?: object, economicId?: string, euRepresentative?: string, imprintContact?: object, legalForm?: string, legalName?: string, privacyAuthority?: string, privacyContactEmail?: string, professionalRules?: string, register?: object, representatives?: any[], supervisoryAuthority?: string, taxNumber?: string, tradingName?: string, vatId?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                ifMatch: rest[0] as string,
                address: rest[1] as object,
                brandProfile: rest[2] as string,
                contact: rest[3] as object,
                description: rest[4] as string,
                dpo: rest[5] as object,
                economicId: rest[6] as string,
                euRepresentative: rest[7] as string,
                imprintContact: rest[8] as object,
                legalForm: rest[9] as string,
                legalName: rest[10] as string,
                privacyAuthority: rest[11] as string,
                privacyContactEmail: rest[12] as string,
                professionalRules: rest[13] as string,
                register: rest[14] as object,
                representatives: rest[15] as any[],
                supervisoryAuthority: rest[16] as string,
                taxNumber: rest[17] as string,
                tradingName: rest[18] as string,
                vatId: rest[19] as string            
            };
        }
        
        const key = params.key;
        const ifMatch = params.ifMatch;
        const address = params.address;
        const brandProfile = params.brandProfile;
        const contact = params.contact;
        const description = params.description;
        const dpo = params.dpo;
        const economicId = params.economicId;
        const euRepresentative = params.euRepresentative;
        const imprintContact = params.imprintContact;
        const legalForm = params.legalForm;
        const legalName = params.legalName;
        const privacyAuthority = params.privacyAuthority;
        const privacyContactEmail = params.privacyContactEmail;
        const professionalRules = params.professionalRules;
        const register = params.register;
        const representatives = params.representatives;
        const supervisoryAuthority = params.supervisoryAuthority;
        const taxNumber = params.taxNumber;
        const tradingName = params.tradingName;
        const vatId = params.vatId;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/legal-entities/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof address !== 'undefined') {
            apiPayload['address'] = address;
        }
        if (typeof brandProfile !== 'undefined') {
            apiPayload['brand_profile'] = brandProfile;
        }
        if (typeof contact !== 'undefined') {
            apiPayload['contact'] = contact;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof dpo !== 'undefined') {
            apiPayload['dpo'] = dpo;
        }
        if (typeof economicId !== 'undefined') {
            apiPayload['economic_id'] = economicId;
        }
        if (typeof euRepresentative !== 'undefined') {
            apiPayload['eu_representative'] = euRepresentative;
        }
        if (typeof imprintContact !== 'undefined') {
            apiPayload['imprint_contact'] = imprintContact;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof legalName !== 'undefined') {
            apiPayload['legal_name'] = legalName;
        }
        if (typeof privacyAuthority !== 'undefined') {
            apiPayload['privacy_authority'] = privacyAuthority;
        }
        if (typeof privacyContactEmail !== 'undefined') {
            apiPayload['privacy_contact_email'] = privacyContactEmail;
        }
        if (typeof professionalRules !== 'undefined') {
            apiPayload['professional_rules'] = professionalRules;
        }
        if (typeof register !== 'undefined') {
            apiPayload['register'] = register;
        }
        if (typeof representatives !== 'undefined') {
            apiPayload['representatives'] = representatives;
        }
        if (typeof supervisoryAuthority !== 'undefined') {
            apiPayload['supervisory_authority'] = supervisoryAuthority;
        }
        if (typeof taxNumber !== 'undefined') {
            apiPayload['tax_number'] = taxNumber;
        }
        if (typeof tradingName !== 'undefined') {
            apiPayload['trading_name'] = tradingName;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Make it the default, the seller wherever a domain or a market names none.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     */
    companySetDefaultLegalEntity(params: { key: string }): Promise<{ data: Models.CompanyLegalEntity }>;
    /**
     * Make it the default, the seller wherever a domain or a market names none.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyLegalEntity }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companySetDefaultLegalEntity(key: string): Promise<{ data: Models.CompanyLegalEntity }>;
    companySetDefaultLegalEntity(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyLegalEntity }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/legal-entities/{key}/default'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What builds on it, and so keeps it from being removed. 503 when the markets or domains cannot be read.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} params.key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyUsage[] }>}
     */
    companyListLegalEntityUsages(params: { key: string }): Promise<{ data: Models.CompanyUsage[] }>;
    /**
     * What builds on it, and so keeps it from being removed. 503 when the markets or domains cannot be read.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {string} key - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyUsage[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyListLegalEntityUsages(key: string): Promise<{ data: Models.CompanyUsage[] }>;
    companyListLegalEntityUsages(
        paramsOrFirst: { key: string } | string    
    ): Promise<{ data: Models.CompanyUsage[] }> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/company/legal-entities/{key}/usages'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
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

    /**
     * Social profiles and a short description of the tenant.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyTenantProfile }>}
     */
    companyGetProfile(): Promise<{ data: Models.CompanyTenantProfile }> {

        const apiPath = '/v1/company/profile';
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

    /**
     * Change the profile. Only the fields given change.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} params.ifMatch - The version you read.
     * @param {string} params.description - 
     * @param {any[]} params.sameAs - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyTenantProfile }>}
     */
    companyUpdateProfile(params: { ifMatch: string, description?: string, sameAs?: any[] }): Promise<{ data: Models.CompanyTenantProfile }>;
    /**
     * Change the profile. Only the fields given change.
     * 
     * An API key needs the scope `company.entities.write`.
     *
     * @param {string} ifMatch - The version you read.
     * @param {string} description - 
     * @param {any[]} sameAs - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyTenantProfile }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyUpdateProfile(ifMatch: string, description?: string, sameAs?: any[]): Promise<{ data: Models.CompanyTenantProfile }>;
    companyUpdateProfile(
        paramsOrFirst: { ifMatch: string, description?: string, sameAs?: any[] } | string,
        ...rest: [(string)?, (any[])?]    
    ): Promise<{ data: Models.CompanyTenantProfile }> {
        let params: { ifMatch: string, description?: string, sameAs?: any[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { ifMatch: string, description?: string, sameAs?: any[] };
        } else {
            params = {
                ifMatch: paramsOrFirst as string,
                description: rest[0] as string,
                sameAs: rest[1] as any[]            
            };
        }
        
        const ifMatch = params.ifMatch;
        const description = params.description;
        const sameAs = params.sameAs;

        if (typeof ifMatch === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ifMatch"');
        }

        const apiPath = '/v1/company/profile';
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof sameAs !== 'undefined') {
            apiPayload['same_as'] = sameAs;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof ifMatch !== 'undefined') {
            apiHeaders["If-Match"] = Client.simpleValue(ifMatch, false, false);
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Everything a domain may show.
     * 
     * An API key needs the scope `company.public.read`.
     *
     * @param {string} params.domain - The host the surface runs on, without https.
     * @param {string} params.brandProfile - The profile the surface chose. One that does not exist any more falls back.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyPublic }>}
     */
    companyGetPublic(params: { domain: string, brandProfile?: string }): Promise<{ data: Models.CompanyPublic }>;
    /**
     * Everything a domain may show.
     * 
     * An API key needs the scope `company.public.read`.
     *
     * @param {string} domain - The host the surface runs on, without https.
     * @param {string} brandProfile - The profile the surface chose. One that does not exist any more falls back.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyPublic }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyGetPublic(domain: string, brandProfile?: string): Promise<{ data: Models.CompanyPublic }>;
    companyGetPublic(
        paramsOrFirst: { domain: string, brandProfile?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ data: Models.CompanyPublic }> {
        let params: { domain: string, brandProfile?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { domain: string, brandProfile?: string };
        } else {
            params = {
                domain: paramsOrFirst as string,
                brandProfile: rest[0] as string            
            };
        }
        
        const domain = params.domain;
        const brandProfile = params.brandProfile;

        if (typeof domain === 'undefined') {
            throw new RevenexxException('Missing required parameter: "domain"');
        }

        const apiPath = '/v1/company/public';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "domain", domain);
        Client.appendQuery(uri, "brand_profile", brandProfile);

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
     * Somebody who does not administer the tenant sees neither the tax number nor unpublished details of the data protection officer.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {Entity} params.entity - 
     * @param {string} params.key - The record.
     * @param {number} params.before - `meta.next_before` of the previous page.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyRevision[]; meta: { next_before: number | null } }>}
     */
    companyListRevisions(params?: { entity?: Entity, key?: string, before?: number }): Promise<{ data: Models.CompanyRevision[]; meta: { next_before: number | null } }>;
    /**
     * Somebody who does not administer the tenant sees neither the tax number nor unpublished details of the data protection officer.
     * 
     * An API key needs the scope `company.entities.read`.
     *
     * @param {Entity} entity - 
     * @param {string} key - The record.
     * @param {number} before - `meta.next_before` of the previous page.
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.CompanyRevision[]; meta: { next_before: number | null } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    companyListRevisions(entity?: Entity, key?: string, before?: number): Promise<{ data: Models.CompanyRevision[]; meta: { next_before: number | null } }>;
    companyListRevisions(
        paramsOrFirst?: { entity?: Entity, key?: string, before?: number } | Entity,
        ...rest: [(string)?, (number)?]    
    ): Promise<{ data: Models.CompanyRevision[]; meta: { next_before: number | null } }> {
        let params: { entity?: Entity, key?: string, before?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('entity' in paramsOrFirst || 'key' in paramsOrFirst || 'before' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { entity?: Entity, key?: string, before?: number };
        } else {
            params = {
                entity: paramsOrFirst as Entity,
                key: rest[0] as string,
                before: rest[1] as number            
            };
        }
        
        const entity = params.entity;
        const key = params.key;
        const before = params.before;


        const apiPath = '/v1/company/revisions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "entity", entity);
        Client.appendQuery(uri, "key", key);
        Client.appendQuery(uri, "before", before);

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
