import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ReviewsProductsGetSort } from '../enums/reviews-products-get-sort';

export class ReviewsProducts {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Returns the published reviews of a product with its count, average and star distribution, for one `market` or for all markets together. The author is named as the tenant setting `show_reviewer_name` says, and no contact or order id is returned. A product without reviews answers an empty list and zero figures.
     *
     * @param {string} params.productId - The product.
     * @param {string} params.market - Only reviews written in this market, with its figures. Without it: all markets.
     * @param {ReviewsProductsGetSort} params.sort - Default newest.
     * @param {number} params.limit - Page size (default 10).
     * @param {number} params.offset - Row offset.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ProductReviews>}
     */
    reviewsProductsGet(params: { productId: string, market?: string, sort?: ReviewsProductsGetSort, limit?: number, offset?: number }): Promise<Models.ProductReviews> {
        Client.onlyParams(arguments, ['productId', 'market', 'sort', 'limit', 'offset']);
        const productId = params?.productId;
        const market = params?.market;
        const sort = params?.sort;
        const limit = params?.limit;
        const offset = params?.offset;

        if (typeof productId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "productId"');
        }

        const apiPath = '/v1/reviews/products/{product_id}'.replace('{product_id}', encodeURIComponent(Client.simpleValue(productId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "sort", sort);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
