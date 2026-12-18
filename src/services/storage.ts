import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AssetStoreVisibility } from '../enums/asset-store-visibility';
import { UploadStoreVisibility } from '../enums/upload-store-visibility';

export class Storage {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the media assets in this tenant, newest first. Narrow the list with
     * `filter[folder_id]`, `filter[kind]`, `filter[status]` and a
     * `filter[created_at][gte]`/`[lte]` range; search original names, display
     * names, alt text and descriptions with `search`; order by `created_at`,
     * `size_bytes` or `original_name` (prefix with `-` to reverse). One page is
     * returned, 50 records by default and 200 at most.
     * 
     * Records only: no file content is returned — fetch bytes with
     * `GET /assets/{id}/download` or hand out a link with
     * `POST /assets/{id}/sign`. Deleted assets are not listed.
     *
     * @param {string} params.search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource[]; links: { first: string | null; last: string | null; next: string | null; prev: string | null }; meta: { current_page: number; from: number | null; last_page: number; links: ({ active: boolean; label: string; url: string | null })[]; path: string | null; per_page: number; to: number | null; total: number } }>}
     */
    assetIndex(params?: { search?: string }): Promise<{ data: Models.AssetResource[]; links: { first: string | null; last: string | null; next: string | null; prev: string | null }; meta: { current_page: number; from: number | null; last_page: number; links: ({ active: boolean; label: string; url: string | null })[]; path: string | null; per_page: number; to: number | null; total: number } }>;
    /**
     * List the media assets in this tenant, newest first. Narrow the list with
     * `filter[folder_id]`, `filter[kind]`, `filter[status]` and a
     * `filter[created_at][gte]`/`[lte]` range; search original names, display
     * names, alt text and descriptions with `search`; order by `created_at`,
     * `size_bytes` or `original_name` (prefix with `-` to reverse). One page is
     * returned, 50 records by default and 200 at most.
     * 
     * Records only: no file content is returned — fetch bytes with
     * `GET /assets/{id}/download` or hand out a link with
     * `POST /assets/{id}/sign`. Deleted assets are not listed.
     *
     * @param {string} search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource[]; links: { first: string | null; last: string | null; next: string | null; prev: string | null }; meta: { current_page: number; from: number | null; last_page: number; links: ({ active: boolean; label: string; url: string | null })[]; path: string | null; per_page: number; to: number | null; total: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetIndex(search?: string): Promise<{ data: Models.AssetResource[]; links: { first: string | null; last: string | null; next: string | null; prev: string | null }; meta: { current_page: number; from: number | null; last_page: number; links: ({ active: boolean; label: string; url: string | null })[]; path: string | null; per_page: number; to: number | null; total: number } }>;
    assetIndex(
        paramsOrFirst?: { search?: string } | string    
    ): Promise<{ data: Models.AssetResource[]; links: { first: string | null; last: string | null; next: string | null; prev: string | null }; meta: { current_page: number; from: number | null; last_page: number; links: ({ active: boolean; label: string; url: string | null })[]; path: string | null; per_page: number; to: number | null; total: number } }> {
        let params: { search?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { search?: string };
        } else {
            params = {
                search: paramsOrFirst as string            
            };
        }
        
        const search = params.search;


        const apiPath = '/v1/storage/assets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "search", search);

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
     * Upload one file into this tenant's media library. The file is checked
     * against the tenant's single-file limit and its remaining storage quota,
     * its media type is sniffed from the content rather than trusted from the
     * request, and it is virus-scanned before anything is written. The stored
     * asset comes back with status `pending_processing`; metadata extraction
     * finishes asynchronously and moves it to `available`. `folder_id`,
     * `visibility`, `alt_text`, `description`, `display_name` and `tags` are
     * applied on the way in; set `unpack` to also queue an uploaded archive's
     * members for ingestion.
     * 
     * Every call creates a new asset — this never replaces the content of an
     * existing one — and it takes exactly one file. Use `POST /assets/bulk` for
     * several.
     *
     * @param {File} params.file - Maximum file size: 98304 kilobytes.
     * @param {string} params.altText - 
     * @param {string} params.description - 
     * @param {string} params.displayName - 
     * @param {string} params.folderId - 
     * @param {boolean} params.keepArchive - 
     * @param {string[]} params.tags - 
     * @param {boolean} params.unpack - Archives only: unpack the members after upload (see AssetController).
     * @param {AssetStoreVisibility} params.visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     */
    assetStore(params: { file: File, altText?: string, description?: string, displayName?: string, folderId?: string, keepArchive?: boolean, tags?: string[], unpack?: boolean, visibility?: AssetStoreVisibility, onProgress?: (progress: UploadProgress) => void }): Promise<{ data: Models.AssetResource }>;
    /**
     * Upload one file into this tenant's media library. The file is checked
     * against the tenant's single-file limit and its remaining storage quota,
     * its media type is sniffed from the content rather than trusted from the
     * request, and it is virus-scanned before anything is written. The stored
     * asset comes back with status `pending_processing`; metadata extraction
     * finishes asynchronously and moves it to `available`. `folder_id`,
     * `visibility`, `alt_text`, `description`, `display_name` and `tags` are
     * applied on the way in; set `unpack` to also queue an uploaded archive's
     * members for ingestion.
     * 
     * Every call creates a new asset — this never replaces the content of an
     * existing one — and it takes exactly one file. Use `POST /assets/bulk` for
     * several.
     *
     * @param {File} file - Maximum file size: 98304 kilobytes.
     * @param {string} altText - 
     * @param {string} description - 
     * @param {string} displayName - 
     * @param {string} folderId - 
     * @param {boolean} keepArchive - 
     * @param {string[]} tags - 
     * @param {boolean} unpack - Archives only: unpack the members after upload (see AssetController).
     * @param {AssetStoreVisibility} visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetStore(file: File, altText?: string, description?: string, displayName?: string, folderId?: string, keepArchive?: boolean, tags?: string[], unpack?: boolean, visibility?: AssetStoreVisibility, onProgress?: (progress: UploadProgress) => void): Promise<{ data: Models.AssetResource }>;
    assetStore(
        paramsOrFirst: { file: File, altText?: string, description?: string, displayName?: string, folderId?: string, keepArchive?: boolean, tags?: string[], unpack?: boolean, visibility?: AssetStoreVisibility, onProgress?: (progress: UploadProgress) => void } | File,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (boolean)?, (string[])?, (boolean)?, (AssetStoreVisibility)?,((progress: UploadProgress) => void)?]    
    ): Promise<{ data: Models.AssetResource }> {
        let params: { file: File, altText?: string, description?: string, displayName?: string, folderId?: string, keepArchive?: boolean, tags?: string[], unpack?: boolean, visibility?: AssetStoreVisibility };
        let onProgress: ((progress: UploadProgress) => void);
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('file' in paramsOrFirst || 'altText' in paramsOrFirst || 'description' in paramsOrFirst || 'displayName' in paramsOrFirst || 'folderId' in paramsOrFirst || 'keepArchive' in paramsOrFirst || 'tags' in paramsOrFirst || 'unpack' in paramsOrFirst || 'visibility' in paramsOrFirst || 'onProgress' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { file: File, altText?: string, description?: string, displayName?: string, folderId?: string, keepArchive?: boolean, tags?: string[], unpack?: boolean, visibility?: AssetStoreVisibility };
            onProgress = (paramsOrFirst as { onProgress?: (progress: UploadProgress) => void } | undefined)?.onProgress as ((progress: UploadProgress) => void);
        } else {
            params = {
                file: paramsOrFirst as File,
                altText: rest[0] as string,
                description: rest[1] as string,
                displayName: rest[2] as string,
                folderId: rest[3] as string,
                keepArchive: rest[4] as boolean,
                tags: rest[5] as string[],
                unpack: rest[6] as boolean,
                visibility: rest[7] as AssetStoreVisibility            
            };
            onProgress = rest[8] as ((progress: UploadProgress) => void);
        }
        
        const file = params.file;
        const altText = params.altText;
        const description = params.description;
        const displayName = params.displayName;
        const folderId = params.folderId;
        const keepArchive = params.keepArchive;
        const tags = params.tags;
        const unpack = params.unpack;
        const visibility = params.visibility;

        if (typeof file === 'undefined') {
            throw new RevenexxException('Missing required parameter: "file"');
        }

        const apiPath = '/v1/storage/assets';
        const apiPayload: Payload = {};
        if (typeof altText !== 'undefined') {
            apiPayload['alt_text'] = altText;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof displayName !== 'undefined') {
            apiPayload['display_name'] = displayName;
        }
        if (typeof file !== 'undefined') {
            apiPayload['file'] = file;
        }
        if (typeof folderId !== 'undefined') {
            apiPayload['folder_id'] = folderId;
        }
        if (typeof keepArchive !== 'undefined') {
            apiPayload['keep_archive'] = keepArchive;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof unpack !== 'undefined') {
            apiPayload['unpack'] = unpack;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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

    /**
     * Upload a batch of files in one request under `files`, each ingested
     * exactly as `POST /assets` ingests a single file. The batch is rejected as
     * a whole when it carries no files, more files than one request may carry,
     * or too many bytes in total. Past that point every file is attempted
     * independently and the call answers 207 with a `results` entry per file:
     * either the created asset or the error that rejected it. A partial failure
     * is therefore a successful call, not an error status — read `results`.
     * 
     * Only `folder_id` and `visibility` apply, and they apply to the whole
     * batch; per-file metadata is not accepted here. Set it afterwards with
     * `PATCH /assets/{id}`.
     *
     * @param {string} params.folderId - 
     * @param {string} params.visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ results: ({ asset: Models.AssetResource; status: 'created' } | { error: { code: string; details: string; message: string }; filename: string; status: 'failed' })[] }>}
     */
    assetBulk(params?: { folderId?: string, visibility?: string }): Promise<{ results: ({ asset: Models.AssetResource; status: 'created' } | { error: { code: string; details: string; message: string }; filename: string; status: 'failed' })[] }>;
    /**
     * Upload a batch of files in one request under `files`, each ingested
     * exactly as `POST /assets` ingests a single file. The batch is rejected as
     * a whole when it carries no files, more files than one request may carry,
     * or too many bytes in total. Past that point every file is attempted
     * independently and the call answers 207 with a `results` entry per file:
     * either the created asset or the error that rejected it. A partial failure
     * is therefore a successful call, not an error status — read `results`.
     * 
     * Only `folder_id` and `visibility` apply, and they apply to the whole
     * batch; per-file metadata is not accepted here. Set it afterwards with
     * `PATCH /assets/{id}`.
     *
     * @param {string} folderId - 
     * @param {string} visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ results: ({ asset: Models.AssetResource; status: 'created' } | { error: { code: string; details: string; message: string }; filename: string; status: 'failed' })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetBulk(folderId?: string, visibility?: string): Promise<{ results: ({ asset: Models.AssetResource; status: 'created' } | { error: { code: string; details: string; message: string }; filename: string; status: 'failed' })[] }>;
    assetBulk(
        paramsOrFirst?: { folderId?: string, visibility?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ results: ({ asset: Models.AssetResource; status: 'created' } | { error: { code: string; details: string; message: string }; filename: string; status: 'failed' })[] }> {
        let params: { folderId?: string, visibility?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { folderId?: string, visibility?: string };
        } else {
            params = {
                folderId: paramsOrFirst as string,
                visibility: rest[0] as string            
            };
        }
        
        const folderId = params.folderId;
        const visibility = params.visibility;


        const apiPath = '/v1/storage/assets/bulk';
        const apiPayload: Payload = {};
        if (typeof folderId !== 'undefined') {
            apiPayload['folder_id'] = folderId;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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
     * Soft-delete an asset: it stops being listed and served, its status
     * becomes `soft_deleted`, and it is scheduled for permanent deletion once
     * the retention window has passed. Until then `POST /assets/{id}/restore`
     * brings it back.
     * 
     * The stored file is not erased at this point and its bytes still count
     * against the tenant's storage quota — use `DELETE /assets/{id}/permanent`
     * to erase it and free the quota immediately.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    assetDestroy(params: { id: string }): Promise<{}>;
    /**
     * Soft-delete an asset: it stops being listed and served, its status
     * becomes `soft_deleted`, and it is scheduled for permanent deletion once
     * the retention window has passed. Until then `POST /assets/{id}/restore`
     * brings it back.
     * 
     * The stored file is not erased at this point and its bytes still count
     * against the tenant's storage quota — use `DELETE /assets/{id}/permanent`
     * to erase it and free the quota immediately.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetDestroy(id: string): Promise<{}>;
    assetDestroy(
        paramsOrFirst: { id: string } | string    
    ): Promise<{}> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Fetch one asset's record by id: name, folder, media type, size, status,
     * tags, the extracted metadata and the delivery URL (null for a private
     * asset, which is reachable only through a signed URL). Metadata only — the
     * bytes are served by `GET /assets/{id}/download`. A deleted asset is not
     * visible here until `POST /assets/{id}/restore` brings it back.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     */
    assetShow(params: { id: string }): Promise<{ data: Models.AssetResource }>;
    /**
     * Fetch one asset's record by id: name, folder, media type, size, status,
     * tags, the extracted metadata and the delivery URL (null for a private
     * asset, which is reachable only through a signed URL). Metadata only — the
     * bytes are served by `GET /assets/{id}/download`. A deleted asset is not
     * visible here until `POST /assets/{id}/restore` brings it back.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetShow(id: string): Promise<{ data: Models.AssetResource }>;
    assetShow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.AssetResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Change an asset's metadata: `display_name`, `alt_text`, `description`,
     * `visibility` and `tags`. Sending `folder_id` moves it and sending `name`
     * renames it; either re-derives the asset's public delivery path, so links
     * built from the old path stop resolving. Only the fields present in the
     * request are touched.
     * 
     * The stored file itself is never modified here — to change the content,
     * upload a new asset.
     *
     * @param {string} params.id - 
     * @param {string} params.altText - 
     * @param {string} params.description - 
     * @param {string} params.displayName - 
     * @param {string} params.folderId - 
     * @param {string} params.name - 
     * @param {string[]} params.tags - 
     * @param {AssetStoreVisibility} params.visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     */
    assetUpdate(params: { id: string, altText?: string, description?: string, displayName?: string, folderId?: string, name?: string, tags?: string[], visibility?: AssetStoreVisibility }): Promise<{ data: Models.AssetResource }>;
    /**
     * Change an asset's metadata: `display_name`, `alt_text`, `description`,
     * `visibility` and `tags`. Sending `folder_id` moves it and sending `name`
     * renames it; either re-derives the asset's public delivery path, so links
     * built from the old path stop resolving. Only the fields present in the
     * request are touched.
     * 
     * The stored file itself is never modified here — to change the content,
     * upload a new asset.
     *
     * @param {string} id - 
     * @param {string} altText - 
     * @param {string} description - 
     * @param {string} displayName - 
     * @param {string} folderId - 
     * @param {string} name - 
     * @param {string[]} tags - 
     * @param {AssetStoreVisibility} visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetUpdate(id: string, altText?: string, description?: string, displayName?: string, folderId?: string, name?: string, tags?: string[], visibility?: AssetStoreVisibility): Promise<{ data: Models.AssetResource }>;
    assetUpdate(
        paramsOrFirst: { id: string, altText?: string, description?: string, displayName?: string, folderId?: string, name?: string, tags?: string[], visibility?: AssetStoreVisibility } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string[])?, (AssetStoreVisibility)?]    
    ): Promise<{ data: Models.AssetResource }> {
        let params: { id: string, altText?: string, description?: string, displayName?: string, folderId?: string, name?: string, tags?: string[], visibility?: AssetStoreVisibility };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, altText?: string, description?: string, displayName?: string, folderId?: string, name?: string, tags?: string[], visibility?: AssetStoreVisibility };
        } else {
            params = {
                id: paramsOrFirst as string,
                altText: rest[0] as string,
                description: rest[1] as string,
                displayName: rest[2] as string,
                folderId: rest[3] as string,
                name: rest[4] as string,
                tags: rest[5] as string[],
                visibility: rest[6] as AssetStoreVisibility            
            };
        }
        
        const id = params.id;
        const altText = params.altText;
        const description = params.description;
        const displayName = params.displayName;
        const folderId = params.folderId;
        const name = params.name;
        const tags = params.tags;
        const visibility = params.visibility;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof altText !== 'undefined') {
            apiPayload['alt_text'] = altText;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof displayName !== 'undefined') {
            apiPayload['display_name'] = displayName;
        }
        if (typeof folderId !== 'undefined') {
            apiPayload['folder_id'] = folderId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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
     * Report how far the rendering of a PDF asset is: `pages_done` of
     * `page_count` while the status is `rendering`, then `ready` or `failed`.
     * `revision` names the render that is delivered; pass it as `v` with the
     * delivery parameters `d=manifest|outline|page|thumb|text`.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.DocumentRenderResource }>}
     */
    documentShow(params: { id: string }): Promise<{ data: Models.DocumentRenderResource }>;
    /**
     * Report how far the rendering of a PDF asset is: `pages_done` of
     * `page_count` while the status is `rendering`, then `ready` or `failed`.
     * `revision` names the render that is delivered; pass it as `v` with the
     * delivery parameters `d=manifest|outline|page|thumb|text`.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.DocumentRenderResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    documentShow(id: string): Promise<{ data: Models.DocumentRenderResource }>;
    documentShow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.DocumentRenderResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/document'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Turn a PDF asset into page images, thumbnails, the words of each page
     * with their position, and the table of contents. Runs in the background;
     * a catalogue of 600 pages takes minutes. Poll `GET /assets/{id}/document`
     * or listen for `revenexx.storage.asset.document_rendered`. Calling this
     * for a rendered asset renders it again: the old pages are delivered until
     * the new ones are complete. While a render is running, that one is
     * answered and no second one starts.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.DocumentRenderResource }>}
     */
    documentStore(params: { id: string }): Promise<{ data: Models.DocumentRenderResource }>;
    /**
     * Turn a PDF asset into page images, thumbnails, the words of each page
     * with their position, and the table of contents. Runs in the background;
     * a catalogue of 600 pages takes minutes. Poll `GET /assets/{id}/document`
     * or listen for `revenexx.storage.asset.document_rendered`. Calling this
     * for a rendered asset renders it again: the old pages are delivered until
     * the new ones are complete. While a render is running, that one is
     * answered and no second one starts.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.DocumentRenderResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    documentStore(id: string): Promise<{ data: Models.DocumentRenderResource }>;
    documentStore(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.DocumentRenderResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/document'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Stream the asset's original file back as an attachment, named after the
     * asset. This is the authenticated read path — every call carries the
     * caller's credentials — and the bytes are the ones that were uploaded: no
     * resizing, re-encoding or other transformation is applied.
     * 
     * To let a browser, an email or a third party fetch the file without an API
     * credential, mint a link with `POST /assets/{id}/sign` instead.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     */
    assetDownload(params: { id: string }): Promise<ArrayBuffer>;
    /**
     * Stream the asset's original file back as an attachment, named after the
     * asset. This is the authenticated read path — every call carries the
     * caller's credentials — and the bytes are the ones that were uploaded: no
     * resizing, re-encoding or other transformation is applied.
     * 
     * To let a browser, an email or a third party fetch the file without an API
     * credential, mint a link with `POST /assets/{id}/sign` instead.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetDownload(id: string): Promise<ArrayBuffer>;
    assetDownload(
        paramsOrFirst: { id: string } | string    
    ): Promise<ArrayBuffer> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/download'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/octet-stream",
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
     * Erase an asset and its stored file for good and credit its bytes back to
     * the tenant's used storage. Works on live and soft-deleted assets alike.
     * 
     * This cannot be undone: there is no restore afterwards, and links to the
     * asset stop resolving at once. Use `DELETE /assets/{id}` for the
     * reversible variant. Requires the elevated (admin) tier.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    assetPermanent(params: { id: string }): Promise<{}>;
    /**
     * Erase an asset and its stored file for good and credit its bytes back to
     * the tenant's used storage. Works on live and soft-deleted assets alike.
     * 
     * This cannot be undone: there is no restore afterwards, and links to the
     * asset stop resolving at once. Use `DELETE /assets/{id}` for the
     * reversible variant. Requires the elevated (admin) tier.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetPermanent(id: string): Promise<{}>;
    assetPermanent(
        paramsOrFirst: { id: string } | string    
    ): Promise<{}> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/permanent'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Re-run post-upload processing for one asset. It returns to
     * `pending_processing` and the job re-extracts its metadata — and, for a 3D
     * model, re-renders the preview and mesh derivatives — before marking it
     * `available` again. The usual reason is an asset stuck in
     * `processing_failed`.
     * 
     * The stored file is neither re-uploaded nor altered, and no thumbnails are
     * produced: delivery transforms are applied on the fly when the asset is
     * served, not here.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     */
    assetReprocess(params: { id: string }): Promise<{ data: Models.AssetResource }>;
    /**
     * Re-run post-upload processing for one asset. It returns to
     * `pending_processing` and the job re-extracts its metadata — and, for a 3D
     * model, re-renders the preview and mesh derivatives — before marking it
     * `available` again. The usual reason is an asset stuck in
     * `processing_failed`.
     * 
     * The stored file is neither re-uploaded nor altered, and no thumbnails are
     * produced: delivery transforms are applied on the fly when the asset is
     * served, not here.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetReprocess(id: string): Promise<{ data: Models.AssetResource }>;
    assetReprocess(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.AssetResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/reprocess'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Bring a soft-deleted asset back: the scheduled permanent deletion is
     * cleared and the asset returns to `available`, listed and served again
     * under its original path. Only works while the asset is still inside its
     * retention window — once it has been erased, by
     * `DELETE /assets/{id}/permanent` or by the retention sweep, there is
     * nothing left to restore.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     */
    assetRestore(params: { id: string }): Promise<{ data: Models.AssetResource }>;
    /**
     * Bring a soft-deleted asset back: the scheduled permanent deletion is
     * cleared and the asset returns to `available`, listed and served again
     * under its original path. Only works while the asset is still inside its
     * retention window — once it has been erased, by
     * `DELETE /assets/{id}/permanent` or by the retention sweep, there is
     * nothing left to restore.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.AssetResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetRestore(id: string): Promise<{ data: Models.AssetResource }>;
    assetRestore(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.AssetResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Mint a time-limited URL that serves this asset without an API credential
     * — the way to hand a private asset to a browser, an email or a third
     * party. `ttl_seconds` sets the lifetime: one hour by default, seven days
     * at most. The response carries the URL and the lifetime it was issued
     * with.
     * 
     * The signature is checked at the delivery edge. A link cannot be revoked
     * before it expires, so keep the lifetime short. A public asset already
     * carries an unsigned delivery URL on its record and does not need this.
     *
     * @param {string} params.id - 
     * @param {number} params.ttlSeconds - 
     * @throws {RevenexxException}
     * @returns {Promise<{ expires_in: number; url: string }>}
     */
    assetSign(params: { id: string, ttlSeconds?: number }): Promise<{ expires_in: number; url: string }>;
    /**
     * Mint a time-limited URL that serves this asset without an API credential
     * — the way to hand a private asset to a browser, an email or a third
     * party. `ttl_seconds` sets the lifetime: one hour by default, seven days
     * at most. The response carries the URL and the lifetime it was issued
     * with.
     * 
     * The signature is checked at the delivery edge. A link cannot be revoked
     * before it expires, so keep the lifetime short. A public asset already
     * carries an unsigned delivery URL on its record and does not need this.
     *
     * @param {string} id - 
     * @param {number} ttlSeconds - 
     * @throws {RevenexxException}
     * @returns {Promise<{ expires_in: number; url: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetSign(id: string, ttlSeconds?: number): Promise<{ expires_in: number; url: string }>;
    assetSign(
        paramsOrFirst: { id: string, ttlSeconds?: number } | string,
        ...rest: [(number)?]    
    ): Promise<{ expires_in: number; url: string }> {
        let params: { id: string, ttlSeconds?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, ttlSeconds?: number };
        } else {
            params = {
                id: paramsOrFirst as string,
                ttlSeconds: rest[0] as number            
            };
        }
        
        const id = params.id;
        const ttlSeconds = params.ttlSeconds;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/sign'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof ttlSeconds !== 'undefined') {
            apiPayload['ttl_seconds'] = ttlSeconds;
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
     * Ingest the members of an already-uploaded archive as individual assets.
     * They land in a folder named after the archive, created under
     * `target_folder_id` or, when that is omitted, under the archive's own
     * folder, and the archive's internal directory structure is mirrored
     * beneath it. Each member goes through the same pipeline as an upload —
     * media-type sniff, virus scan, quota — and a member that fails is skipped
     * rather than failing the run. `keep_archive` (true by default) decides
     * whether the archive asset itself survives.
     * 
     * Asynchronous: this answers 202 as soon as the work is queued, so poll the
     * folder or asset list for the results. Only an asset that is an archive of
     * a supported type can be unpacked; an upload can ask for the same thing
     * inline with `unpack`.
     *
     * @param {string} params.id - 
     * @param {boolean} params.keepArchive - 
     * @param {string} params.targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ asset_id: string; status: 'queued' }>}
     */
    assetUnpack(params: { id: string, keepArchive?: boolean, targetFolderId?: string }): Promise<{ asset_id: string; status: 'queued' }>;
    /**
     * Ingest the members of an already-uploaded archive as individual assets.
     * They land in a folder named after the archive, created under
     * `target_folder_id` or, when that is omitted, under the archive's own
     * folder, and the archive's internal directory structure is mirrored
     * beneath it. Each member goes through the same pipeline as an upload —
     * media-type sniff, virus scan, quota — and a member that fails is skipped
     * rather than failing the run. `keep_archive` (true by default) decides
     * whether the archive asset itself survives.
     * 
     * Asynchronous: this answers 202 as soon as the work is queued, so poll the
     * folder or asset list for the results. Only an asset that is an archive of
     * a supported type can be unpacked; an upload can ask for the same thing
     * inline with `unpack`.
     *
     * @param {string} id - 
     * @param {boolean} keepArchive - 
     * @param {string} targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ asset_id: string; status: 'queued' }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    assetUnpack(id: string, keepArchive?: boolean, targetFolderId?: string): Promise<{ asset_id: string; status: 'queued' }>;
    assetUnpack(
        paramsOrFirst: { id: string, keepArchive?: boolean, targetFolderId?: string } | string,
        ...rest: [(boolean)?, (string)?]    
    ): Promise<{ asset_id: string; status: 'queued' }> {
        let params: { id: string, keepArchive?: boolean, targetFolderId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, keepArchive?: boolean, targetFolderId?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                keepArchive: rest[0] as boolean,
                targetFolderId: rest[1] as string            
            };
        }
        
        const id = params.id;
        const keepArchive = params.keepArchive;
        const targetFolderId = params.targetFolderId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/assets/{id}/unpack'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof keepArchive !== 'undefined') {
            apiPayload['keep_archive'] = keepArchive;
        }
        if (typeof targetFolderId !== 'undefined') {
            apiPayload['target_folder_id'] = targetFolderId;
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
     * Return every folder in this tenant as one flat list ordered by path, each
     * record carrying its `parent_id` and its materialized `path`, so a client
     * can rebuild the tree without walking it. Not paginated and not filtered.
     * 
     * Folders hold no file content of their own — list a folder's assets with
     * `GET /assets` and `filter[folder_id]`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource[] }>}
     */
    folderIndex(): Promise<{ data: Models.FolderResource[] }> {

        const apiPath = '/v1/storage/folders';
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
     * Create a folder under `parent_id`, or at the library root when it is
     * omitted. The `name` is slugged into a path segment and appended to the
     * parent's path; that path is what the public delivery URL of every asset
     * inside it is built from, so two siblings may not slug to the same
     * segment.
     * 
     * Creating a folder moves nothing into it — assign assets with
     * `folder_id` on upload or with `PATCH /assets/{id}`.
     *
     * @param {string} params.name - 
     * @param {string} params.parentId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     */
    folderStore(params: { name: string, parentId?: string }): Promise<{ data: Models.FolderResource }>;
    /**
     * Create a folder under `parent_id`, or at the library root when it is
     * omitted. The `name` is slugged into a path segment and appended to the
     * parent's path; that path is what the public delivery URL of every asset
     * inside it is built from, so two siblings may not slug to the same
     * segment.
     * 
     * Creating a folder moves nothing into it — assign assets with
     * `folder_id` on upload or with `PATCH /assets/{id}`.
     *
     * @param {string} name - 
     * @param {string} parentId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    folderStore(name: string, parentId?: string): Promise<{ data: Models.FolderResource }>;
    folderStore(
        paramsOrFirst: { name: string, parentId?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ data: Models.FolderResource }> {
        let params: { name: string, parentId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, parentId?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                parentId: rest[0] as string            
            };
        }
        
        const name = params.name;
        const parentId = params.parentId;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/storage/folders';
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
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
     * Delete a folder. By default it has to be empty: a folder that still holds
     * folders or assets is refused, so pass `recursive=true` to delete it
     * together with everything beneath it.
     * 
     * A recursive delete soft-deletes the assets it takes with it — their files
     * are not erased and their bytes still count against the tenant's storage
     * quota, and each remains restorable through `POST /assets/{id}/restore`.
     * System folders cannot be deleted.
     *
     * @param {string} params.id - 
     * @param {boolean} params.recursive - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    folderDestroy(params: { id: string, recursive?: boolean }): Promise<{}>;
    /**
     * Delete a folder. By default it has to be empty: a folder that still holds
     * folders or assets is refused, so pass `recursive=true` to delete it
     * together with everything beneath it.
     * 
     * A recursive delete soft-deletes the assets it takes with it — their files
     * are not erased and their bytes still count against the tenant's storage
     * quota, and each remains restorable through `POST /assets/{id}/restore`.
     * System folders cannot be deleted.
     *
     * @param {string} id - 
     * @param {boolean} recursive - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    folderDestroy(id: string, recursive?: boolean): Promise<{}>;
    folderDestroy(
        paramsOrFirst: { id: string, recursive?: boolean } | string,
        ...rest: [(boolean)?]    
    ): Promise<{}> {
        let params: { id: string, recursive?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, recursive?: boolean };
        } else {
            params = {
                id: paramsOrFirst as string,
                recursive: rest[0] as boolean            
            };
        }
        
        const id = params.id;
        const recursive = params.recursive;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/folders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "recursive", recursive);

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
     * Fetch one folder's record by id: its name, its parent, the materialized
     * path assets inside it are delivered under, and whether it is a system
     * folder (system folders cannot be renamed, moved or deleted).
     * 
     * Its contents are not included — list them with `GET /assets` and
     * `filter[folder_id]`, and its child folders with `GET /folders`.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     */
    folderShow(params: { id: string }): Promise<{ data: Models.FolderResource }>;
    /**
     * Fetch one folder's record by id: its name, its parent, the materialized
     * path assets inside it are delivered under, and whether it is a system
     * folder (system folders cannot be renamed, moved or deleted).
     * 
     * Its contents are not included — list them with `GET /assets` and
     * `filter[folder_id]`, and its child folders with `GET /folders`.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    folderShow(id: string): Promise<{ data: Models.FolderResource }>;
    folderShow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.FolderResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/folders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Rename a folder with `name`, move it under a different parent with
     * `parent_id` (null for the root), or both at once. Either rewrites the
     * folder's materialized path and the path of every folder beneath it, which
     * changes the public delivery URL of every asset they hold — existing links
     * built from the old path stop resolving.
     * 
     * Nothing else about the assets changes; they are not moved, re-uploaded or
     * reprocessed. A system folder cannot be changed, a folder cannot be moved
     * inside its own subtree, and the new name has to slug to a segment free
     * among its new siblings.
     *
     * @param {string} params.id - 
     * @param {string} params.name - 
     * @param {string} params.parentId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     */
    folderUpdate(params: { id: string, name?: string, parentId?: string }): Promise<{ data: Models.FolderResource }>;
    /**
     * Rename a folder with `name`, move it under a different parent with
     * `parent_id` (null for the root), or both at once. Either rewrites the
     * folder's materialized path and the path of every folder beneath it, which
     * changes the public delivery URL of every asset they hold — existing links
     * built from the old path stop resolving.
     * 
     * Nothing else about the assets changes; they are not moved, re-uploaded or
     * reprocessed. A system folder cannot be changed, a folder cannot be moved
     * inside its own subtree, and the new name has to slug to a segment free
     * among its new siblings.
     *
     * @param {string} id - 
     * @param {string} name - 
     * @param {string} parentId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.FolderResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    folderUpdate(id: string, name?: string, parentId?: string): Promise<{ data: Models.FolderResource }>;
    folderUpdate(
        paramsOrFirst: { id: string, name?: string, parentId?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ data: Models.FolderResource }> {
        let params: { id: string, name?: string, parentId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, name?: string, parentId?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                name: rest[0] as string,
                parentId: rest[1] as string            
            };
        }
        
        const id = params.id;
        const name = params.name;
        const parentId = params.parentId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/folders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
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
     * Return this tenant's SFTP sync rules, newest first, each with the account
     * and remote path it pulls from, the folder it imports into, its cron
     * schedule, whether it is enabled and when it last ran. Not paginated and
     * not filtered.
     * 
     * These are the rules themselves, not what they moved: for the files a rule
     * has actually transferred, see `GET /sftp/sync-history`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource[] }>}
     */
    syncRuleIndex(): Promise<{ data: Models.SyncRuleResource[] }> {

        const apiPath = '/v1/storage/sftp/rules';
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
     * Schedule a recurring one-way pull from a directory on the tenant's SFTP
     * storage box into this media library. `sftp_account_id` selects the
     * account, `source_path` the remote directory, `target_folder_id` the
     * folder imported assets land in, and `schedule` a cron expression (every
     * five minutes when omitted) at which the rule falls due. `options` carries
     * the per-rule knobs: recursion, include/exclude and size filters, how long
     * a remote file has to have stopped changing before it is taken, and
     * whether it is deleted from the remote after a successful transfer.
     * 
     * Each run ingests every matching remote file exactly as an upload would,
     * quota, media-type and virus checks included, and records one history
     * entry per file. Creating the rule transfers nothing: the first run
     * happens when the schedule next falls due, or immediately if you call
     * `POST /sftp/rules/{id}/run`. Nothing is ever pushed back to the remote,
     * beyond the optional delete after a successful transfer. Requires the
     * elevated (admin) tier.
     *
     * @param {string} params.sftpAccountId - 
     * @param {string} params.sourcePath - 
     * @param {boolean} params.enabled - 
     * @param {string[]} params.options - 
     * @param {string} params.schedule - 
     * @param {string} params.targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     */
    syncRuleStore(params: { sftpAccountId: string, sourcePath: string, enabled?: boolean, options?: string[], schedule?: string, targetFolderId?: string }): Promise<{ data: Models.SyncRuleResource }>;
    /**
     * Schedule a recurring one-way pull from a directory on the tenant's SFTP
     * storage box into this media library. `sftp_account_id` selects the
     * account, `source_path` the remote directory, `target_folder_id` the
     * folder imported assets land in, and `schedule` a cron expression (every
     * five minutes when omitted) at which the rule falls due. `options` carries
     * the per-rule knobs: recursion, include/exclude and size filters, how long
     * a remote file has to have stopped changing before it is taken, and
     * whether it is deleted from the remote after a successful transfer.
     * 
     * Each run ingests every matching remote file exactly as an upload would,
     * quota, media-type and virus checks included, and records one history
     * entry per file. Creating the rule transfers nothing: the first run
     * happens when the schedule next falls due, or immediately if you call
     * `POST /sftp/rules/{id}/run`. Nothing is ever pushed back to the remote,
     * beyond the optional delete after a successful transfer. Requires the
     * elevated (admin) tier.
     *
     * @param {string} sftpAccountId - 
     * @param {string} sourcePath - 
     * @param {boolean} enabled - 
     * @param {string[]} options - 
     * @param {string} schedule - 
     * @param {string} targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleStore(sftpAccountId: string, sourcePath: string, enabled?: boolean, options?: string[], schedule?: string, targetFolderId?: string): Promise<{ data: Models.SyncRuleResource }>;
    syncRuleStore(
        paramsOrFirst: { sftpAccountId: string, sourcePath: string, enabled?: boolean, options?: string[], schedule?: string, targetFolderId?: string } | string,
        ...rest: [(string)?, (boolean)?, (string[])?, (string)?, (string)?]    
    ): Promise<{ data: Models.SyncRuleResource }> {
        let params: { sftpAccountId: string, sourcePath: string, enabled?: boolean, options?: string[], schedule?: string, targetFolderId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { sftpAccountId: string, sourcePath: string, enabled?: boolean, options?: string[], schedule?: string, targetFolderId?: string };
        } else {
            params = {
                sftpAccountId: paramsOrFirst as string,
                sourcePath: rest[0] as string,
                enabled: rest[1] as boolean,
                options: rest[2] as string[],
                schedule: rest[3] as string,
                targetFolderId: rest[4] as string            
            };
        }
        
        const sftpAccountId = params.sftpAccountId;
        const sourcePath = params.sourcePath;
        const enabled = params.enabled;
        const options = params.options;
        const schedule = params.schedule;
        const targetFolderId = params.targetFolderId;

        if (typeof sftpAccountId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sftpAccountId"');
        }
        if (typeof sourcePath === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sourcePath"');
        }

        const apiPath = '/v1/storage/sftp/rules';
        const apiPayload: Payload = {};
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = options;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        if (typeof sftpAccountId !== 'undefined') {
            apiPayload['sftp_account_id'] = sftpAccountId;
        }
        if (typeof sourcePath !== 'undefined') {
            apiPayload['source_path'] = sourcePath;
        }
        if (typeof targetFolderId !== 'undefined') {
            apiPayload['target_folder_id'] = targetFolderId;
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
     * Delete a sync rule so it is never scheduled again. The assets it already
     * imported stay exactly where they are, its recorded run history is kept,
     * and nothing on the remote is touched.
     * 
     * To stop a rule only for a while, set `enabled` to false with
     * `PATCH /sftp/rules/{id}` instead — a deleted rule cannot be restored.
     * Requires the elevated (admin) tier.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    syncRuleDestroy(params: { id: string }): Promise<{}>;
    /**
     * Delete a sync rule so it is never scheduled again. The assets it already
     * imported stay exactly where they are, its recorded run history is kept,
     * and nothing on the remote is touched.
     * 
     * To stop a rule only for a while, set `enabled` to false with
     * `PATCH /sftp/rules/{id}` instead — a deleted rule cannot be restored.
     * Requires the elevated (admin) tier.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleDestroy(id: string): Promise<{}>;
    syncRuleDestroy(
        paramsOrFirst: { id: string } | string    
    ): Promise<{}> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/sftp/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Fetch one sync rule's configuration by id: the account and remote path it
     * pulls from, its target folder, its cron schedule, its `options` and
     * `last_run_at`.
     * 
     * Configuration only, and `last_run_at` says when a run was last attempted,
     * not whether it succeeded. What a run did is in
     * `GET /sftp/rules/{id}/runs/{runId}` and `GET /sftp/sync-history`.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     */
    syncRuleShow(params: { id: string }): Promise<{ data: Models.SyncRuleResource }>;
    /**
     * Fetch one sync rule's configuration by id: the account and remote path it
     * pulls from, its target folder, its cron schedule, its `options` and
     * `last_run_at`.
     * 
     * Configuration only, and `last_run_at` says when a run was last attempted,
     * not whether it succeeded. What a run did is in
     * `GET /sftp/rules/{id}/runs/{runId}` and `GET /sftp/sync-history`.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleShow(id: string): Promise<{ data: Models.SyncRuleResource }>;
    syncRuleShow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.SyncRuleResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/sftp/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Change a sync rule in place: its account, remote path, target folder,
     * schedule or options, or `enabled` to pause and resume it without deleting
     * it. Only the fields present in the request are touched, but `options` is
     * replaced wholesale rather than merged — send the whole object.
     * 
     * A change takes effect from the next run; a run already in flight is not
     * affected, and nothing a previous run imported is revisited or undone.
     * Requires the elevated (admin) tier.
     *
     * @param {string} params.id - 
     * @param {boolean} params.enabled - 
     * @param {string[]} params.options - 
     * @param {string} params.schedule - 
     * @param {string} params.sftpAccountId - 
     * @param {string} params.sourcePath - 
     * @param {string} params.targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     */
    syncRuleUpdate(params: { id: string, enabled?: boolean, options?: string[], schedule?: string, sftpAccountId?: string, sourcePath?: string, targetFolderId?: string }): Promise<{ data: Models.SyncRuleResource }>;
    /**
     * Change a sync rule in place: its account, remote path, target folder,
     * schedule or options, or `enabled` to pause and resume it without deleting
     * it. Only the fields present in the request are touched, but `options` is
     * replaced wholesale rather than merged — send the whole object.
     * 
     * A change takes effect from the next run; a run already in flight is not
     * affected, and nothing a previous run imported is revisited or undone.
     * Requires the elevated (admin) tier.
     *
     * @param {string} id - 
     * @param {boolean} enabled - 
     * @param {string[]} options - 
     * @param {string} schedule - 
     * @param {string} sftpAccountId - 
     * @param {string} sourcePath - 
     * @param {string} targetFolderId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.SyncRuleResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleUpdate(id: string, enabled?: boolean, options?: string[], schedule?: string, sftpAccountId?: string, sourcePath?: string, targetFolderId?: string): Promise<{ data: Models.SyncRuleResource }>;
    syncRuleUpdate(
        paramsOrFirst: { id: string, enabled?: boolean, options?: string[], schedule?: string, sftpAccountId?: string, sourcePath?: string, targetFolderId?: string } | string,
        ...rest: [(boolean)?, (string[])?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ data: Models.SyncRuleResource }> {
        let params: { id: string, enabled?: boolean, options?: string[], schedule?: string, sftpAccountId?: string, sourcePath?: string, targetFolderId?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, enabled?: boolean, options?: string[], schedule?: string, sftpAccountId?: string, sourcePath?: string, targetFolderId?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                enabled: rest[0] as boolean,
                options: rest[1] as string[],
                schedule: rest[2] as string,
                sftpAccountId: rest[3] as string,
                sourcePath: rest[4] as string,
                targetFolderId: rest[5] as string            
            };
        }
        
        const id = params.id;
        const enabled = params.enabled;
        const options = params.options;
        const schedule = params.schedule;
        const sftpAccountId = params.sftpAccountId;
        const sourcePath = params.sourcePath;
        const targetFolderId = params.targetFolderId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/sftp/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = options;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        if (typeof sftpAccountId !== 'undefined') {
            apiPayload['sftp_account_id'] = sftpAccountId;
        }
        if (typeof sourcePath !== 'undefined') {
            apiPayload['source_path'] = sourcePath;
        }
        if (typeof targetFolderId !== 'undefined') {
            apiPayload['target_folder_id'] = targetFolderId;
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
     * Queue a run of this rule straight away, outside its schedule. Answers 202
     * with the rule id as soon as the job is queued — it does not wait for the
     * transfer and it does not hand back a run id, so follow the outcome in
     * `GET /sftp/sync-history`.
     * 
     * The rule's own schedule is untouched, and this does not enable a disabled
     * rule: the job is queued but does nothing when it picks a disabled rule
     * up. Requires the elevated (admin) tier.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ rule_id: string; status: 'queued' }>}
     */
    syncRuleRun(params: { id: string }): Promise<{ rule_id: string; status: 'queued' }>;
    /**
     * Queue a run of this rule straight away, outside its schedule. Answers 202
     * with the rule id as soon as the job is queued — it does not wait for the
     * transfer and it does not hand back a run id, so follow the outcome in
     * `GET /sftp/sync-history`.
     * 
     * The rule's own schedule is untouched, and this does not enable a disabled
     * rule: the job is queued but does nothing when it picks a disabled rule
     * up. Requires the elevated (admin) tier.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ rule_id: string; status: 'queued' }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleRun(id: string): Promise<{ rule_id: string; status: 'queued' }>;
    syncRuleRun(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ rule_id: string; status: 'queued' }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/sftp/rules/{id}/run'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Return the per-file protocol of one run of one sync rule: every entry the
     * run recorded, oldest first, with the remote source path, the asset it
     * produced, the bytes transferred, the duration and the error where one
     * applies — plus a `summary` counting those entries by status (`success`,
     * `skipped`, `failed`, `quarantined`).
     * 
     * Use it to find out what one run actually did. It is not paginated, and it
     * does not list a rule's runs: take the `run_id` from
     * `GET /sftp/sync-history`. An unknown `runId` under a rule that does exist
     * is an empty protocol, not a 404.
     *
     * @param {string} params.id - 
     * @param {string} params.runId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ entries: Models.SyncHistory[]; rule_id: string; run_id: string; summary: Record<string, number> }>}
     */
    syncRuleRunProtocol(params: { id: string, runId: string }): Promise<{ entries: Models.SyncHistory[]; rule_id: string; run_id: string; summary: Record<string, number> }>;
    /**
     * Return the per-file protocol of one run of one sync rule: every entry the
     * run recorded, oldest first, with the remote source path, the asset it
     * produced, the bytes transferred, the duration and the error where one
     * applies — plus a `summary` counting those entries by status (`success`,
     * `skipped`, `failed`, `quarantined`).
     * 
     * Use it to find out what one run actually did. It is not paginated, and it
     * does not list a rule's runs: take the `run_id` from
     * `GET /sftp/sync-history`. An unknown `runId` under a rule that does exist
     * is an empty protocol, not a 404.
     *
     * @param {string} id - 
     * @param {string} runId - 
     * @throws {RevenexxException}
     * @returns {Promise<{ entries: Models.SyncHistory[]; rule_id: string; run_id: string; summary: Record<string, number> }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleRunProtocol(id: string, runId: string): Promise<{ entries: Models.SyncHistory[]; rule_id: string; run_id: string; summary: Record<string, number> }>;
    syncRuleRunProtocol(
        paramsOrFirst: { id: string, runId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ entries: Models.SyncHistory[]; rule_id: string; run_id: string; summary: Record<string, number> }> {
        let params: { id: string, runId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, runId: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                runId: rest[0] as string            
            };
        }
        
        const id = params.id;
        const runId = params.runId;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/storage/sftp/rules/{id}/runs/{runId}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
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
     * Page through this tenant's per-file sync records across every rule,
     * newest first. Each entry names the run it belongs to, the rule, the
     * remote source path, the asset it produced where there is one, the
     * outcome — `success`, `skipped`, `failed` or `quarantined` — the bytes
     * transferred and how long it took. Narrow it with `rule_id` and a
     * `from`/`to` range on when the entry was recorded; one page is returned,
     * 50 entries by default and 200 at most.
     * 
     * This is the audit trail of what SFTP sync has brought in: every file
     * taken, skipped and rejected leaves an entry, and a run that matched
     * nothing leaves one too. To read a single run whole instead, group by
     * `run_id` and call `GET /sftp/rules/{id}/runs/{runId}`.
     *
     * @param {string} params.ruleId - 
     * @param {string} params.from - Only runs recorded at or after this instant.
     * @param {string} params.to - Only runs recorded at or before this instant.
     * @throws {RevenexxException}
     * @returns {Promise<{ current_page: number; data: Models.SyncHistory[]; first_page_url: string | null; from: number | null; last_page: number; last_page_url: string | null; links: ({ active: boolean; label: string; url: string | null })[]; next_page_url: string | null; path: string | null; per_page: number; prev_page_url: string | null; to: number | null; total: number }>}
     */
    syncRuleHistory(params?: { ruleId?: string, from?: string, to?: string }): Promise<{ current_page: number; data: Models.SyncHistory[]; first_page_url: string | null; from: number | null; last_page: number; last_page_url: string | null; links: ({ active: boolean; label: string; url: string | null })[]; next_page_url: string | null; path: string | null; per_page: number; prev_page_url: string | null; to: number | null; total: number }>;
    /**
     * Page through this tenant's per-file sync records across every rule,
     * newest first. Each entry names the run it belongs to, the rule, the
     * remote source path, the asset it produced where there is one, the
     * outcome — `success`, `skipped`, `failed` or `quarantined` — the bytes
     * transferred and how long it took. Narrow it with `rule_id` and a
     * `from`/`to` range on when the entry was recorded; one page is returned,
     * 50 entries by default and 200 at most.
     * 
     * This is the audit trail of what SFTP sync has brought in: every file
     * taken, skipped and rejected leaves an entry, and a run that matched
     * nothing leaves one too. To read a single run whole instead, group by
     * `run_id` and call `GET /sftp/rules/{id}/runs/{runId}`.
     *
     * @param {string} ruleId - 
     * @param {string} from - Only runs recorded at or after this instant.
     * @param {string} to - Only runs recorded at or before this instant.
     * @throws {RevenexxException}
     * @returns {Promise<{ current_page: number; data: Models.SyncHistory[]; first_page_url: string | null; from: number | null; last_page: number; last_page_url: string | null; links: ({ active: boolean; label: string; url: string | null })[]; next_page_url: string | null; path: string | null; per_page: number; prev_page_url: string | null; to: number | null; total: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    syncRuleHistory(ruleId?: string, from?: string, to?: string): Promise<{ current_page: number; data: Models.SyncHistory[]; first_page_url: string | null; from: number | null; last_page: number; last_page_url: string | null; links: ({ active: boolean; label: string; url: string | null })[]; next_page_url: string | null; path: string | null; per_page: number; prev_page_url: string | null; to: number | null; total: number }>;
    syncRuleHistory(
        paramsOrFirst?: { ruleId?: string, from?: string, to?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ current_page: number; data: Models.SyncHistory[]; first_page_url: string | null; from: number | null; last_page: number; last_page_url: string | null; links: ({ active: boolean; label: string; url: string | null })[]; next_page_url: string | null; path: string | null; per_page: number; prev_page_url: string | null; to: number | null; total: number }> {
        let params: { ruleId?: string, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { ruleId?: string, from?: string, to?: string };
        } else {
            params = {
                ruleId: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const ruleId = params.ruleId;
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/storage/sftp/sync-history';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "rule_id", ruleId);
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
     * Return the settings this tenant's merchants maintain in storage.
     * `external_media_hosts` lists the external hosts the delivery plane may
     * read images from: `/cdn/_ext/<host>/<path>` serves an image from such a
     * host, resized on request, without storing a copy. An empty list allows no
     * host. `updated_at` is null while nothing was ever set.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }>}
     */
    tenantSettingsShow(): Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }> {

        const apiPath = '/v1/storage/tenant/settings';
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
     * Replace `external_media_hosts`, the external hosts the delivery plane may
     * read images from. Each entry is a host name (`cdn.example.com`): no
     * scheme, path, port or IP address. Names are stored lower case, without
     * duplicates. The list applies to delivery at once. Requires the elevated
     * (admin) tier.
     *
     * @param {string[]} params.externalMediaHosts - 
     * @throws {RevenexxException}
     * @returns {Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }>}
     */
    tenantSettingsUpdate(params: { externalMediaHosts: string[] }): Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }>;
    /**
     * Replace `external_media_hosts`, the external hosts the delivery plane may
     * read images from. Each entry is a host name (`cdn.example.com`): no
     * scheme, path, port or IP address. Names are stored lower case, without
     * duplicates. The list applies to delivery at once. Requires the elevated
     * (admin) tier.
     *
     * @param {string[]} externalMediaHosts - 
     * @throws {RevenexxException}
     * @returns {Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    tenantSettingsUpdate(externalMediaHosts: string[]): Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }>;
    tenantSettingsUpdate(
        paramsOrFirst: { externalMediaHosts: string[] } | string[]    
    ): Promise<{ external_media_hosts: string[]; tenant_id: string; updated_at: string | null }> {
        let params: { externalMediaHosts: string[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { externalMediaHosts: string[] };
        } else {
            params = {
                externalMediaHosts: paramsOrFirst as string[]            
            };
        }
        
        const externalMediaHosts = params.externalMediaHosts;

        if (typeof externalMediaHosts === 'undefined') {
            throw new RevenexxException('Missing required parameter: "externalMediaHosts"');
        }

        const apiPath = '/v1/storage/tenant/settings';
        const apiPayload: Payload = {};
        if (typeof externalMediaHosts !== 'undefined') {
            apiPayload['external_media_hosts'] = externalMediaHosts;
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
     * Break this tenant's library down by asset kind — `image`, `video`,
     * `audio`, `pdf`, `document`, `archive`, `model3d`, `other` — with a count
     * and a byte total for each kind that has at least one asset, alongside the
     * tenant-wide totals.
     * 
     * A dashboard figure, not a listing: no asset is named, and nothing here
     * can be filtered. The tenant-wide byte total is the same running figure
     * `GET /tenant/usage` reports, so soft-deleted assets are counted in it.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ by_kind: Record<string, { bytes: number; count: number }>; tenant_id: string; total: { bytes: number; count: number } }>}
     */
    tenantStats(): Promise<{ by_kind: Record<string, { bytes: number; count: number }>; tenant_id: string; total: { bytes: number; count: number } }> {

        const apiPath = '/v1/storage/tenant/stats';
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
     * Report this tenant's storage consumption: the bytes in use, the byte
     * quota in force (null when the tenant is uncapped) and how many assets it
     * holds. This is the figure the quota check on upload compares against — it
     * is maintained as a running total on every upload and permanent delete
     * rather than summed on read.
     * 
     * Soft-deleted assets are still counted, because their files are still
     * stored; their bytes come back only once they are permanently deleted. For
     * the breakdown by asset kind, see `GET /tenant/stats`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ asset_count: number; storage_bytes_max: number; storage_bytes_used: number; tenant_id: string }>}
     */
    tenantUsage(): Promise<{ asset_count: number; storage_bytes_max: number; storage_bytes_used: number; tenant_id: string }> {

        const apiPath = '/v1/storage/tenant/usage';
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
     * Announce a file that is too large for `POST /assets`. The name, the size
     * and the remaining storage quota are checked here, before any byte is
     * sent. The answer says how to cut the file: `part_count` parts of
     * `part_size` bytes, the last one shorter. Send them with
     * `PUT /uploads/{id}/parts/{number}`, part 1 first, then call
     * `POST /uploads/{id}/complete`. An upload that receives nothing until
     * `expires_at` is removed. `folder_id`, `visibility`, `alt_text`,
     * `description`, `display_name` and `tags` are applied to the asset.
     *
     * @param {string} params.fileName - 
     * @param {number} params.sizeBytes - 
     * @param {string} params.altText - 
     * @param {string} params.description - 
     * @param {string} params.displayName - 
     * @param {string} params.folderId - 
     * @param {string[]} params.tags - 
     * @param {UploadStoreVisibility} params.visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     */
    uploadStore(params: { fileName: string, sizeBytes: number, altText?: string, description?: string, displayName?: string, folderId?: string, tags?: string[], visibility?: UploadStoreVisibility }): Promise<{ data: Models.UploadResource }>;
    /**
     * Announce a file that is too large for `POST /assets`. The name, the size
     * and the remaining storage quota are checked here, before any byte is
     * sent. The answer says how to cut the file: `part_count` parts of
     * `part_size` bytes, the last one shorter. Send them with
     * `PUT /uploads/{id}/parts/{number}`, part 1 first, then call
     * `POST /uploads/{id}/complete`. An upload that receives nothing until
     * `expires_at` is removed. `folder_id`, `visibility`, `alt_text`,
     * `description`, `display_name` and `tags` are applied to the asset.
     *
     * @param {string} fileName - 
     * @param {number} sizeBytes - 
     * @param {string} altText - 
     * @param {string} description - 
     * @param {string} displayName - 
     * @param {string} folderId - 
     * @param {string[]} tags - 
     * @param {UploadStoreVisibility} visibility - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    uploadStore(fileName: string, sizeBytes: number, altText?: string, description?: string, displayName?: string, folderId?: string, tags?: string[], visibility?: UploadStoreVisibility): Promise<{ data: Models.UploadResource }>;
    uploadStore(
        paramsOrFirst: { fileName: string, sizeBytes: number, altText?: string, description?: string, displayName?: string, folderId?: string, tags?: string[], visibility?: UploadStoreVisibility } | string,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string[])?, (UploadStoreVisibility)?]    
    ): Promise<{ data: Models.UploadResource }> {
        let params: { fileName: string, sizeBytes: number, altText?: string, description?: string, displayName?: string, folderId?: string, tags?: string[], visibility?: UploadStoreVisibility };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { fileName: string, sizeBytes: number, altText?: string, description?: string, displayName?: string, folderId?: string, tags?: string[], visibility?: UploadStoreVisibility };
        } else {
            params = {
                fileName: paramsOrFirst as string,
                sizeBytes: rest[0] as number,
                altText: rest[1] as string,
                description: rest[2] as string,
                displayName: rest[3] as string,
                folderId: rest[4] as string,
                tags: rest[5] as string[],
                visibility: rest[6] as UploadStoreVisibility            
            };
        }
        
        const fileName = params.fileName;
        const sizeBytes = params.sizeBytes;
        const altText = params.altText;
        const description = params.description;
        const displayName = params.displayName;
        const folderId = params.folderId;
        const tags = params.tags;
        const visibility = params.visibility;

        if (typeof fileName === 'undefined') {
            throw new RevenexxException('Missing required parameter: "fileName"');
        }
        if (typeof sizeBytes === 'undefined') {
            throw new RevenexxException('Missing required parameter: "sizeBytes"');
        }

        const apiPath = '/v1/storage/uploads';
        const apiPayload: Payload = {};
        if (typeof altText !== 'undefined') {
            apiPayload['alt_text'] = altText;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof displayName !== 'undefined') {
            apiPayload['display_name'] = displayName;
        }
        if (typeof fileName !== 'undefined') {
            apiPayload['file_name'] = fileName;
        }
        if (typeof folderId !== 'undefined') {
            apiPayload['folder_id'] = folderId;
        }
        if (typeof sizeBytes !== 'undefined') {
            apiPayload['size_bytes'] = sizeBytes;
        }
        if (typeof tags !== 'undefined') {
            apiPayload['tags'] = tags;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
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
     * Give up an upload and remove the parts stored so far. Possible while it
     * is `open` or `failed`.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    uploadDestroy(params: { id: string }): Promise<{}>;
    /**
     * Give up an upload and remove the parts stored so far. Possible while it
     * is `open` or `failed`.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    uploadDestroy(id: string): Promise<{}>;
    uploadDestroy(
        paramsOrFirst: { id: string } | string    
    ): Promise<{}> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/uploads/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Report the state of an upload in parts. While it is `open`,
     * `received_parts` lists what is stored, so a client that lost its
     * connection sends only the rest. `scanning` means the file is complete and
     * being checked for viruses. `completed` carries the `asset_id`.
     * `infected` and `failed` carry an `error_code`.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     */
    uploadShow(params: { id: string }): Promise<{ data: Models.UploadResource }>;
    /**
     * Report the state of an upload in parts. While it is `open`,
     * `received_parts` lists what is stored, so a client that lost its
     * connection sends only the rest. `scanning` means the file is complete and
     * being checked for viruses. `completed` carries the `asset_id`.
     * `infected` and `failed` carry an `error_code`.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    uploadShow(id: string): Promise<{ data: Models.UploadResource }>;
    uploadShow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.UploadResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/uploads/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Put the parts together and start the virus scan. The answer comes at
     * once with status `scanning`; a large file takes minutes. Poll
     * `GET /uploads/{id}` until it is `completed`, `infected` or `failed`. The
     * file is in the media library only after it passed the scan. Calling this
     * again is safe, and on a `failed` upload it starts the scan again.
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     */
    uploadComplete(params: { id: string }): Promise<{ data: Models.UploadResource }>;
    /**
     * Put the parts together and start the virus scan. The answer comes at
     * once with status `scanning`; a large file takes minutes. Poll
     * `GET /uploads/{id}` until it is `completed`, `infected` or `failed`. The
     * file is in the media library only after it passed the scan. Calling this
     * again is safe, and on a `failed` upload it starts the scan again.
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    uploadComplete(id: string): Promise<{ data: Models.UploadResource }>;
    uploadComplete(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ data: Models.UploadResource }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/storage/uploads/{id}/complete'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Store one part of the file. The body is the raw bytes of the part, as
     * `application/octet-stream`, exactly as long as the upload says. The media
     * type of the file is read from part 1, so part 1 goes first; the others
     * may follow in any order and side by side. Sending a part again replaces
     * it.
     *
     * @param {string} params.id - 
     * @param {number} params.number - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     */
    uploadPart(params: { id: string, number: number }): Promise<{ data: Models.UploadResource }>;
    /**
     * Store one part of the file. The body is the raw bytes of the part, as
     * `application/octet-stream`, exactly as long as the upload says. The media
     * type of the file is read from part 1, so part 1 goes first; the others
     * may follow in any order and side by side. Sending a part again replaces
     * it.
     *
     * @param {string} id - 
     * @param {number} number - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data: Models.UploadResource }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    uploadPart(id: string, number: number): Promise<{ data: Models.UploadResource }>;
    uploadPart(
        paramsOrFirst: { id: string, number: number } | string,
        ...rest: [(number)?]    
    ): Promise<{ data: Models.UploadResource }> {
        let params: { id: string, number: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, number: number };
        } else {
            params = {
                id: paramsOrFirst as string,
                number: rest[0] as number            
            };
        }
        
        const id = params.id;
        const number = params.number;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof number === 'undefined') {
            throw new RevenexxException('Missing required parameter: "number"');
        }

        const apiPath = '/v1/storage/uploads/{id}/parts/{number}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{number}', encodeURIComponent(Client.simpleValue(number)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
