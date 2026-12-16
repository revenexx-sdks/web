import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CodeAlphabet } from '../enums/code-alphabet';
import { UnknownPath } from '../enums/unknown-path';
import { LinksLinkStoreKind } from '../enums/links-link-store-kind';
import { Match } from '../enums/match';
import { RedirectStatus } from '../enums/redirect-status';
import { LinksLinkStoreStatus } from '../enums/links-link-store-status';

export class Links {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The tenant's link hosts.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksHost[] }>}
     */
    linksHostIndex(): Promise<{ data: Models.LinksHost[] }> {

        const apiPath = '/v1/links/hosts';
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
     * Change a host's link settings. Administrator role.
     *
     * @param {string} params.host - 
     * @param {CodeAlphabet} params.codeAlphabet - 
     * @param {boolean} params.codeCaseSensitive - 
     * @param {number} params.codeLength - 
     * @param {string} params.rootRedirect - 
     * @param {UnknownPath} params.unknownPath - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksHost }>}
     */
    linksHostUpdate(params: { host: string, codeAlphabet?: CodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: UnknownPath }): Promise<{ data: Models.LinksHost }>;
    /**
     * Change a host's link settings. Administrator role.
     *
     * @param {string} host - 
     * @param {CodeAlphabet} codeAlphabet - 
     * @param {boolean} codeCaseSensitive - 
     * @param {number} codeLength - 
     * @param {string} rootRedirect - 
     * @param {UnknownPath} unknownPath - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksHost }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksHostUpdate(host: string, codeAlphabet?: CodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: UnknownPath): Promise<{ data: Models.LinksHost }>;
    linksHostUpdate(
        paramsOrFirst: { host: string, codeAlphabet?: CodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: UnknownPath } | string,
        ...rest: [(CodeAlphabet)?, (boolean)?, (number)?, (string)?, (UnknownPath)?]    
    ): Promise<{ data: Models.LinksHost }> {
        let params: { host: string, codeAlphabet?: CodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: UnknownPath };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { host: string, codeAlphabet?: CodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: UnknownPath };
        } else {
            params = {
                host: paramsOrFirst as string,
                codeAlphabet: rest[0] as CodeAlphabet,
                codeCaseSensitive: rest[1] as boolean,
                codeLength: rest[2] as number,
                rootRedirect: rest[3] as string,
                unknownPath: rest[4] as UnknownPath            
            };
        }
        
        const host = params.host;
        const codeAlphabet = params.codeAlphabet;
        const codeCaseSensitive = params.codeCaseSensitive;
        const codeLength = params.codeLength;
        const rootRedirect = params.rootRedirect;
        const unknownPath = params.unknownPath;

        if (typeof host === 'undefined') {
            throw new RevenexxException('Missing required parameter: "host"');
        }

        const apiPath = '/v1/links/hosts/{host}'.replace('{host}', encodeURIComponent(Client.simpleValue(host)));
        const apiPayload: Payload = {};
        if (typeof codeAlphabet !== 'undefined') {
            apiPayload['code_alphabet'] = codeAlphabet;
        }
        if (typeof codeCaseSensitive !== 'undefined') {
            apiPayload['code_case_sensitive'] = codeCaseSensitive;
        }
        if (typeof codeLength !== 'undefined') {
            apiPayload['code_length'] = codeLength;
        }
        if (typeof rootRedirect !== 'undefined') {
            apiPayload['root_redirect'] = rootRedirect;
        }
        if (typeof unknownPath !== 'undefined') {
            apiPayload['unknown_path'] = unknownPath;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The tenant's links, newest first.
     *
     * @param {string} params.host - 
     * @param {string} params.kind - 
     * @param {string} params.q - 
     * @param {string} params.page - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkPage>}
     */
    linksLinkIndex(params?: { host?: string, kind?: string, q?: string, page?: string }): Promise<Models.LinkPage>;
    /**
     * The tenant's links, newest first.
     *
     * @param {string} host - 
     * @param {string} kind - 
     * @param {string} q - 
     * @param {string} page - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkIndex(host?: string, kind?: string, q?: string, page?: string): Promise<Models.LinkPage>;
    linksLinkIndex(
        paramsOrFirst?: { host?: string, kind?: string, q?: string, page?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.LinkPage> {
        let params: { host?: string, kind?: string, q?: string, page?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { host?: string, kind?: string, q?: string, page?: string };
        } else {
            params = {
                host: paramsOrFirst as string,
                kind: rest[0] as string,
                q: rest[1] as string,
                page: rest[2] as string            
            };
        }
        
        const host = params.host;
        const kind = params.kind;
        const q = params.q;
        const page = params.page;


        const apiPath = '/v1/links/links';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "host", host);
        Client.appendQuery(uri, "kind", kind);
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
     * Create a link on one of the tenant's hosts. Administrator role.
     *
     * @param {string} params.campaignId - 
     * @param {string} params.expiresAt - 
     * @param {string} params.host - Tenant surface only: one of the tenant's link hosts.
     * @param {LinksLinkStoreKind} params.kind - 
     * @param {Match} params.match - 
     * @param {boolean} params.passQuery - 
     * @param {string} params.xpath - Leave out for a short link to get a code from the host's settings.
     * @param {RedirectStatus} params.redirectStatus - 
     * @param {LinksLinkStoreStatus} params.status - 
     * @param {string[]} params.tags - 
     * @param {Models.LinksTarget[]} params.targets - 
     * @param {string} params.title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     */
    linksLinkStore(params?: { campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string }): Promise<{ data: Models.Link }>;
    /**
     * Create a link on one of the tenant's hosts. Administrator role.
     *
     * @param {string} campaignId - 
     * @param {string} expiresAt - 
     * @param {string} host - Tenant surface only: one of the tenant's link hosts.
     * @param {LinksLinkStoreKind} kind - 
     * @param {Match} match - 
     * @param {boolean} passQuery - 
     * @param {string} xpath - Leave out for a short link to get a code from the host's settings.
     * @param {RedirectStatus} redirectStatus - 
     * @param {LinksLinkStoreStatus} status - 
     * @param {string[]} tags - 
     * @param {Models.LinksTarget[]} targets - 
     * @param {string} title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkStore(campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string): Promise<{ data: Models.Link }>;
    linksLinkStore(
        paramsOrFirst?: { campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string } | string,
        ...rest: [(string)?, (string)?, (LinksLinkStoreKind)?, (Match)?, (boolean)?, (string)?, (RedirectStatus)?, (LinksLinkStoreStatus)?, (string[])?, (Models.LinksTarget[])?, (string)?]    
    ): Promise<{ data: Models.Link }> {
        let params: { campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string };
        } else {
            params = {
                campaignId: paramsOrFirst as string,
                expiresAt: rest[0] as string,
                host: rest[1] as string,
                kind: rest[2] as LinksLinkStoreKind,
                match: rest[3] as Match,
                passQuery: rest[4] as boolean,
                xpath: rest[5] as string,
                redirectStatus: rest[6] as RedirectStatus,
                status: rest[7] as LinksLinkStoreStatus,
                tags: rest[8] as string[],
                targets: rest[9] as Models.LinksTarget[],
                title: rest[10] as string            
            };
        }
        
        const campaignId = params.campaignId;
        const expiresAt = params.expiresAt;
        const host = params.host;
        const kind = params.kind;
        const match = params.match;
        const passQuery = params.passQuery;
        const xpath = params.xpath;
        const redirectStatus = params.redirectStatus;
        const status = params.status;
        const tags = params.tags;
        const targets = params.targets;
        const title = params.title;


        const apiPath = '/v1/links/links';
        const apiPayload: Payload = {};
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof match !== 'undefined') {
            apiPayload['match'] = match;
        }
        if (typeof passQuery !== 'undefined') {
            apiPayload['pass_query'] = passQuery;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof redirectStatus !== 'undefined') {
            apiPayload['redirect_status'] = redirectStatus;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * Delete a link. Administrator role.
     *
     * @param {string} params.link - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    linksLinkDestroy(params: { link: string }): Promise<{}>;
    /**
     * Delete a link. Administrator role.
     *
     * @param {string} link - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkDestroy(link: string): Promise<{}>;
    linksLinkDestroy(
        paramsOrFirst: { link: string } | string    
    ): Promise<{}> {
        let params: { link: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string };
        } else {
            params = {
                link: paramsOrFirst as string            
            };
        }
        
        const link = params.link;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One link.
     *
     * @param {string} params.link - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     */
    linksLinkShow(params: { link: string }): Promise<{ data: Models.Link }>;
    /**
     * One link.
     *
     * @param {string} link - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkShow(link: string): Promise<{ data: Models.Link }>;
    linksLinkShow(
        paramsOrFirst: { link: string } | string    
    ): Promise<{ data: Models.Link }> {
        let params: { link: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string };
        } else {
            params = {
                link: paramsOrFirst as string            
            };
        }
        
        const link = params.link;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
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
     * Change a link. Administrator role.
     *
     * @param {string} params.link - 
     * @param {string} params.campaignId - 
     * @param {string} params.expiresAt - 
     * @param {string} params.host - Tenant surface only: one of the tenant's link hosts.
     * @param {LinksLinkStoreKind} params.kind - 
     * @param {Match} params.match - 
     * @param {boolean} params.passQuery - 
     * @param {string} params.xpath - Leave out for a short link to get a code from the host's settings.
     * @param {RedirectStatus} params.redirectStatus - 
     * @param {LinksLinkStoreStatus} params.status - 
     * @param {string[]} params.tags - 
     * @param {Models.LinksTarget[]} params.targets - 
     * @param {string} params.title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     */
    linksLinkUpdate(params: { link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string }): Promise<{ data: Models.Link }>;
    /**
     * Change a link. Administrator role.
     *
     * @param {string} link - 
     * @param {string} campaignId - 
     * @param {string} expiresAt - 
     * @param {string} host - Tenant surface only: one of the tenant's link hosts.
     * @param {LinksLinkStoreKind} kind - 
     * @param {Match} match - 
     * @param {boolean} passQuery - 
     * @param {string} xpath - Leave out for a short link to get a code from the host's settings.
     * @param {RedirectStatus} redirectStatus - 
     * @param {LinksLinkStoreStatus} status - 
     * @param {string[]} tags - 
     * @param {Models.LinksTarget[]} targets - 
     * @param {string} title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkUpdate(link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string): Promise<{ data: Models.Link }>;
    linksLinkUpdate(
        paramsOrFirst: { link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (LinksLinkStoreKind)?, (Match)?, (boolean)?, (string)?, (RedirectStatus)?, (LinksLinkStoreStatus)?, (string[])?, (Models.LinksTarget[])?, (string)?]    
    ): Promise<{ data: Models.Link }> {
        let params: { link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinksLinkStoreKind, match?: Match, passQuery?: boolean, xpath?: string, redirectStatus?: RedirectStatus, status?: LinksLinkStoreStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string };
        } else {
            params = {
                link: paramsOrFirst as string,
                campaignId: rest[0] as string,
                expiresAt: rest[1] as string,
                host: rest[2] as string,
                kind: rest[3] as LinksLinkStoreKind,
                match: rest[4] as Match,
                passQuery: rest[5] as boolean,
                xpath: rest[6] as string,
                redirectStatus: rest[7] as RedirectStatus,
                status: rest[8] as LinksLinkStoreStatus,
                tags: rest[9] as string[],
                targets: rest[10] as Models.LinksTarget[],
                title: rest[11] as string            
            };
        }
        
        const link = params.link;
        const campaignId = params.campaignId;
        const expiresAt = params.expiresAt;
        const host = params.host;
        const kind = params.kind;
        const match = params.match;
        const passQuery = params.passQuery;
        const xpath = params.xpath;
        const redirectStatus = params.redirectStatus;
        const status = params.status;
        const tags = params.tags;
        const targets = params.targets;
        const title = params.title;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
        const apiPayload: Payload = {};
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof expiresAt !== 'undefined') {
            apiPayload['expires_at'] = expiresAt;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof match !== 'undefined') {
            apiPayload['match'] = match;
        }
        if (typeof passQuery !== 'undefined') {
            apiPayload['pass_query'] = passQuery;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof redirectStatus !== 'undefined') {
            apiPayload['redirect_status'] = redirectStatus;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The link's QR code as SVG or PNG; it encodes the link, never the target.
     *
     * @param {string} params.link - 
     * @param {string} params.format - 
     * @param {string} params.design - 
     * @param {string} params.size - 
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    linksLinkQr(params: { link: string, format?: string, design?: string, size?: string }): Promise<string>;
    /**
     * The link's QR code as SVG or PNG; it encodes the link, never the target.
     *
     * @param {string} link - 
     * @param {string} format - 
     * @param {string} design - 
     * @param {string} size - 
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkQr(link: string, format?: string, design?: string, size?: string): Promise<string>;
    linksLinkQr(
        paramsOrFirst: { link: string, format?: string, design?: string, size?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<string> {
        let params: { link: string, format?: string, design?: string, size?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string, format?: string, design?: string, size?: string };
        } else {
            params = {
                link: paramsOrFirst as string,
                format: rest[0] as string,
                design: rest[1] as string,
                size: rest[2] as string            
            };
        }
        
        const link = params.link;
        const format = params.format;
        const design = params.design;
        const size = params.size;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}/qr'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "format", format);
        Client.appendQuery(uri, "design", design);
        Client.appendQuery(uri, "size", size);

        const apiHeaders: { [header: string]: string } = {
            "accept": "image/svg+xml",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload,
            'text'
        );
    }

    /**
     * Whether the QR code will scan, and its minimum print width.
     *
     * @param {string} params.link - 
     * @param {string} params.design - 
     * @param {string} params.distanceCm - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksScanCheck }>}
     */
    linksLinkQrCheck(params: { link: string, design?: string, distanceCm?: string }): Promise<{ data: Models.LinksScanCheck }>;
    /**
     * Whether the QR code will scan, and its minimum print width.
     *
     * @param {string} link - 
     * @param {string} design - 
     * @param {string} distanceCm - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksScanCheck }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkQrCheck(link: string, design?: string, distanceCm?: string): Promise<{ data: Models.LinksScanCheck }>;
    linksLinkQrCheck(
        paramsOrFirst: { link: string, design?: string, distanceCm?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ data: Models.LinksScanCheck }> {
        let params: { link: string, design?: string, distanceCm?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string, design?: string, distanceCm?: string };
        } else {
            params = {
                link: paramsOrFirst as string,
                design: rest[0] as string,
                distanceCm: rest[1] as string            
            };
        }
        
        const link = params.link;
        const design = params.design;
        const distanceCm = params.distanceCm;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}/qr/check'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "design", design);
        Client.appendQuery(uri, "distance_cm", distanceCm);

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
     * The clicks of a link, per day, by source, country, device and referrer, from beats.
     *
     * @param {string} params.link - 
     * @param {string} params.from - 
     * @param {string} params.to - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinkStats }>}
     */
    linksLinkStats(params: { link: string, from?: string, to?: string }): Promise<{ data: Models.LinkStats }>;
    /**
     * The clicks of a link, per day, by source, country, device and referrer, from beats.
     *
     * @param {string} link - 
     * @param {string} from - 
     * @param {string} to - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinkStats }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksLinkStats(link: string, from?: string, to?: string): Promise<{ data: Models.LinkStats }>;
    linksLinkStats(
        paramsOrFirst: { link: string, from?: string, to?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ data: Models.LinkStats }> {
        let params: { link: string, from?: string, to?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { link: string, from?: string, to?: string };
        } else {
            params = {
                link: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const link = params.link;
        const from = params.from;
        const to = params.to;

        if (typeof link === 'undefined') {
            throw new RevenexxException('Missing required parameter: "link"');
        }

        const apiPath = '/v1/links/links/{link}/stats'.replace('{link}', encodeURIComponent(Client.simpleValue(link)));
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

    /**
     * The signed-in merchant, in the tenant they named.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksTenantMe }>}
     */
    linksMeShow(): Promise<{ data: Models.LinksTenantMe }> {

        const apiPath = '/v1/links/me';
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
     * The QR palette.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrColor[] }>}
     */
    linksQrColorIndex(): Promise<{ data: Models.LinksQrColor[] }> {

        const apiPath = '/v1/links/qr/colors';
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
     * Add a colour to the QR palette.
     *
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrColor }>}
     */
    linksQrColorStore(params?: { data?: object }): Promise<{ data: Models.LinksQrColor }>;
    /**
     * Add a colour to the QR palette.
     *
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrColor }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrColorStore(data?: object): Promise<{ data: Models.LinksQrColor }>;
    linksQrColorStore(
        paramsOrFirst?: { data?: object } | object    
    ): Promise<{ data: Models.LinksQrColor }> {
        let params: { data?: object };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data?: object };
        } else {
            params = {
                data: paramsOrFirst as object            
            };
        }
        
        const data = params.data;


        const apiPath = '/v1/links/qr/colors';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * Remove a palette colour.
     *
     * @param {string} params.color - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    linksQrColorDestroy(params: { color: string }): Promise<{}>;
    /**
     * Remove a palette colour.
     *
     * @param {string} color - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrColorDestroy(color: string): Promise<{}>;
    linksQrColorDestroy(
        paramsOrFirst: { color: string } | string    
    ): Promise<{}> {
        let params: { color: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { color: string };
        } else {
            params = {
                color: paramsOrFirst as string            
            };
        }
        
        const color = params.color;

        if (typeof color === 'undefined') {
            throw new RevenexxException('Missing required parameter: "color"');
        }

        const apiPath = '/v1/links/qr/colors/{color}'.replace('{color}', encodeURIComponent(Client.simpleValue(color)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Change a palette colour.
     *
     * @param {string} params.color - 
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrColor }>}
     */
    linksQrColorUpdate(params: { color: string, data?: object }): Promise<{ data: Models.LinksQrColor }>;
    /**
     * Change a palette colour.
     *
     * @param {string} color - 
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrColor }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrColorUpdate(color: string, data?: object): Promise<{ data: Models.LinksQrColor }>;
    linksQrColorUpdate(
        paramsOrFirst: { color: string, data?: object } | string,
        ...rest: [(object)?]    
    ): Promise<{ data: Models.LinksQrColor }> {
        let params: { color: string, data?: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { color: string, data?: object };
        } else {
            params = {
                color: paramsOrFirst as string,
                data: rest[0] as object            
            };
        }
        
        const color = params.color;
        const data = params.data;

        if (typeof color === 'undefined') {
            throw new RevenexxException('Missing required parameter: "color"');
        }

        const apiPath = '/v1/links/qr/colors/{color}'.replace('{color}', encodeURIComponent(Client.simpleValue(color)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The QR designs.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign[] }>}
     */
    linksQrDesignIndex(): Promise<{ data: Models.LinksQrDesign[] }> {

        const apiPath = '/v1/links/qr/designs';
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
     * Create a QR design.
     *
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     */
    linksQrDesignStore(params?: { data?: object }): Promise<{ data: Models.LinksQrDesign }>;
    /**
     * Create a QR design.
     *
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrDesignStore(data?: object): Promise<{ data: Models.LinksQrDesign }>;
    linksQrDesignStore(
        paramsOrFirst?: { data?: object } | object    
    ): Promise<{ data: Models.LinksQrDesign }> {
        let params: { data?: object };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data?: object };
        } else {
            params = {
                data: paramsOrFirst as object            
            };
        }
        
        const data = params.data;


        const apiPath = '/v1/links/qr/designs';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * Delete a QR design and its logo.
     *
     * @param {string} params.design - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    linksQrDesignDestroy(params: { design: string }): Promise<{}>;
    /**
     * Delete a QR design and its logo.
     *
     * @param {string} design - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrDesignDestroy(design: string): Promise<{}>;
    linksQrDesignDestroy(
        paramsOrFirst: { design: string } | string    
    ): Promise<{}> {
        let params: { design: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { design: string };
        } else {
            params = {
                design: paramsOrFirst as string            
            };
        }
        
        const design = params.design;

        if (typeof design === 'undefined') {
            throw new RevenexxException('Missing required parameter: "design"');
        }

        const apiPath = '/v1/links/qr/designs/{design}'.replace('{design}', encodeURIComponent(Client.simpleValue(design)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Change a QR design.
     *
     * @param {string} params.design - 
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     */
    linksQrDesignUpdate(params: { design: string, data?: object }): Promise<{ data: Models.LinksQrDesign }>;
    /**
     * Change a QR design.
     *
     * @param {string} design - 
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrDesignUpdate(design: string, data?: object): Promise<{ data: Models.LinksQrDesign }>;
    linksQrDesignUpdate(
        paramsOrFirst: { design: string, data?: object } | string,
        ...rest: [(object)?]    
    ): Promise<{ data: Models.LinksQrDesign }> {
        let params: { design: string, data?: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { design: string, data?: object };
        } else {
            params = {
                design: paramsOrFirst as string,
                data: rest[0] as object            
            };
        }
        
        const design = params.design;
        const data = params.data;

        if (typeof design === 'undefined') {
            throw new RevenexxException('Missing required parameter: "design"');
        }

        const apiPath = '/v1/links/qr/designs/{design}'.replace('{design}', encodeURIComponent(Client.simpleValue(design)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Remove the design's logo.
     *
     * @param {string} params.design - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     */
    linksQrDesignLogoDestroy(params: { design: string }): Promise<{ data: Models.LinksQrDesign }>;
    /**
     * Remove the design's logo.
     *
     * @param {string} design - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrDesignLogoDestroy(design: string): Promise<{ data: Models.LinksQrDesign }>;
    linksQrDesignLogoDestroy(
        paramsOrFirst: { design: string } | string    
    ): Promise<{ data: Models.LinksQrDesign }> {
        let params: { design: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { design: string };
        } else {
            params = {
                design: paramsOrFirst as string            
            };
        }
        
        const design = params.design;

        if (typeof design === 'undefined') {
            throw new RevenexxException('Missing required parameter: "design"');
        }

        const apiPath = '/v1/links/qr/designs/{design}/logo'.replace('{design}', encodeURIComponent(Client.simpleValue(design)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Upload the design's logo (PNG, JPEG, WebP or SVG, at most 512 KB).
     *
     * @param {string} params.design - 
     * @param {File} params.logo - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     */
    linksQrDesignLogoStore(params: { design: string, logo?: File, onProgress?: (progress: UploadProgress) => void }): Promise<{ data: Models.LinksQrDesign }>;
    /**
     * Upload the design's logo (PNG, JPEG, WebP or SVG, at most 512 KB).
     *
     * @param {string} design - 
     * @param {File} logo - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksQrDesign }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    linksQrDesignLogoStore(design: string, logo?: File, onProgress?: (progress: UploadProgress) => void): Promise<{ data: Models.LinksQrDesign }>;
    linksQrDesignLogoStore(
        paramsOrFirst: { design: string, logo?: File, onProgress?: (progress: UploadProgress) => void } | string,
        ...rest: [(File)?,((progress: UploadProgress) => void)?]    
    ): Promise<{ data: Models.LinksQrDesign }> {
        let params: { design: string, logo?: File };
        let onProgress: ((progress: UploadProgress) => void);
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { design: string, logo?: File };
            onProgress = (paramsOrFirst as { onProgress?: (progress: UploadProgress) => void } | undefined)?.onProgress as ((progress: UploadProgress) => void);
        } else {
            params = {
                design: paramsOrFirst as string,
                logo: rest[0] as File            
            };
            onProgress = rest[1] as ((progress: UploadProgress) => void);
        }
        
        const design = params.design;
        const logo = params.logo;

        if (typeof design === 'undefined') {
            throw new RevenexxException('Missing required parameter: "design"');
        }

        const apiPath = '/v1/links/qr/designs/{design}/logo'.replace('{design}', encodeURIComponent(Client.simpleValue(design)));
        const apiPayload: Payload = {};
        if (typeof logo !== 'undefined') {
            apiPayload['logo'] = logo;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "multipart/form-data",
            "accept": "application/json",
        }

        return this.client.chunkedUpload(
            'post',
            uri,
            apiHeaders,
            apiPayload,
            onProgress
        );
    }
}
