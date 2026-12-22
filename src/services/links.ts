import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { LinksHostSettingsCodeAlphabet } from '../enums/links-host-settings-code-alphabet';
import { LinksHostSettingsUnknownPath } from '../enums/links-host-settings-unknown-path';
import { LinkInputKind } from '../enums/link-input-kind';
import { LinkInputMatch } from '../enums/link-input-match';
import { LinkInputRedirectStatus } from '../enums/link-input-redirect-status';
import { LinkInputStatus } from '../enums/link-input-status';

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
     * @param {LinksHostSettingsCodeAlphabet} params.codeAlphabet - 
     * @param {boolean} params.codeCaseSensitive - 
     * @param {number} params.codeLength - 
     * @param {string} params.rootRedirect - 
     * @param {LinksHostSettingsUnknownPath} params.unknownPath - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.LinksHost }>}
     */
    linksHostUpdate(params: { host: string, codeAlphabet?: LinksHostSettingsCodeAlphabet, codeCaseSensitive?: boolean, codeLength?: number, rootRedirect?: string, unknownPath?: LinksHostSettingsUnknownPath }): Promise<{ data: Models.LinksHost }> {
        Client.onlyParams(arguments, ['host', 'codeAlphabet', 'codeCaseSensitive', 'codeLength', 'rootRedirect', 'unknownPath']);
        const host = params?.host;
        const codeAlphabet = params?.codeAlphabet;
        const codeCaseSensitive = params?.codeCaseSensitive;
        const codeLength = params?.codeLength;
        const rootRedirect = params?.rootRedirect;
        const unknownPath = params?.unknownPath;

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
    linksLinkIndex(params?: { host?: string, kind?: string, q?: string, page?: string }): Promise<Models.LinkPage> {
        Client.onlyParams(arguments, ['host', 'kind', 'q', 'page']);
        const host = params?.host;
        const kind = params?.kind;
        const q = params?.q;
        const page = params?.page;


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
     * @param {LinkInputKind} params.kind - 
     * @param {LinkInputMatch} params.match - 
     * @param {boolean} params.passQuery - 
     * @param {string} params.xpath - Leave out for a short link to get a code from the host's settings.
     * @param {LinkInputRedirectStatus} params.redirectStatus - 
     * @param {LinkInputStatus} params.status - 
     * @param {string[]} params.tags - 
     * @param {Models.LinksTarget[]} params.targets - 
     * @param {string} params.title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     */
    linksLinkStore(params?: { campaignId?: string, expiresAt?: string, host?: string, kind?: LinkInputKind, match?: LinkInputMatch, passQuery?: boolean, xpath?: string, redirectStatus?: LinkInputRedirectStatus, status?: LinkInputStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string }): Promise<{ data: Models.Link }> {
        Client.onlyParams(arguments, ['campaignId', 'expiresAt', 'host', 'kind', 'match', 'passQuery', 'xpath', 'redirectStatus', 'status', 'tags', 'targets', 'title']);
        const campaignId = params?.campaignId;
        const expiresAt = params?.expiresAt;
        const host = params?.host;
        const kind = params?.kind;
        const match = params?.match;
        const passQuery = params?.passQuery;
        const xpath = params?.xpath;
        const redirectStatus = params?.redirectStatus;
        const status = params?.status;
        const tags = params?.tags;
        const targets = params?.targets;
        const title = params?.title;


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
    linksLinkDestroy(params: { link: string }): Promise<{}> {
        Client.onlyParams(arguments, ['link']);
        const link = params?.link;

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
    linksLinkShow(params: { link: string }): Promise<{ data: Models.Link }> {
        Client.onlyParams(arguments, ['link']);
        const link = params?.link;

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
     * @param {LinkInputKind} params.kind - 
     * @param {LinkInputMatch} params.match - 
     * @param {boolean} params.passQuery - 
     * @param {string} params.xpath - Leave out for a short link to get a code from the host's settings.
     * @param {LinkInputRedirectStatus} params.redirectStatus - 
     * @param {LinkInputStatus} params.status - 
     * @param {string[]} params.tags - 
     * @param {Models.LinksTarget[]} params.targets - 
     * @param {string} params.title - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.Link }>}
     */
    linksLinkUpdate(params: { link: string, campaignId?: string, expiresAt?: string, host?: string, kind?: LinkInputKind, match?: LinkInputMatch, passQuery?: boolean, xpath?: string, redirectStatus?: LinkInputRedirectStatus, status?: LinkInputStatus, tags?: string[], targets?: Models.LinksTarget[], title?: string }): Promise<{ data: Models.Link }> {
        Client.onlyParams(arguments, ['link', 'campaignId', 'expiresAt', 'host', 'kind', 'match', 'passQuery', 'xpath', 'redirectStatus', 'status', 'tags', 'targets', 'title']);
        const link = params?.link;
        const campaignId = params?.campaignId;
        const expiresAt = params?.expiresAt;
        const host = params?.host;
        const kind = params?.kind;
        const match = params?.match;
        const passQuery = params?.passQuery;
        const xpath = params?.xpath;
        const redirectStatus = params?.redirectStatus;
        const status = params?.status;
        const tags = params?.tags;
        const targets = params?.targets;
        const title = params?.title;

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
    linksLinkQr(params: { link: string, format?: string, design?: string, size?: string }): Promise<string> {
        Client.onlyParams(arguments, ['link', 'format', 'design', 'size']);
        const link = params?.link;
        const format = params?.format;
        const design = params?.design;
        const size = params?.size;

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
    linksLinkQrCheck(params: { link: string, design?: string, distanceCm?: string }): Promise<{ data: Models.LinksScanCheck }> {
        Client.onlyParams(arguments, ['link', 'design', 'distanceCm']);
        const link = params?.link;
        const design = params?.design;
        const distanceCm = params?.distanceCm;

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
    linksLinkStats(params: { link: string, from?: string, to?: string }): Promise<{ data: Models.LinkStats }> {
        Client.onlyParams(arguments, ['link', 'from', 'to']);
        const link = params?.link;
        const from = params?.from;
        const to = params?.to;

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
    linksQrColorStore(params?: { data?: object }): Promise<{ data: Models.LinksQrColor }> {
        Client.onlyParams(arguments, ['data']);
        const data = params?.data;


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
    linksQrColorDestroy(params: { color: string }): Promise<{}> {
        Client.onlyParams(arguments, ['color']);
        const color = params?.color;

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
    linksQrColorUpdate(params: { color: string, data?: object }): Promise<{ data: Models.LinksQrColor }> {
        Client.onlyParams(arguments, ['color', 'data']);
        const color = params?.color;
        const data = params?.data;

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
    linksQrDesignStore(params?: { data?: object }): Promise<{ data: Models.LinksQrDesign }> {
        Client.onlyParams(arguments, ['data']);
        const data = params?.data;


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
    linksQrDesignDestroy(params: { design: string }): Promise<{}> {
        Client.onlyParams(arguments, ['design']);
        const design = params?.design;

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
    linksQrDesignUpdate(params: { design: string, data?: object }): Promise<{ data: Models.LinksQrDesign }> {
        Client.onlyParams(arguments, ['design', 'data']);
        const design = params?.design;
        const data = params?.data;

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
    linksQrDesignLogoDestroy(params: { design: string }): Promise<{ data: Models.LinksQrDesign }> {
        Client.onlyParams(arguments, ['design']);
        const design = params?.design;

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
    linksQrDesignLogoStore(params: { design: string, logo?: File, onProgress?: (progress: UploadProgress) => void }): Promise<{ data: Models.LinksQrDesign }> {
        Client.onlyParams(arguments, ['design', 'logo', 'onProgress']);
        const onProgress = params?.onProgress as (progress: UploadProgress) => void;
        const design = params?.design;
        const logo = params?.logo;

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
