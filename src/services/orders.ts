import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { OrderStatus } from '../enums/order-status';
import { OrderPaymentStatus } from '../enums/order-payment-status';
import { OrderFulfillmentStatus } from '../enums/order-fulfillment-status';
import { OrderCancellationKind } from '../enums/order-cancellation-kind';
import { OrderVocabularyTone } from '../enums/order-vocabulary-tone';
import { OrderReturnStatus } from '../enums/order-return-status';
import { OrderReturnRefundMode } from '../enums/order-return-refund-mode';
import { OrdersVocabulariesGetName } from '../enums/orders-vocabularies-get-name';
import { OrderCommentVisibility } from '../enums/order-comment-visibility';
import { OrderReturnSettlement } from '../enums/order-return-settlement';
import { OrderReturnRefusal } from '../enums/order-return-refusal';

export class Orders {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The route behind every order overview: the open orders of one customer, everything on hold, everything a market placed last week, or the one order somebody is quoting a number for (?number=ORD-000123 — the number is not the id, and this is how one becomes the other). The order LIST: the order rows without their positions, shipments, returns or cancellations — read GET /orders/{id} for the aggregate of one. Every parameter below is an exact match on the column it names, and combining them is an AND. Two kinds of key are not offered: one that names NO column is not a filter — the SDK release after app-sdks#30 answers it 400 unknown_filter, and until then a mistyped ?stauts=placed is dropped and answers the whole list (compare the 'filter' echo against what you sent) — and the jsonb columns buyer, billing_address, shipping_address, payment, shipping, user_data and metadata reach the database as a text comparison and answer 400 invalid_value for anything that is not a whole JSON document. A SALES USER (a caller the rep portal or the Sales Companion asserts) is answered only the orders of the organizations in the data scope of revenexx.orders.read, as the gateway states it — their own customers, their team's or all: any other order is absent from a list and its total, and a 404 at its address.
     *
     * @param {string} params.id - Filter to exactly one order. GET /orders/{id} is the direct form and answers the aggregate; this exists because the list honours it too. Primary key of the order, and the id every other route takes. Not the order number.
     * @param {string} params.number - Look an order up by its NUMBER — the one filter a service desk starts from, and the way to turn the number a customer quotes into the uuid every other route wants. Exact match; there is no substring search on this API. The order number a human quotes — drawn from the tenant's order range at place-time, unique per tenant and never reused. It is NOT the id: every route addresses an order by uuid, and GET /orders?number=… is how a number becomes one.
     * @param {string} params.customerOrderNumber - Look an order up by the BUYER's own PO number. Not unique: the same buyer reference can legitimately sit on several orders. The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {string} params.externalRef - Find the order behind a reference in the fulfilling system — the ERP order number. Exact match, and null on everything not yet acknowledged. The FULFILLING system's reference for this order, typically the ERP order number. Written once by POST /orders/{id}/acknowledge and null until an integration acknowledged it.
     * @param {string} params.acknowledgedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the fulfilling system took the order over. Written once. While it is null the order can still be modified here; afterwards modification goes through that system, unless the tenant sets allow_modification_after_acknowledge.
     * @param {string} params.cartId - Find the order a given cart became. The reverse of the carts hand-over, and how a storefront checks whether a checkout already went through. The cart this order was placed from, when a storefront handed one over. A reference across an app boundary (the carts app), not a foreign key — nothing here checks that it resolves. Null for an order an integration or an operator created.
     * @param {string} params.contactId - Filter to one person's orders — their order history. The PERSON who ordered — a contact in the customers app. Resolved from the acting principal whenever the caller carries one, and a body value that disagrees is refused rather than silently overridden. Null for a guest checkout.
     * @param {string} params.organizationId - Filter to one company's orders, across everyone who ordered for it. The B2B view, and the same attribution orders.reports.customer-rollup aggregates by. The COMPANY the order is booked on — an organization in the customers app, and the B2B half of who ordered. This is what orders.reports.customer-rollup aggregates by and what makes an order visible to a buyer's colleagues. Null on a private or guest order, which the rollup counts separately because it cannot attribute it.
     * @param {string} params.channelId - Filter to rows whose `channel_id` is exactly this value. The sales channel the order arrived through — webshop, app, phone desk, EDI. Null when the caller named none.
     * @param {string} params.currency - Filter by ISO 4217 code. Worth remembering before summing `grand_total` over a mixed list: nothing on an order is ever converted. ISO 4217 code of EVERY amount on this order. Frozen at place-time from the market's default_currency unless the caller named one. Nothing on this order is ever converted, and the approval threshold is read in this currency — which is why the threshold is a per-market setting.
     * @param {OrderStatus} params.status - Filter by lifecycle status. `pending` IS the approval queue — there is no second entity for it. Where the order stands in its LIFECYCLE, and one of three independent status dimensions. 'pending' = created but not placed, an order waiting for approval; 'placed' = accepted, nothing shipped; 'in_fulfillment' = part of it has gone out, or all of it has and the tenant does not close on shipment; 'completed' and 'cancelled' end it. Moved by the action routes only — it is not writable through PUT /orders/{id}.
     * @param {OrderPaymentStatus} params.paymentStatus - Filter by the payment dimension, independently of the lifecycle: `payment_status=open&status=completed` is the delivered-but-unpaid list. Whether the order is PAID, and the dimension this app does not decide: it is fed from outside through POST /orders/{id}/payment-status (the payments app or an ERP), and only seeded at place-time from payment.status. Orthogonal to the lifecycle — a completed order can still be open, and a paid one can still be pending.
     * @param {OrderFulfillmentStatus} params.fulfillmentStatus - Filter by the derived shipping dimension. `unfulfilled` with `status=placed` is the work queue a warehouse picks from. Whether the order has SHIPPED, and the one dimension nobody writes: it is DERIVED after every quantity change from the positions' own bookkeeping. 'fulfilled' means shipped >= ordered − cancelled across all positions, 'partial' means something went out. Sending it has no effect; ship, cancel or return something and it moves.
     * @param {boolean} params.onHold - Filter to the held orders — the list somebody has to work through before anything of theirs can ship. A business stop, ORTHOGONAL to status: a held order keeps its lifecycle state and is refused at the guards. How far the hold reaches is the tenant's call (on_hold_blocks: shipping only, shipping and cancellation, or nothing at all).
     * @param {string} params.holdReason - Filter to rows whose `hold_reason` is exactly this value. Why the order is held, in the words the shipping guard quotes back. Null when it is not held — releasing a hold clears it.
     * @param {number} params.itemCount - Filter to rows whose `item_count` is exactly this value. The summed ORDERED quantity over all lines of goods — the units, rounded to a whole number; `line_count` counts the lines. A headline figure for a list, computed once at place-time. Since 3.26.0 a discount placed as a position of its own is not counted as a unit; an order stored before keeps the figure it was placed with, which counted such a position as one. It is deliberately not reduced when something is cancelled or returned; the positions carry that arithmetic.
     * @param {number} params.lineCount - Filter to rows whose `line_count` is exactly this value. How many lines of goods the order holds — positions, not units (`item_count` is the units). Computed once at place-time and on import; a discount position is money, not goods, and is not counted. It is not reduced when a line is cancelled or returned. Null on an order stored before 3.26.0 until POST /orders/migrations/line-count has counted it.
     * @param {number} params.subtotal - Filter to rows whose `subtotal` is exactly this value. NET total of the positions (the sum of their line_total), COMPUTED here at place-time. In `currency`, four decimal places. A caller cannot set it.
     * @param {number} params.discountTotal - Filter to rows whose `discount_total` is exactly this value. Every discount a promotion took off this order, summed: the positions' discounts, a head-level voucher distributed across them, a discount placed as its own position, and any reduction of the shipping charge. COMPUTED here from the components the caller evaluated — a caller cannot set it. `subtotal` stays the UNDISCOUNTED sum, so the two together say what was charged and what was given away.
     * @param {number} params.shippingTotal - Filter to rows whose `shipping_total` is exactly this value. NET shipping cost, taken from shipping.price or, when the snapshot carries no price, from the request's shipping_total. In `currency`. This is the price BEFORE any promotion reduced it; the reduction is a row in the discount components.
     * @param {number} params.shippingTaxRate - Filter to rows whose `shipping_tax_rate` is exactly this value. The tax percentage the shipping charge was taxed at, frozen at place-time (19 means 19 %). Stored rather than only used, because otherwise nobody could say afterwards how much of tax_total was shipping — which an ERP export of a discounted shipping charge needs.
     * @param {number} params.shippingTaxAmount - Filter to rows whose `shipping_tax_amount` is exactly this value. Tax on the shipping charge, computed on what is OWED after any promotion reduced it. Part of tax_total, and stored separately so the shipping line can be stated on its own.
     * @param {number} params.paymentFeeAmount - Filter to rows whose `payment_fee_amount` is exactly this value. The payment surcharge this order was placed with, NET — what the payments app computed for the chosen method (a fixed amount, or a share of the order). Zero for a method that charges nothing, which is most of them. Passed in with the payment arrangement the way the shipping price is, and stored rather than folded into the `payment` blob: a grand_total that silently included a fee nobody could point at is a reconciliation nobody can finish.
     * @param {number} params.paymentFeeTaxRate - Filter to rows whose `payment_fee_tax_rate` is exactly this value. The rate the payment surcharge was taxed at, frozen at place-time (19 means 19 %). A surcharge is a Nebenleistung and is taxed like one.
     * @param {number} params.paymentFeeTaxAmount - Filter to rows whose `payment_fee_tax_amount` is exactly this value. Tax on the payment surcharge, part of tax_total and stored separately so the fee can be stated on its own line of an invoice or an export.
     * @param {number} params.taxTotal - Filter to rows whose `tax_total` is exactly this value. All tax on this order: the positions' tax_amount plus the tax on shipping (shipping_total × shipping.tax_rate), on the payment surcharge, on the promotion surcharges and on the booked app charges (charge_tax_amount). COMPUTED here — a caller cannot set it.
     * @param {number} params.grandTotal - Filter to rows whose `grand_total` is exactly this value. What the buyer owes: the positions' discounted totals plus the discounted shipping charge plus the payment surcharge plus the promotion surcharges (surcharge_total) plus the booked app charges (charge_total) plus tax_total, COMPUTED by this app and NEVER taken from the caller — trusting a supplied total is how inconsistent orders happened. This is the number the approval threshold is compared against and the number the revenue rollup sums.
     * @param {string} params.placedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was PLACED. Null while it is pending approval: an order awaiting sign-off exists but was never placed, and that is exactly the difference this field records.
     * @param {string} params.placedOn - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. The UTC calendar day of placed_at, or of created_at while there is none. Generated by the database and never written: a request that sends it changes nothing. It is the column a report groups by to add orders up per day.
     * @param {string} params.completedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was closed — by a full shipment, by payment or by hand, depending on the tenant's auto_complete_on. Null until then.
     * @param {string} params.cancelledAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was cancelled, whether by a full cancel or by the last open quantity being cancelled position by position. Null otherwise.
     * @param {OrderCancellationKind} params.cancellationKind - Filter to rows whose `cancellation_kind` is exactly this value. How a WHOLE-order cancellation ended it: 'cancellation' — withdrawn through POST /orders/{id}/cancel — or 'rejection' — refused while pending approval through POST /orders/{id}/reject. Written in the same step as the status. Null on an order that is not cancelled, on one whose every position was cancelled one by one, and on every order cancelled before 3.10.0.
     * @param {string} params.cancelledBy - Filter to rows whose `cancelled_by` is exactly this value. Who ended it, as order_cancellations.cancelled_by says: on a rejection the platform's word (the approver's contact id, the operator's user id, or null for a system), on a cancellation the buyer's contact id on a buyer's own call and the caller's free text otherwise. Null where cancellation_kind is.
     * @param {string} params.cancellationReason - Filter to rows whose `cancellation_reason` is exactly this value. Why, as given with the cancellation or the rejection. Always set on a rejection. Null where cancellation_kind is.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns.
     * @param {string} params.sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns.
     * @param {string} params.requestedDeliveryDate - The dispatch list for one day: every order the buyer asked to have on it. Exact equality on the DAY — there is no range filter here, so a week is seven calls or a sort with `order=requested_delivery_date.asc` and paging. It answers about the ORDER's date; a position that named its own is not found this way. The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped.
     * @param {string} params.utmCampaign - Filter to the orders one utm_campaign brought in, exactly as the visitor's link spelled it. `attribution.utm_campaign`, copied into a column of its own at placement so the order list can filter by it. Never written otherwise.
     * @param {string} params.campaignRef - Filter to the orders attributed to one campaign of the campaigns app. `attribution.campaign_ref` — the campaign in the campaigns app — copied into a column of its own at placement so the order list can filter by it.
     * @param {string} params.placedByRep - Filter to the orders one sales rep placed, by rep code — in a handed-over session, through a checkout from the rep portal, or as the source system recorded it. The code of the sales rep who placed the order (RAD-207), null when no rep did. On a buyer's call it is the rep who opened the handed-over session, as the gateway names it; on an app's call (procurement checking out for a rep) the body's `placed_by_rep`; on an import the source's. Written at placement and never changed after (a PUT naming another value is a 400 `placed_by_rep_frozen`). `order.placed`, `order.requested` and `order.imported` carry it.
     * @param {string} params.placedByRepName - Filter to rows whose `placed_by_rep_name` is exactly this value. The rep's name as `sales-reps` held it when the order was placed — kept, because a rep may be renamed or deleted since. Null when no rep placed the order, or when the rep could not be read at placement: the order is then placed with the code alone.
     * @param {string} params.placedByRepExternalId - Filter to rows whose `placed_by_rep_external_id` is exactly this value. The rep's number in the ERP (`external_id` in `sales-reps`) as it was when the order was placed — what an order export maps. Null like placed_by_rep_name.
     * @param {string} params.importedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When an import last wrote this order — set by POST /orders/import, null for every order placed here. An order carrying it is history taken over from a source system: its number, statuses, placed_at and totals are that system's, and its created_at is when it first arrived here. Never written by any other route.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order row was written. For a placed order this is placed_at; for a requested one it is when the request was submitted; for an imported one it is when the import first wrote it, and placed_at is the source's.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of the order last changed — every status move, every re-derived fulfillment, every modification.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @param {number} params.surchargeTotal - Filter to rows whose `surcharge_total` is exactly this value. What promotions ADDED to this order, NET — an energy cost levy per order, a small-quantity fee (RAD-706). The sum of the `amount` of the order's discount components that were ADDED — effect_kind 'surcharge' with metadata.direction 'add' — each of which names its promotion and its own tax rate. Part of grand_total, never of discount_total and never of subtotal: it is no article's price. Zero on an order no surcharge reached, which is most of them.
     * @param {number} params.surchargeTaxAmount - Filter to rows whose `surcharge_tax_amount` is exactly this value. Tax on the promotion surcharges, each taxed at the rate its component carries. Part of tax_total, and stored separately so a surcharge can be stated on its own line of an invoice or an export.
     * @param {number} params.chargeTotal - Filter to rows whose `charge_total` is exactly this value. What installed apps CHARGED and this order books, NET (RAD-717): a copper or alloy surcharge on a line, an energy cost levy on the order, handed in as `charges` from the cart. The sum of the rows with source 'app', effect_kind 'surcharge' and metadata.direction 'add', each taxed at its own rate. Part of grand_total, never of subtotal, discount_total or a position's price. Zero when no app charged anything.
     * @param {number} params.chargeTaxAmount - Filter to rows whose `charge_tax_amount` is exactly this value. Tax on the booked app charges, each at the rate its row carries. Part of tax_total, and stored separately so the charges can be stated on their own lines of an invoice or an export.
     * @param {number} params.chargeShownTotal - Filter to rows whose `charge_shown_total` is exactly this value. App charges this order STATES and does not book, NET: those the merchant set to be shown only, and those the ERP calculates itself (metadata.charge.erp_calculates). Rows with metadata.direction 'none'. Part of no total — an ERP export that adds it would bill it twice.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { acknowledged_at?: string; campaign_ref?: string; cancellation_kind?: string; cancellation_reason?: string; cancelled_at?: string; cancelled_by?: string; cart_id?: string; channel_id?: string; charge_shown_total?: string; charge_tax_amount?: string; charge_total?: string; completed_at?: string; contact_id?: string; created_at?: string; currency?: string; customer_order_number?: string; discount_total?: string; external_id?: string; external_ref?: string; fulfillment_status?: string; grand_total?: string; hold_reason?: string; id?: string; imported_at?: string; item_count?: string; line_count?: string; number?: string; on_hold?: string; organization_id?: string; payment_fee_amount?: string; payment_fee_tax_amount?: string; payment_fee_tax_rate?: string; payment_status?: string; placed_at?: string; placed_by_rep?: string; placed_by_rep_external_id?: string; placed_by_rep_name?: string; placed_on?: string; requested_delivery_date?: string; shipping_tax_amount?: string; shipping_tax_rate?: string; shipping_total?: string; source_synced_at?: string; status?: string; subtotal?: string; surcharge_tax_amount?: string; surcharge_total?: string; tax_total?: string; updated_at?: string; utm_campaign?: string; [key: string]: any }; items?: Models.Order[]; page?: Models.OrderPage }>}
     */
    ordersList(params?: { id?: string, number?: string, customerOrderNumber?: string, externalRef?: string, acknowledgedAt?: string, cartId?: string, contactId?: string, organizationId?: string, channelId?: string, currency?: string, status?: OrderStatus, paymentStatus?: OrderPaymentStatus, fulfillmentStatus?: OrderFulfillmentStatus, onHold?: boolean, holdReason?: string, itemCount?: number, lineCount?: number, subtotal?: number, discountTotal?: number, shippingTotal?: number, shippingTaxRate?: number, shippingTaxAmount?: number, paymentFeeAmount?: number, paymentFeeTaxRate?: number, paymentFeeTaxAmount?: number, taxTotal?: number, grandTotal?: number, placedAt?: string, placedOn?: string, completedAt?: string, cancelledAt?: string, cancellationKind?: OrderCancellationKind, cancelledBy?: string, cancellationReason?: string, externalId?: string, sourceSyncedAt?: string, requestedDeliveryDate?: string, utmCampaign?: string, campaignRef?: string, placedByRep?: string, placedByRepName?: string, placedByRepExternalId?: string, importedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, surchargeTotal?: number, surchargeTaxAmount?: number, chargeTotal?: number, chargeTaxAmount?: number, chargeShownTotal?: number }): Promise<{ filter?: { acknowledged_at?: string; campaign_ref?: string; cancellation_kind?: string; cancellation_reason?: string; cancelled_at?: string; cancelled_by?: string; cart_id?: string; channel_id?: string; charge_shown_total?: string; charge_tax_amount?: string; charge_total?: string; completed_at?: string; contact_id?: string; created_at?: string; currency?: string; customer_order_number?: string; discount_total?: string; external_id?: string; external_ref?: string; fulfillment_status?: string; grand_total?: string; hold_reason?: string; id?: string; imported_at?: string; item_count?: string; line_count?: string; number?: string; on_hold?: string; organization_id?: string; payment_fee_amount?: string; payment_fee_tax_amount?: string; payment_fee_tax_rate?: string; payment_status?: string; placed_at?: string; placed_by_rep?: string; placed_by_rep_external_id?: string; placed_by_rep_name?: string; placed_on?: string; requested_delivery_date?: string; shipping_tax_amount?: string; shipping_tax_rate?: string; shipping_total?: string; source_synced_at?: string; status?: string; subtotal?: string; surcharge_tax_amount?: string; surcharge_total?: string; tax_total?: string; updated_at?: string; utm_campaign?: string; [key: string]: any }; items?: Models.Order[]; page?: Models.OrderPage }>;
    /**
     * The route behind every order overview: the open orders of one customer, everything on hold, everything a market placed last week, or the one order somebody is quoting a number for (?number=ORD-000123 — the number is not the id, and this is how one becomes the other). The order LIST: the order rows without their positions, shipments, returns or cancellations — read GET /orders/{id} for the aggregate of one. Every parameter below is an exact match on the column it names, and combining them is an AND. Two kinds of key are not offered: one that names NO column is not a filter — the SDK release after app-sdks#30 answers it 400 unknown_filter, and until then a mistyped ?stauts=placed is dropped and answers the whole list (compare the 'filter' echo against what you sent) — and the jsonb columns buyer, billing_address, shipping_address, payment, shipping, user_data and metadata reach the database as a text comparison and answer 400 invalid_value for anything that is not a whole JSON document. A SALES USER (a caller the rep portal or the Sales Companion asserts) is answered only the orders of the organizations in the data scope of revenexx.orders.read, as the gateway states it — their own customers, their team's or all: any other order is absent from a list and its total, and a 404 at its address.
     *
     * @param {string} id - Filter to exactly one order. GET /orders/{id} is the direct form and answers the aggregate; this exists because the list honours it too. Primary key of the order, and the id every other route takes. Not the order number.
     * @param {string} number - Look an order up by its NUMBER — the one filter a service desk starts from, and the way to turn the number a customer quotes into the uuid every other route wants. Exact match; there is no substring search on this API. The order number a human quotes — drawn from the tenant's order range at place-time, unique per tenant and never reused. It is NOT the id: every route addresses an order by uuid, and GET /orders?number=… is how a number becomes one.
     * @param {string} customerOrderNumber - Look an order up by the BUYER's own PO number. Not unique: the same buyer reference can legitimately sit on several orders. The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {string} externalRef - Find the order behind a reference in the fulfilling system — the ERP order number. Exact match, and null on everything not yet acknowledged. The FULFILLING system's reference for this order, typically the ERP order number. Written once by POST /orders/{id}/acknowledge and null until an integration acknowledged it.
     * @param {string} acknowledgedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the fulfilling system took the order over. Written once. While it is null the order can still be modified here; afterwards modification goes through that system, unless the tenant sets allow_modification_after_acknowledge.
     * @param {string} cartId - Find the order a given cart became. The reverse of the carts hand-over, and how a storefront checks whether a checkout already went through. The cart this order was placed from, when a storefront handed one over. A reference across an app boundary (the carts app), not a foreign key — nothing here checks that it resolves. Null for an order an integration or an operator created.
     * @param {string} contactId - Filter to one person's orders — their order history. The PERSON who ordered — a contact in the customers app. Resolved from the acting principal whenever the caller carries one, and a body value that disagrees is refused rather than silently overridden. Null for a guest checkout.
     * @param {string} organizationId - Filter to one company's orders, across everyone who ordered for it. The B2B view, and the same attribution orders.reports.customer-rollup aggregates by. The COMPANY the order is booked on — an organization in the customers app, and the B2B half of who ordered. This is what orders.reports.customer-rollup aggregates by and what makes an order visible to a buyer's colleagues. Null on a private or guest order, which the rollup counts separately because it cannot attribute it.
     * @param {string} channelId - Filter to rows whose `channel_id` is exactly this value. The sales channel the order arrived through — webshop, app, phone desk, EDI. Null when the caller named none.
     * @param {string} currency - Filter by ISO 4217 code. Worth remembering before summing `grand_total` over a mixed list: nothing on an order is ever converted. ISO 4217 code of EVERY amount on this order. Frozen at place-time from the market's default_currency unless the caller named one. Nothing on this order is ever converted, and the approval threshold is read in this currency — which is why the threshold is a per-market setting.
     * @param {OrderStatus} status - Filter by lifecycle status. `pending` IS the approval queue — there is no second entity for it. Where the order stands in its LIFECYCLE, and one of three independent status dimensions. 'pending' = created but not placed, an order waiting for approval; 'placed' = accepted, nothing shipped; 'in_fulfillment' = part of it has gone out, or all of it has and the tenant does not close on shipment; 'completed' and 'cancelled' end it. Moved by the action routes only — it is not writable through PUT /orders/{id}.
     * @param {OrderPaymentStatus} paymentStatus - Filter by the payment dimension, independently of the lifecycle: `payment_status=open&status=completed` is the delivered-but-unpaid list. Whether the order is PAID, and the dimension this app does not decide: it is fed from outside through POST /orders/{id}/payment-status (the payments app or an ERP), and only seeded at place-time from payment.status. Orthogonal to the lifecycle — a completed order can still be open, and a paid one can still be pending.
     * @param {OrderFulfillmentStatus} fulfillmentStatus - Filter by the derived shipping dimension. `unfulfilled` with `status=placed` is the work queue a warehouse picks from. Whether the order has SHIPPED, and the one dimension nobody writes: it is DERIVED after every quantity change from the positions' own bookkeeping. 'fulfilled' means shipped >= ordered − cancelled across all positions, 'partial' means something went out. Sending it has no effect; ship, cancel or return something and it moves.
     * @param {boolean} onHold - Filter to the held orders — the list somebody has to work through before anything of theirs can ship. A business stop, ORTHOGONAL to status: a held order keeps its lifecycle state and is refused at the guards. How far the hold reaches is the tenant's call (on_hold_blocks: shipping only, shipping and cancellation, or nothing at all).
     * @param {string} holdReason - Filter to rows whose `hold_reason` is exactly this value. Why the order is held, in the words the shipping guard quotes back. Null when it is not held — releasing a hold clears it.
     * @param {number} itemCount - Filter to rows whose `item_count` is exactly this value. The summed ORDERED quantity over all lines of goods — the units, rounded to a whole number; `line_count` counts the lines. A headline figure for a list, computed once at place-time. Since 3.26.0 a discount placed as a position of its own is not counted as a unit; an order stored before keeps the figure it was placed with, which counted such a position as one. It is deliberately not reduced when something is cancelled or returned; the positions carry that arithmetic.
     * @param {number} lineCount - Filter to rows whose `line_count` is exactly this value. How many lines of goods the order holds — positions, not units (`item_count` is the units). Computed once at place-time and on import; a discount position is money, not goods, and is not counted. It is not reduced when a line is cancelled or returned. Null on an order stored before 3.26.0 until POST /orders/migrations/line-count has counted it.
     * @param {number} subtotal - Filter to rows whose `subtotal` is exactly this value. NET total of the positions (the sum of their line_total), COMPUTED here at place-time. In `currency`, four decimal places. A caller cannot set it.
     * @param {number} discountTotal - Filter to rows whose `discount_total` is exactly this value. Every discount a promotion took off this order, summed: the positions' discounts, a head-level voucher distributed across them, a discount placed as its own position, and any reduction of the shipping charge. COMPUTED here from the components the caller evaluated — a caller cannot set it. `subtotal` stays the UNDISCOUNTED sum, so the two together say what was charged and what was given away.
     * @param {number} shippingTotal - Filter to rows whose `shipping_total` is exactly this value. NET shipping cost, taken from shipping.price or, when the snapshot carries no price, from the request's shipping_total. In `currency`. This is the price BEFORE any promotion reduced it; the reduction is a row in the discount components.
     * @param {number} shippingTaxRate - Filter to rows whose `shipping_tax_rate` is exactly this value. The tax percentage the shipping charge was taxed at, frozen at place-time (19 means 19 %). Stored rather than only used, because otherwise nobody could say afterwards how much of tax_total was shipping — which an ERP export of a discounted shipping charge needs.
     * @param {number} shippingTaxAmount - Filter to rows whose `shipping_tax_amount` is exactly this value. Tax on the shipping charge, computed on what is OWED after any promotion reduced it. Part of tax_total, and stored separately so the shipping line can be stated on its own.
     * @param {number} paymentFeeAmount - Filter to rows whose `payment_fee_amount` is exactly this value. The payment surcharge this order was placed with, NET — what the payments app computed for the chosen method (a fixed amount, or a share of the order). Zero for a method that charges nothing, which is most of them. Passed in with the payment arrangement the way the shipping price is, and stored rather than folded into the `payment` blob: a grand_total that silently included a fee nobody could point at is a reconciliation nobody can finish.
     * @param {number} paymentFeeTaxRate - Filter to rows whose `payment_fee_tax_rate` is exactly this value. The rate the payment surcharge was taxed at, frozen at place-time (19 means 19 %). A surcharge is a Nebenleistung and is taxed like one.
     * @param {number} paymentFeeTaxAmount - Filter to rows whose `payment_fee_tax_amount` is exactly this value. Tax on the payment surcharge, part of tax_total and stored separately so the fee can be stated on its own line of an invoice or an export.
     * @param {number} taxTotal - Filter to rows whose `tax_total` is exactly this value. All tax on this order: the positions' tax_amount plus the tax on shipping (shipping_total × shipping.tax_rate), on the payment surcharge, on the promotion surcharges and on the booked app charges (charge_tax_amount). COMPUTED here — a caller cannot set it.
     * @param {number} grandTotal - Filter to rows whose `grand_total` is exactly this value. What the buyer owes: the positions' discounted totals plus the discounted shipping charge plus the payment surcharge plus the promotion surcharges (surcharge_total) plus the booked app charges (charge_total) plus tax_total, COMPUTED by this app and NEVER taken from the caller — trusting a supplied total is how inconsistent orders happened. This is the number the approval threshold is compared against and the number the revenue rollup sums.
     * @param {string} placedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was PLACED. Null while it is pending approval: an order awaiting sign-off exists but was never placed, and that is exactly the difference this field records.
     * @param {string} placedOn - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. The UTC calendar day of placed_at, or of created_at while there is none. Generated by the database and never written: a request that sends it changes nothing. It is the column a report groups by to add orders up per day.
     * @param {string} completedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was closed — by a full shipment, by payment or by hand, depending on the tenant's auto_complete_on. Null until then.
     * @param {string} cancelledAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order was cancelled, whether by a full cancel or by the last open quantity being cancelled position by position. Null otherwise.
     * @param {OrderCancellationKind} cancellationKind - Filter to rows whose `cancellation_kind` is exactly this value. How a WHOLE-order cancellation ended it: 'cancellation' — withdrawn through POST /orders/{id}/cancel — or 'rejection' — refused while pending approval through POST /orders/{id}/reject. Written in the same step as the status. Null on an order that is not cancelled, on one whose every position was cancelled one by one, and on every order cancelled before 3.10.0.
     * @param {string} cancelledBy - Filter to rows whose `cancelled_by` is exactly this value. Who ended it, as order_cancellations.cancelled_by says: on a rejection the platform's word (the approver's contact id, the operator's user id, or null for a system), on a cancellation the buyer's contact id on a buyer's own call and the caller's free text otherwise. Null where cancellation_kind is.
     * @param {string} cancellationReason - Filter to rows whose `cancellation_reason` is exactly this value. Why, as given with the cancellation or the rejection. Always set on a rejection. Null where cancellation_kind is.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns.
     * @param {string} sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns.
     * @param {string} requestedDeliveryDate - The dispatch list for one day: every order the buyer asked to have on it. Exact equality on the DAY — there is no range filter here, so a week is seven calls or a sort with `order=requested_delivery_date.asc` and paging. It answers about the ORDER's date; a position that named its own is not found this way. The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped.
     * @param {string} utmCampaign - Filter to the orders one utm_campaign brought in, exactly as the visitor's link spelled it. `attribution.utm_campaign`, copied into a column of its own at placement so the order list can filter by it. Never written otherwise.
     * @param {string} campaignRef - Filter to the orders attributed to one campaign of the campaigns app. `attribution.campaign_ref` — the campaign in the campaigns app — copied into a column of its own at placement so the order list can filter by it.
     * @param {string} placedByRep - Filter to the orders one sales rep placed, by rep code — in a handed-over session, through a checkout from the rep portal, or as the source system recorded it. The code of the sales rep who placed the order (RAD-207), null when no rep did. On a buyer's call it is the rep who opened the handed-over session, as the gateway names it; on an app's call (procurement checking out for a rep) the body's `placed_by_rep`; on an import the source's. Written at placement and never changed after (a PUT naming another value is a 400 `placed_by_rep_frozen`). `order.placed`, `order.requested` and `order.imported` carry it.
     * @param {string} placedByRepName - Filter to rows whose `placed_by_rep_name` is exactly this value. The rep's name as `sales-reps` held it when the order was placed — kept, because a rep may be renamed or deleted since. Null when no rep placed the order, or when the rep could not be read at placement: the order is then placed with the code alone.
     * @param {string} placedByRepExternalId - Filter to rows whose `placed_by_rep_external_id` is exactly this value. The rep's number in the ERP (`external_id` in `sales-reps`) as it was when the order was placed — what an order export maps. Null like placed_by_rep_name.
     * @param {string} importedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When an import last wrote this order — set by POST /orders/import, null for every order placed here. An order carrying it is history taken over from a source system: its number, statuses, placed_at and totals are that system's, and its created_at is when it first arrived here. Never written by any other route.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order row was written. For a placed order this is placed_at; for a requested one it is when the request was submitted; for an imported one it is when the import first wrote it, and placed_at is the source's.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of the order last changed — every status move, every re-derived fulfillment, every modification.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @param {number} surchargeTotal - Filter to rows whose `surcharge_total` is exactly this value. What promotions ADDED to this order, NET — an energy cost levy per order, a small-quantity fee (RAD-706). The sum of the `amount` of the order's discount components that were ADDED — effect_kind 'surcharge' with metadata.direction 'add' — each of which names its promotion and its own tax rate. Part of grand_total, never of discount_total and never of subtotal: it is no article's price. Zero on an order no surcharge reached, which is most of them.
     * @param {number} surchargeTaxAmount - Filter to rows whose `surcharge_tax_amount` is exactly this value. Tax on the promotion surcharges, each taxed at the rate its component carries. Part of tax_total, and stored separately so a surcharge can be stated on its own line of an invoice or an export.
     * @param {number} chargeTotal - Filter to rows whose `charge_total` is exactly this value. What installed apps CHARGED and this order books, NET (RAD-717): a copper or alloy surcharge on a line, an energy cost levy on the order, handed in as `charges` from the cart. The sum of the rows with source 'app', effect_kind 'surcharge' and metadata.direction 'add', each taxed at its own rate. Part of grand_total, never of subtotal, discount_total or a position's price. Zero when no app charged anything.
     * @param {number} chargeTaxAmount - Filter to rows whose `charge_tax_amount` is exactly this value. Tax on the booked app charges, each at the rate its row carries. Part of tax_total, and stored separately so the charges can be stated on their own lines of an invoice or an export.
     * @param {number} chargeShownTotal - Filter to rows whose `charge_shown_total` is exactly this value. App charges this order STATES and does not book, NET: those the merchant set to be shown only, and those the ERP calculates itself (metadata.charge.erp_calculates). Rows with metadata.direction 'none'. Part of no total — an ERP export that adds it would bill it twice.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { acknowledged_at?: string; campaign_ref?: string; cancellation_kind?: string; cancellation_reason?: string; cancelled_at?: string; cancelled_by?: string; cart_id?: string; channel_id?: string; charge_shown_total?: string; charge_tax_amount?: string; charge_total?: string; completed_at?: string; contact_id?: string; created_at?: string; currency?: string; customer_order_number?: string; discount_total?: string; external_id?: string; external_ref?: string; fulfillment_status?: string; grand_total?: string; hold_reason?: string; id?: string; imported_at?: string; item_count?: string; line_count?: string; number?: string; on_hold?: string; organization_id?: string; payment_fee_amount?: string; payment_fee_tax_amount?: string; payment_fee_tax_rate?: string; payment_status?: string; placed_at?: string; placed_by_rep?: string; placed_by_rep_external_id?: string; placed_by_rep_name?: string; placed_on?: string; requested_delivery_date?: string; shipping_tax_amount?: string; shipping_tax_rate?: string; shipping_total?: string; source_synced_at?: string; status?: string; subtotal?: string; surcharge_tax_amount?: string; surcharge_total?: string; tax_total?: string; updated_at?: string; utm_campaign?: string; [key: string]: any }; items?: Models.Order[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersList(id?: string, number?: string, customerOrderNumber?: string, externalRef?: string, acknowledgedAt?: string, cartId?: string, contactId?: string, organizationId?: string, channelId?: string, currency?: string, status?: OrderStatus, paymentStatus?: OrderPaymentStatus, fulfillmentStatus?: OrderFulfillmentStatus, onHold?: boolean, holdReason?: string, itemCount?: number, lineCount?: number, subtotal?: number, discountTotal?: number, shippingTotal?: number, shippingTaxRate?: number, shippingTaxAmount?: number, paymentFeeAmount?: number, paymentFeeTaxRate?: number, paymentFeeTaxAmount?: number, taxTotal?: number, grandTotal?: number, placedAt?: string, placedOn?: string, completedAt?: string, cancelledAt?: string, cancellationKind?: OrderCancellationKind, cancelledBy?: string, cancellationReason?: string, externalId?: string, sourceSyncedAt?: string, requestedDeliveryDate?: string, utmCampaign?: string, campaignRef?: string, placedByRep?: string, placedByRepName?: string, placedByRepExternalId?: string, importedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, surchargeTotal?: number, surchargeTaxAmount?: number, chargeTotal?: number, chargeTaxAmount?: number, chargeShownTotal?: number): Promise<{ filter?: { acknowledged_at?: string; campaign_ref?: string; cancellation_kind?: string; cancellation_reason?: string; cancelled_at?: string; cancelled_by?: string; cart_id?: string; channel_id?: string; charge_shown_total?: string; charge_tax_amount?: string; charge_total?: string; completed_at?: string; contact_id?: string; created_at?: string; currency?: string; customer_order_number?: string; discount_total?: string; external_id?: string; external_ref?: string; fulfillment_status?: string; grand_total?: string; hold_reason?: string; id?: string; imported_at?: string; item_count?: string; line_count?: string; number?: string; on_hold?: string; organization_id?: string; payment_fee_amount?: string; payment_fee_tax_amount?: string; payment_fee_tax_rate?: string; payment_status?: string; placed_at?: string; placed_by_rep?: string; placed_by_rep_external_id?: string; placed_by_rep_name?: string; placed_on?: string; requested_delivery_date?: string; shipping_tax_amount?: string; shipping_tax_rate?: string; shipping_total?: string; source_synced_at?: string; status?: string; subtotal?: string; surcharge_tax_amount?: string; surcharge_total?: string; tax_total?: string; updated_at?: string; utm_campaign?: string; [key: string]: any }; items?: Models.Order[]; page?: Models.OrderPage }>;
    ordersList(
        paramsOrFirst?: { id?: string, number?: string, customerOrderNumber?: string, externalRef?: string, acknowledgedAt?: string, cartId?: string, contactId?: string, organizationId?: string, channelId?: string, currency?: string, status?: OrderStatus, paymentStatus?: OrderPaymentStatus, fulfillmentStatus?: OrderFulfillmentStatus, onHold?: boolean, holdReason?: string, itemCount?: number, lineCount?: number, subtotal?: number, discountTotal?: number, shippingTotal?: number, shippingTaxRate?: number, shippingTaxAmount?: number, paymentFeeAmount?: number, paymentFeeTaxRate?: number, paymentFeeTaxAmount?: number, taxTotal?: number, grandTotal?: number, placedAt?: string, placedOn?: string, completedAt?: string, cancelledAt?: string, cancellationKind?: OrderCancellationKind, cancelledBy?: string, cancellationReason?: string, externalId?: string, sourceSyncedAt?: string, requestedDeliveryDate?: string, utmCampaign?: string, campaignRef?: string, placedByRep?: string, placedByRepName?: string, placedByRepExternalId?: string, importedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, surchargeTotal?: number, surchargeTaxAmount?: number, chargeTotal?: number, chargeTaxAmount?: number, chargeShownTotal?: number } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (OrderStatus)?, (OrderPaymentStatus)?, (OrderFulfillmentStatus)?, (boolean)?, (string)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (string)?, (string)?, (string)?, (string)?, (OrderCancellationKind)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?, (number)?, (number)?, (number)?, (number)?, (number)?]    
    ): Promise<{ filter?: { acknowledged_at?: string; campaign_ref?: string; cancellation_kind?: string; cancellation_reason?: string; cancelled_at?: string; cancelled_by?: string; cart_id?: string; channel_id?: string; charge_shown_total?: string; charge_tax_amount?: string; charge_total?: string; completed_at?: string; contact_id?: string; created_at?: string; currency?: string; customer_order_number?: string; discount_total?: string; external_id?: string; external_ref?: string; fulfillment_status?: string; grand_total?: string; hold_reason?: string; id?: string; imported_at?: string; item_count?: string; line_count?: string; number?: string; on_hold?: string; organization_id?: string; payment_fee_amount?: string; payment_fee_tax_amount?: string; payment_fee_tax_rate?: string; payment_status?: string; placed_at?: string; placed_by_rep?: string; placed_by_rep_external_id?: string; placed_by_rep_name?: string; placed_on?: string; requested_delivery_date?: string; shipping_tax_amount?: string; shipping_tax_rate?: string; shipping_total?: string; source_synced_at?: string; status?: string; subtotal?: string; surcharge_tax_amount?: string; surcharge_total?: string; tax_total?: string; updated_at?: string; utm_campaign?: string; [key: string]: any }; items?: Models.Order[]; page?: Models.OrderPage }> {
        let params: { id?: string, number?: string, customerOrderNumber?: string, externalRef?: string, acknowledgedAt?: string, cartId?: string, contactId?: string, organizationId?: string, channelId?: string, currency?: string, status?: OrderStatus, paymentStatus?: OrderPaymentStatus, fulfillmentStatus?: OrderFulfillmentStatus, onHold?: boolean, holdReason?: string, itemCount?: number, lineCount?: number, subtotal?: number, discountTotal?: number, shippingTotal?: number, shippingTaxRate?: number, shippingTaxAmount?: number, paymentFeeAmount?: number, paymentFeeTaxRate?: number, paymentFeeTaxAmount?: number, taxTotal?: number, grandTotal?: number, placedAt?: string, placedOn?: string, completedAt?: string, cancelledAt?: string, cancellationKind?: OrderCancellationKind, cancelledBy?: string, cancellationReason?: string, externalId?: string, sourceSyncedAt?: string, requestedDeliveryDate?: string, utmCampaign?: string, campaignRef?: string, placedByRep?: string, placedByRepName?: string, placedByRepExternalId?: string, importedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, surchargeTotal?: number, surchargeTaxAmount?: number, chargeTotal?: number, chargeTaxAmount?: number, chargeShownTotal?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, number?: string, customerOrderNumber?: string, externalRef?: string, acknowledgedAt?: string, cartId?: string, contactId?: string, organizationId?: string, channelId?: string, currency?: string, status?: OrderStatus, paymentStatus?: OrderPaymentStatus, fulfillmentStatus?: OrderFulfillmentStatus, onHold?: boolean, holdReason?: string, itemCount?: number, lineCount?: number, subtotal?: number, discountTotal?: number, shippingTotal?: number, shippingTaxRate?: number, shippingTaxAmount?: number, paymentFeeAmount?: number, paymentFeeTaxRate?: number, paymentFeeTaxAmount?: number, taxTotal?: number, grandTotal?: number, placedAt?: string, placedOn?: string, completedAt?: string, cancelledAt?: string, cancellationKind?: OrderCancellationKind, cancelledBy?: string, cancellationReason?: string, externalId?: string, sourceSyncedAt?: string, requestedDeliveryDate?: string, utmCampaign?: string, campaignRef?: string, placedByRep?: string, placedByRepName?: string, placedByRepExternalId?: string, importedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, surchargeTotal?: number, surchargeTaxAmount?: number, chargeTotal?: number, chargeTaxAmount?: number, chargeShownTotal?: number };
        } else {
            params = {
                id: paramsOrFirst as string,
                number: rest[0] as string,
                customerOrderNumber: rest[1] as string,
                externalRef: rest[2] as string,
                acknowledgedAt: rest[3] as string,
                cartId: rest[4] as string,
                contactId: rest[5] as string,
                organizationId: rest[6] as string,
                channelId: rest[7] as string,
                currency: rest[8] as string,
                status: rest[9] as OrderStatus,
                paymentStatus: rest[10] as OrderPaymentStatus,
                fulfillmentStatus: rest[11] as OrderFulfillmentStatus,
                onHold: rest[12] as boolean,
                holdReason: rest[13] as string,
                itemCount: rest[14] as number,
                lineCount: rest[15] as number,
                subtotal: rest[16] as number,
                discountTotal: rest[17] as number,
                shippingTotal: rest[18] as number,
                shippingTaxRate: rest[19] as number,
                shippingTaxAmount: rest[20] as number,
                paymentFeeAmount: rest[21] as number,
                paymentFeeTaxRate: rest[22] as number,
                paymentFeeTaxAmount: rest[23] as number,
                taxTotal: rest[24] as number,
                grandTotal: rest[25] as number,
                placedAt: rest[26] as string,
                placedOn: rest[27] as string,
                completedAt: rest[28] as string,
                cancelledAt: rest[29] as string,
                cancellationKind: rest[30] as OrderCancellationKind,
                cancelledBy: rest[31] as string,
                cancellationReason: rest[32] as string,
                externalId: rest[33] as string,
                sourceSyncedAt: rest[34] as string,
                requestedDeliveryDate: rest[35] as string,
                utmCampaign: rest[36] as string,
                campaignRef: rest[37] as string,
                placedByRep: rest[38] as string,
                placedByRepName: rest[39] as string,
                placedByRepExternalId: rest[40] as string,
                importedAt: rest[41] as string,
                createdAt: rest[42] as string,
                updatedAt: rest[43] as string,
                limit: rest[44] as number,
                offset: rest[45] as number,
                order: rest[46] as string,
                surchargeTotal: rest[47] as number,
                surchargeTaxAmount: rest[48] as number,
                chargeTotal: rest[49] as number,
                chargeTaxAmount: rest[50] as number,
                chargeShownTotal: rest[51] as number            
            };
        }
        
        const id = params.id;
        const number = params.number;
        const customerOrderNumber = params.customerOrderNumber;
        const externalRef = params.externalRef;
        const acknowledgedAt = params.acknowledgedAt;
        const cartId = params.cartId;
        const contactId = params.contactId;
        const organizationId = params.organizationId;
        const channelId = params.channelId;
        const currency = params.currency;
        const status = params.status;
        const paymentStatus = params.paymentStatus;
        const fulfillmentStatus = params.fulfillmentStatus;
        const onHold = params.onHold;
        const holdReason = params.holdReason;
        const itemCount = params.itemCount;
        const lineCount = params.lineCount;
        const subtotal = params.subtotal;
        const discountTotal = params.discountTotal;
        const shippingTotal = params.shippingTotal;
        const shippingTaxRate = params.shippingTaxRate;
        const shippingTaxAmount = params.shippingTaxAmount;
        const paymentFeeAmount = params.paymentFeeAmount;
        const paymentFeeTaxRate = params.paymentFeeTaxRate;
        const paymentFeeTaxAmount = params.paymentFeeTaxAmount;
        const taxTotal = params.taxTotal;
        const grandTotal = params.grandTotal;
        const placedAt = params.placedAt;
        const placedOn = params.placedOn;
        const completedAt = params.completedAt;
        const cancelledAt = params.cancelledAt;
        const cancellationKind = params.cancellationKind;
        const cancelledBy = params.cancelledBy;
        const cancellationReason = params.cancellationReason;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const requestedDeliveryDate = params.requestedDeliveryDate;
        const utmCampaign = params.utmCampaign;
        const campaignRef = params.campaignRef;
        const placedByRep = params.placedByRep;
        const placedByRepName = params.placedByRepName;
        const placedByRepExternalId = params.placedByRepExternalId;
        const importedAt = params.importedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const surchargeTotal = params.surchargeTotal;
        const surchargeTaxAmount = params.surchargeTaxAmount;
        const chargeTotal = params.chargeTotal;
        const chargeTaxAmount = params.chargeTaxAmount;
        const chargeShownTotal = params.chargeShownTotal;


        const apiPath = '/v1/orders';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "number", number);
        Client.appendQuery(uri, "customer_order_number", customerOrderNumber);
        Client.appendQuery(uri, "external_ref", externalRef);
        Client.appendQuery(uri, "acknowledged_at", acknowledgedAt);
        Client.appendQuery(uri, "cart_id", cartId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "channel_id", channelId);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "payment_status", paymentStatus);
        Client.appendQuery(uri, "fulfillment_status", fulfillmentStatus);
        Client.appendQuery(uri, "on_hold", onHold);
        Client.appendQuery(uri, "hold_reason", holdReason);
        Client.appendQuery(uri, "item_count", itemCount);
        Client.appendQuery(uri, "line_count", lineCount);
        Client.appendQuery(uri, "subtotal", subtotal);
        Client.appendQuery(uri, "discount_total", discountTotal);
        Client.appendQuery(uri, "shipping_total", shippingTotal);
        Client.appendQuery(uri, "shipping_tax_rate", shippingTaxRate);
        Client.appendQuery(uri, "shipping_tax_amount", shippingTaxAmount);
        Client.appendQuery(uri, "payment_fee_amount", paymentFeeAmount);
        Client.appendQuery(uri, "payment_fee_tax_rate", paymentFeeTaxRate);
        Client.appendQuery(uri, "payment_fee_tax_amount", paymentFeeTaxAmount);
        Client.appendQuery(uri, "surcharge_total", surchargeTotal);
        Client.appendQuery(uri, "surcharge_tax_amount", surchargeTaxAmount);
        Client.appendQuery(uri, "charge_total", chargeTotal);
        Client.appendQuery(uri, "charge_tax_amount", chargeTaxAmount);
        Client.appendQuery(uri, "charge_shown_total", chargeShownTotal);
        Client.appendQuery(uri, "tax_total", taxTotal);
        Client.appendQuery(uri, "grand_total", grandTotal);
        Client.appendQuery(uri, "placed_at", placedAt);
        Client.appendQuery(uri, "placed_on", placedOn);
        Client.appendQuery(uri, "completed_at", completedAt);
        Client.appendQuery(uri, "cancelled_at", cancelledAt);
        Client.appendQuery(uri, "cancellation_kind", cancellationKind);
        Client.appendQuery(uri, "cancelled_by", cancelledBy);
        Client.appendQuery(uri, "cancellation_reason", cancellationReason);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "requested_delivery_date", requestedDeliveryDate);
        Client.appendQuery(uri, "utm_campaign", utmCampaign);
        Client.appendQuery(uri, "campaign_ref", campaignRef);
        Client.appendQuery(uri, "placed_by_rep", placedByRep);
        Client.appendQuery(uri, "placed_by_rep_name", placedByRepName);
        Client.appendQuery(uri, "placed_by_rep_external_id", placedByRepExternalId);
        Client.appendQuery(uri, "imported_at", importedAt);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Take over orders that already happened in another system — an ERP's order history, typically — with their own numbers, statuses, positions, booked quantities, totals and placement times, taken as sent. It is not a placement: no number is drawn from the tenant's range, no total is computed, and the only event is order.imported, marked imported: true — never order.placed, so nothing that reacts to a new order (stock, payment, mails, loyalty) reacts to history. placed_at is the source's and the day the order counts on follows it; created_at is when the record first arrived here, and imported_at when an import last wrote it. Repeatable by the source key: a row whose external_id an imported order carries corrects that order (positions matched by their number), a row whose source_synced_at is not newer is answered unchanged, an order placed here or moved here since its import is skipped and left alone. Each row is answered on its own, and a broken one fails alone with a code and the field; the batch frame (no rows, more than 100, a non-boolean dry_run) is the only 400. A call that runs out of time hands the rows it did not reach back as not_processed. dry_run: true judges and looks up every row exactly as a real run would and writes nothing. The platform's order.created row event still fires for an order an import founds; the row carries imported_at.
     *
     * @param {Models.OrderImportRow[]} params.rows - The orders, answered in this order. What a row must carry and the rules it is held to are checked by the app per row, so a row that breaks one fails alone (outcome failed, with code and field) and the batch goes on.
     * @param {boolean} params.dryRun - True: answer what would happen, write nothing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderImportResult>}
     */
    ordersImport(params: { rows: Models.OrderImportRow[], dryRun?: boolean, idempotencyKey?: string }): Promise<Models.OrderImportResult>;
    /**
     * Take over orders that already happened in another system — an ERP's order history, typically — with their own numbers, statuses, positions, booked quantities, totals and placement times, taken as sent. It is not a placement: no number is drawn from the tenant's range, no total is computed, and the only event is order.imported, marked imported: true — never order.placed, so nothing that reacts to a new order (stock, payment, mails, loyalty) reacts to history. placed_at is the source's and the day the order counts on follows it; created_at is when the record first arrived here, and imported_at when an import last wrote it. Repeatable by the source key: a row whose external_id an imported order carries corrects that order (positions matched by their number), a row whose source_synced_at is not newer is answered unchanged, an order placed here or moved here since its import is skipped and left alone. Each row is answered on its own, and a broken one fails alone with a code and the field; the batch frame (no rows, more than 100, a non-boolean dry_run) is the only 400. A call that runs out of time hands the rows it did not reach back as not_processed. dry_run: true judges and looks up every row exactly as a real run would and writes nothing. The platform's order.created row event still fires for an order an import founds; the row carries imported_at.
     *
     * @param {Models.OrderImportRow[]} rows - The orders, answered in this order. What a row must carry and the rules it is held to are checked by the app per row, so a row that breaks one fails alone (outcome failed, with code and field) and the batch goes on.
     * @param {boolean} dryRun - True: answer what would happen, write nothing.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderImportResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersImport(rows: Models.OrderImportRow[], dryRun?: boolean, idempotencyKey?: string): Promise<Models.OrderImportResult>;
    ordersImport(
        paramsOrFirst: { rows: Models.OrderImportRow[], dryRun?: boolean, idempotencyKey?: string } | Models.OrderImportRow[],
        ...rest: [(boolean)?, (string)?]    
    ): Promise<Models.OrderImportResult> {
        let params: { rows: Models.OrderImportRow[], dryRun?: boolean, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('rows' in paramsOrFirst || 'dryRun' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rows: Models.OrderImportRow[], dryRun?: boolean, idempotencyKey?: string };
        } else {
            params = {
                rows: paramsOrFirst as Models.OrderImportRow[],
                dryRun: rest[0] as boolean,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const rows = params.rows;
        const dryRun = params.dryRun;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/orders/import';
        const apiPayload: Payload = {};
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"acknowledgedAt":{"wire":"acknowledged_at","children":null},"billingAddress":{"wire":"billing_address","children":null},"cancellationReason":{"wire":"cancellation_reason","children":null},"cancelledAt":{"wire":"cancelled_at","children":null},"cancelledBy":{"wire":"cancelled_by","children":null},"cartId":{"wire":"cart_id","children":null},"channelId":{"wire":"channel_id","children":null},"completedAt":{"wire":"completed_at","children":null},"contactId":{"wire":"contact_id","children":null},"customerOrderNumber":{"wire":"customer_order_number","children":null},"discountTotal":{"wire":"discount_total","children":null},"externalId":{"wire":"external_id","children":null},"externalRef":{"wire":"external_ref","children":null},"externalRefs":{"wire":"external_refs","children":null},"fulfillmentStatus":{"wire":"fulfillment_status","children":null},"grandTotal":{"wire":"grand_total","children":null},"items":{"wire":"items","children":{"compareReason":{"wire":"compare_reason","children":null},"compareUnitPrice":{"wire":"compare_unit_price","children":null},"costCenter":{"wire":"cost_center","children":null},"discountAmount":{"wire":"discount_amount","children":null},"discountPercent":{"wire":"discount_percent","children":null},"externalId":{"wire":"external_id","children":null},"externalRefs":{"wire":"external_refs","children":null},"lineTotal":{"wire":"line_total","children":null},"lineTotalDiscounted":{"wire":"line_total_discounted","children":null},"positionText":{"wire":"position_text","children":null},"productId":{"wire":"product_id","children":null},"quantityCancelled":{"wire":"quantity_cancelled","children":null},"quantityReturned":{"wire":"quantity_returned","children":null},"quantityShipped":{"wire":"quantity_shipped","children":null},"requestedDeliveryDate":{"wire":"requested_delivery_date","children":null},"sourceData":{"wire":"source_data","children":null},"sourceSyncedAt":{"wire":"source_synced_at","children":null},"taxAmount":{"wire":"tax_amount","children":null},"taxRate":{"wire":"tax_rate","children":null},"unitPrice":{"wire":"unit_price","children":null},"userData":{"wire":"user_data","children":null}}},"organizationId":{"wire":"organization_id","children":null},"paymentFeeAmount":{"wire":"payment_fee_amount","children":null},"paymentFeeTaxAmount":{"wire":"payment_fee_tax_amount","children":null},"paymentFeeTaxRate":{"wire":"payment_fee_tax_rate","children":null},"paymentStatus":{"wire":"payment_status","children":null},"placedAt":{"wire":"placed_at","children":null},"placedByRep":{"wire":"placed_by_rep","children":null},"placedByRepExternalId":{"wire":"placed_by_rep_external_id","children":null},"placedByRepName":{"wire":"placed_by_rep_name","children":null},"requestedDeliveryDate":{"wire":"requested_delivery_date","children":null},"senderCountry":{"wire":"sender_country","children":null},"shippingAddress":{"wire":"shipping_address","children":null},"shippingTaxAmount":{"wire":"shipping_tax_amount","children":null},"shippingTaxRate":{"wire":"shipping_tax_rate","children":null},"shippingTotal":{"wire":"shipping_total","children":null},"sourceData":{"wire":"source_data","children":null},"sourceSyncedAt":{"wire":"source_synced_at","children":null},"taxTotal":{"wire":"tax_total","children":null},"userData":{"wire":"user_data","children":null}});
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A MIGRATION rather than a feature: an order counts its lines of goods in `line_count` since 3.26.0, beside `item_count`, which counts units. The orders stored before carry no count. This counts the order lines of every order still without one (a discount position is not counted) and writes the number. Only an order with no count is read and written, so a second call writes nothing (`filled` 0); the platform stamps `updated_at` on every order it counts. A count is written only from a read of ALL the order's lines, which is paged, so an order with many lines is never counted short. The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true. A failure half way answers 500 with code `backfill_failed` and `scanned`, `filled` and `cursor` in its details: what was counted stays counted, an order whose lines were not read keeps no count, and the cursor resumes after the last order written.
     *
     * @param {string} params.cursor - Continue an unfinished run: the exact value the previous call returned, the id of the last order it read. Omit it on the first call.
     * @param {number} params.limit - Orders read per page of the scan (default 200, clamped to 500). It is the page size, not a cap on the run.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderLineCountMigration>}
     */
    ordersMigrationsLineCount(params?: { cursor?: string, limit?: number, idempotencyKey?: string }): Promise<Models.OrderLineCountMigration>;
    /**
     * A MIGRATION rather than a feature: an order counts its lines of goods in `line_count` since 3.26.0, beside `item_count`, which counts units. The orders stored before carry no count. This counts the order lines of every order still without one (a discount position is not counted) and writes the number. Only an order with no count is read and written, so a second call writes nothing (`filled` 0); the platform stamps `updated_at` on every order it counts. A count is written only from a read of ALL the order's lines, which is paged, so an order with many lines is never counted short. The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true. A failure half way answers 500 with code `backfill_failed` and `scanned`, `filled` and `cursor` in its details: what was counted stays counted, an order whose lines were not read keeps no count, and the cursor resumes after the last order written.
     *
     * @param {string} cursor - Continue an unfinished run: the exact value the previous call returned, the id of the last order it read. Omit it on the first call.
     * @param {number} limit - Orders read per page of the scan (default 200, clamped to 500). It is the page size, not a cap on the run.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderLineCountMigration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersMigrationsLineCount(cursor?: string, limit?: number, idempotencyKey?: string): Promise<Models.OrderLineCountMigration>;
    ordersMigrationsLineCount(
        paramsOrFirst?: { cursor?: string, limit?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<Models.OrderLineCountMigration> {
        let params: { cursor?: string, limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cursor?: string, limit?: number, idempotencyKey?: string };
        } else {
            params = {
                cursor: paramsOrFirst as string,
                limit: rest[0] as number,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const cursor = params.cursor;
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/orders/migrations/line-count';
        const apiPayload: Payload = {};
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A one-off per tenant, and a MIGRATION rather than a feature: the day a buyer asked to be delivered on was collected long before it had a field of its own, in `user_data.requested_date` — a free-form blob, so the date was present and neither filterable, sortable nor visible to any ERP mapping. This copies what is already there into `requested_delivery_date` on every order that carries no date yet, and it is safe to run again: a second call finds nothing to fill and says so. It reads only the orders with no date, so it is cheap; `filled` is what it changed and `scanned` what it had to look at, and `scanned` never falls to zero, because an order that genuinely asked for no day is read by every later run. THE JSONB KEY IS LEFT WHERE IT IS: `user_data` belongs to the caller and is handed back untouched, so the key stays as a deprecated echo of the column — the column is what is compared, sorted and mapped from here on. Only an order that receives a day is written, and the platform stamps its `updated_at` — a delta reader sees each filled order once as changed; an order with nothing to lift is not written at all. A value in the key that is not a calendar day is counted under `skipped` and left alone rather than refusing the run. The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true.
     *
     * @param {string} params.cursor - Continue an unfinished run: the exact value the previous call returned, which is the id of the last order it read. Do not construct one — it is a resume point, not an offset. Omit it on the first call.
     * @param {number} params.limit - Orders read per page of the scan (default 500, clamped to 1000). It is the page size, not a cap on the run: the scan keeps paging until it finishes or runs out of time.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderRequestedDeliveryDateMigration>}
     */
    ordersMigrationsRequestedDeliveryDate(params?: { cursor?: string, limit?: number, idempotencyKey?: string }): Promise<Models.OrderRequestedDeliveryDateMigration>;
    /**
     * A one-off per tenant, and a MIGRATION rather than a feature: the day a buyer asked to be delivered on was collected long before it had a field of its own, in `user_data.requested_date` — a free-form blob, so the date was present and neither filterable, sortable nor visible to any ERP mapping. This copies what is already there into `requested_delivery_date` on every order that carries no date yet, and it is safe to run again: a second call finds nothing to fill and says so. It reads only the orders with no date, so it is cheap; `filled` is what it changed and `scanned` what it had to look at, and `scanned` never falls to zero, because an order that genuinely asked for no day is read by every later run. THE JSONB KEY IS LEFT WHERE IT IS: `user_data` belongs to the caller and is handed back untouched, so the key stays as a deprecated echo of the column — the column is what is compared, sorted and mapped from here on. Only an order that receives a day is written, and the platform stamps its `updated_at` — a delta reader sees each filled order once as changed; an order with nothing to lift is not written at all. A value in the key that is not a calendar day is counted under `skipped` and left alone rather than refusing the run. The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true.
     *
     * @param {string} cursor - Continue an unfinished run: the exact value the previous call returned, which is the id of the last order it read. Do not construct one — it is a resume point, not an offset. Omit it on the first call.
     * @param {number} limit - Orders read per page of the scan (default 500, clamped to 1000). It is the page size, not a cap on the run: the scan keeps paging until it finishes or runs out of time.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderRequestedDeliveryDateMigration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersMigrationsRequestedDeliveryDate(cursor?: string, limit?: number, idempotencyKey?: string): Promise<Models.OrderRequestedDeliveryDateMigration>;
    ordersMigrationsRequestedDeliveryDate(
        paramsOrFirst?: { cursor?: string, limit?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<Models.OrderRequestedDeliveryDateMigration> {
        let params: { cursor?: string, limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cursor?: string, limit?: number, idempotencyKey?: string };
        } else {
            params = {
                cursor: paramsOrFirst as string,
                limit: rest[0] as number,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const cursor = params.cursor;
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/orders/migrations/requested-delivery-date';
        const apiPayload: Payload = {};
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A MIGRATION rather than a feature: a return position carries the SKU and name of its order line since 3.18.0, and the returns registered before carry only the line's id. This copies the SKU and name from the order line onto every position still missing them. Only an EMPTY field is filled and only from a non-empty value of its own order line, so a name a source sent is kept, and a position whose line has no SKU (or no longer exists) is left exactly as it is — a return nothing can improve is not written at all. The platform stamps `updated_at` on every return it writes. Safe to run again: a second call writes nothing (`filled` 0). The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true. A failure half way answers 500 with code `backfill_failed` and `scanned`, `filled` and `cursor` in its details: what was named stays named, and the cursor resumes after the last return finished. Placing an order never runs it.
     *
     * @param {string} params.cursor - Continue an unfinished run: the exact value the previous call returned, the id of the last return it read. Omit it on the first call.
     * @param {number} params.limit - Returns read per page of the scan (default 200, clamped to 500). It is the page size, not a cap on the run.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnPositionsMigration>}
     */
    ordersMigrationsReturnPositions(params?: { cursor?: string, limit?: number, idempotencyKey?: string }): Promise<Models.OrderReturnPositionsMigration>;
    /**
     * A MIGRATION rather than a feature: a return position carries the SKU and name of its order line since 3.18.0, and the returns registered before carry only the line's id. This copies the SKU and name from the order line onto every position still missing them. Only an EMPTY field is filled and only from a non-empty value of its own order line, so a name a source sent is kept, and a position whose line has no SKU (or no longer exists) is left exactly as it is — a return nothing can improve is not written at all. The platform stamps `updated_at` on every return it writes. Safe to run again: a second call writes nothing (`filled` 0). The scan stops itself before the gateway's timeout and hands back a `cursor`; send it back unchanged until `done` is true. A failure half way answers 500 with code `backfill_failed` and `scanned`, `filled` and `cursor` in its details: what was named stays named, and the cursor resumes after the last return finished. Placing an order never runs it.
     *
     * @param {string} cursor - Continue an unfinished run: the exact value the previous call returned, the id of the last return it read. Omit it on the first call.
     * @param {number} limit - Returns read per page of the scan (default 200, clamped to 500). It is the page size, not a cap on the run.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnPositionsMigration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersMigrationsReturnPositions(cursor?: string, limit?: number, idempotencyKey?: string): Promise<Models.OrderReturnPositionsMigration>;
    ordersMigrationsReturnPositions(
        paramsOrFirst?: { cursor?: string, limit?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<Models.OrderReturnPositionsMigration> {
        let params: { cursor?: string, limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cursor?: string, limit?: number, idempotencyKey?: string };
        } else {
            params = {
                cursor: paramsOrFirst as string,
                limit: rest[0] as number,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const cursor = params.cursor;
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/orders/migrations/return-positions';
        const apiPayload: Payload = {};
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The counters this tenant numbers its orders, delivery notes and returns from — what an operator sees on the Number ranges settings page, and what a migration reads to check the prefixes and the padding before it imports anything. Every parameter below is an exact-match filter on the column it names (?code=order finds the order counter). Two things are not: a key that names NO column is not a filter — the SDK release after app-sdks#30 answers it 400 unknown_filter, and until then it is dropped and absent from the 'filter' echo, so compare that echo against what you sent — and the jsonb column 'metadata' is honoured by the router but refused by the database (400 invalid_value) unless the value is a whole JSON document, which is why it is not offered here. It does not draw a number: `counter` is the last number DRAWN, and only placing an order, a shipment or a return moves it.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the number range.
     * @param {string} params.code - Look a range up by its code — 'order', 'delivery', 'return', or whatever a settings key points at. Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {string} params.prefix - Filter to rows whose `prefix` is exactly this value. Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default.
     * @param {string} params.suffix - Filter to rows whose `suffix` is exactly this value. Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use.
     * @param {number} params.padding - Filter to rows whose `padding` is exactly this value. How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn.
     * @param {number} params.counter - Filter to rows whose `counter` is exactly this value. The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409).
     * @param {number} params.step - Filter to rows whose `step` is exactly this value. How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice.
     * @param {number} params.positionStep - Filter to rows whose `position_step` is exactly this value. The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only.
     * @param {string} params.title - Filter to rows whose `title` is exactly this value. The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {boolean} params.active - Filter to rows whose `active` is exactly this value. Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off.
     * @param {string} params.channelId - Filter to rows whose `channel_id` is exactly this value. The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the range was created.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the range last changed — which includes every single number draw, because a draw writes the counter.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: string; channel_id?: string; code?: string; counter?: string; created_at?: string; id?: string; padding?: string; position_step?: string; prefix?: string; step?: string; suffix?: string; title?: string; updated_at?: string; [key: string]: any }; items?: Models.NumberRange[]; page?: Models.OrderPage }>}
     */
    ordersNumberRangesList(params?: { id?: string, code?: string, prefix?: string, suffix?: string, padding?: number, counter?: number, step?: number, positionStep?: number, title?: string, active?: boolean, channelId?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { active?: string; channel_id?: string; code?: string; counter?: string; created_at?: string; id?: string; padding?: string; position_step?: string; prefix?: string; step?: string; suffix?: string; title?: string; updated_at?: string; [key: string]: any }; items?: Models.NumberRange[]; page?: Models.OrderPage }>;
    /**
     * The counters this tenant numbers its orders, delivery notes and returns from — what an operator sees on the Number ranges settings page, and what a migration reads to check the prefixes and the padding before it imports anything. Every parameter below is an exact-match filter on the column it names (?code=order finds the order counter). Two things are not: a key that names NO column is not a filter — the SDK release after app-sdks#30 answers it 400 unknown_filter, and until then it is dropped and absent from the 'filter' echo, so compare that echo against what you sent — and the jsonb column 'metadata' is honoured by the router but refused by the database (400 invalid_value) unless the value is a whole JSON document, which is why it is not offered here. It does not draw a number: `counter` is the last number DRAWN, and only placing an order, a shipment or a return moves it.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the number range.
     * @param {string} code - Look a range up by its code — 'order', 'delivery', 'return', or whatever a settings key points at. Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {string} prefix - Filter to rows whose `prefix` is exactly this value. Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default.
     * @param {string} suffix - Filter to rows whose `suffix` is exactly this value. Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use.
     * @param {number} padding - Filter to rows whose `padding` is exactly this value. How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn.
     * @param {number} counter - Filter to rows whose `counter` is exactly this value. The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409).
     * @param {number} step - Filter to rows whose `step` is exactly this value. How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice.
     * @param {number} positionStep - Filter to rows whose `position_step` is exactly this value. The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only.
     * @param {string} title - Filter to rows whose `title` is exactly this value. The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {boolean} active - Filter to rows whose `active` is exactly this value. Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off.
     * @param {string} channelId - Filter to rows whose `channel_id` is exactly this value. The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the range was created.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the range last changed — which includes every single number draw, because a draw writes the counter.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: string; channel_id?: string; code?: string; counter?: string; created_at?: string; id?: string; padding?: string; position_step?: string; prefix?: string; step?: string; suffix?: string; title?: string; updated_at?: string; [key: string]: any }; items?: Models.NumberRange[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesList(id?: string, code?: string, prefix?: string, suffix?: string, padding?: number, counter?: number, step?: number, positionStep?: number, title?: string, active?: boolean, channelId?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { active?: string; channel_id?: string; code?: string; counter?: string; created_at?: string; id?: string; padding?: string; position_step?: string; prefix?: string; step?: string; suffix?: string; title?: string; updated_at?: string; [key: string]: any }; items?: Models.NumberRange[]; page?: Models.OrderPage }>;
    ordersNumberRangesList(
        paramsOrFirst?: { id?: string, code?: string, prefix?: string, suffix?: string, padding?: number, counter?: number, step?: number, positionStep?: number, title?: string, active?: boolean, channelId?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (number)?, (number)?, (number)?, (number)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { active?: string; channel_id?: string; code?: string; counter?: string; created_at?: string; id?: string; padding?: string; position_step?: string; prefix?: string; step?: string; suffix?: string; title?: string; updated_at?: string; [key: string]: any }; items?: Models.NumberRange[]; page?: Models.OrderPage }> {
        let params: { id?: string, code?: string, prefix?: string, suffix?: string, padding?: number, counter?: number, step?: number, positionStep?: number, title?: string, active?: boolean, channelId?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, code?: string, prefix?: string, suffix?: string, padding?: number, counter?: number, step?: number, positionStep?: number, title?: string, active?: boolean, channelId?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                code: rest[0] as string,
                prefix: rest[1] as string,
                suffix: rest[2] as string,
                padding: rest[3] as number,
                counter: rest[4] as number,
                step: rest[5] as number,
                positionStep: rest[6] as number,
                title: rest[7] as string,
                active: rest[8] as boolean,
                channelId: rest[9] as string,
                createdAt: rest[10] as string,
                updatedAt: rest[11] as string,
                limit: rest[12] as number,
                offset: rest[13] as number,
                order: rest[14] as string            
            };
        }
        
        const id = params.id;
        const code = params.code;
        const prefix = params.prefix;
        const suffix = params.suffix;
        const padding = params.padding;
        const counter = params.counter;
        const step = params.step;
        const positionStep = params.positionStep;
        const title = params.title;
        const active = params.active;
        const channelId = params.channelId;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/orders/number-ranges';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "prefix", prefix);
        Client.appendQuery(uri, "suffix", suffix);
        Client.appendQuery(uri, "padding", padding);
        Client.appendQuery(uri, "counter", counter);
        Client.appendQuery(uri, "step", step);
        Client.appendQuery(uri, "position_step", positionStep);
        Client.appendQuery(uri, "title", title);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "channel_id", channelId);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Add a counter beyond the three a tenant is seeded with, and give it the shape a merchant's numbers actually have: {prefix}{counter padded to `padding`}{suffix}, moving by `step` per draw. A new range is what the order_number_range_code / delivery_number_range_code / return_number_range_code settings can then be pointed at — the code is the name those settings use, and a setting naming a code no range carries makes placing an order answer 422. `code` is unique per tenant, so this is a 409 for one that is taken rather than a second counter under the same name. It does not renumber anything that already exists, and setting `counter` to a value already issued re-issues those numbers, which the unique index on the order number then refuses. created_at and updated_at are the server's: a body carrying either is 400 server_owned_field.
     *
     * @param {string} params.code - Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {boolean} params.active - Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off. Defaults to true.
     * @param {string} params.channelId - The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {number} params.counter - The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409). Defaults to 0, so the first number drawn is step.
     * @param {Record<string, string>} params.labels - The name per locale, keyed by locale code. Falls back to `title` for a locale that is missing. The standard ranges carry de and en; a standard range created before names existed is given them by the next seed or draw, and a name that is already there is never overwritten.
     * @param {object} params.metadata - Free-form data for the caller. This app stores it and returns it, and reads nothing out of it.
     * @param {number} params.padding - How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn. Defaults to 6.
     * @param {number} params.positionStep - The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only. Defaults to 10.
     * @param {string} params.prefix - Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default. Defaults to ''.
     * @param {number} params.step - How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice. Defaults to 1.
     * @param {string} params.suffix - Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use. Defaults to ''.
     * @param {string} params.title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     */
    ordersNumberRangesCreate(params: { code: string, active?: boolean, channelId?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string }): Promise<Models.NumberRange>;
    /**
     * Add a counter beyond the three a tenant is seeded with, and give it the shape a merchant's numbers actually have: {prefix}{counter padded to `padding`}{suffix}, moving by `step` per draw. A new range is what the order_number_range_code / delivery_number_range_code / return_number_range_code settings can then be pointed at — the code is the name those settings use, and a setting naming a code no range carries makes placing an order answer 422. `code` is unique per tenant, so this is a 409 for one that is taken rather than a second counter under the same name. It does not renumber anything that already exists, and setting `counter` to a value already issued re-issues those numbers, which the unique index on the order number then refuses. created_at and updated_at are the server's: a body carrying either is 400 server_owned_field.
     *
     * @param {string} code - Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {boolean} active - Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off. Defaults to true.
     * @param {string} channelId - The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {number} counter - The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409). Defaults to 0, so the first number drawn is step.
     * @param {Record<string, string>} labels - The name per locale, keyed by locale code. Falls back to `title` for a locale that is missing. The standard ranges carry de and en; a standard range created before names existed is given them by the next seed or draw, and a name that is already there is never overwritten.
     * @param {object} metadata - Free-form data for the caller. This app stores it and returns it, and reads nothing out of it.
     * @param {number} padding - How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn. Defaults to 6.
     * @param {number} positionStep - The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only. Defaults to 10.
     * @param {string} prefix - Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default. Defaults to ''.
     * @param {number} step - How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice. Defaults to 1.
     * @param {string} suffix - Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use. Defaults to ''.
     * @param {string} title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesCreate(code: string, active?: boolean, channelId?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string): Promise<Models.NumberRange>;
    ordersNumberRangesCreate(
        paramsOrFirst: { code: string, active?: boolean, channelId?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (number)?, (Record<string, string>)?, (object)?, (number)?, (number)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.NumberRange> {
        let params: { code: string, active?: boolean, channelId?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, active?: boolean, channelId?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                active: rest[0] as boolean,
                channelId: rest[1] as string,
                counter: rest[2] as number,
                labels: rest[3] as Record<string, string>,
                metadata: rest[4] as object,
                padding: rest[5] as number,
                positionStep: rest[6] as number,
                prefix: rest[7] as string,
                step: rest[8] as number,
                suffix: rest[9] as string,
                title: rest[10] as string,
                idempotencyKey: rest[11] as string            
            };
        }
        
        const code = params.code;
        const active = params.active;
        const channelId = params.channelId;
        const counter = params.counter;
        const labels = params.labels;
        const metadata = params.metadata;
        const padding = params.padding;
        const positionStep = params.positionStep;
        const prefix = params.prefix;
        const step = params.step;
        const suffix = params.suffix;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/orders/number-ranges';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof counter !== 'undefined') {
            apiPayload['counter'] = counter;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof padding !== 'undefined') {
            apiPayload['padding'] = padding;
        }
        if (typeof positionStep !== 'undefined') {
            apiPayload['position_step'] = positionStep;
        }
        if (typeof prefix !== 'undefined') {
            apiPayload['prefix'] = prefix;
        }
        if (typeof step !== 'undefined') {
            apiPayload['step'] = step;
        }
        if (typeof suffix !== 'undefined') {
            apiPayload['suffix'] = suffix;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Make sure the three codes this app draws from exist: 'order' (ORD-), 'delivery' (DEL-) and 'return' (RET-), each padded to six digits and stepping by one. The app runs it for you on install, so a fresh tenant needs nothing; call it by hand after a range was deleted, or to check what a tenant has. Idempotent: a code that already exists comes back under 'existing' and is left EXACTLY as it is, counter included, so a merchant who changed the prefix keeps their change. Answers 200, never 201 — it is a reconcile, not a create — and it never repairs or renames a range that is already there. It also runs one bounded pass of the return-position backfill (see return_positions); a pass that did not finish is continued with POST /orders/migrations/return-positions, and a failure of the backfill is reported there rather than failing the seed. Placing an order never runs the backfill.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderNumberRangesSeeded>}
     */
    ordersNumberRangesDefaults(params?: { idempotencyKey?: string }): Promise<Models.OrderNumberRangesSeeded>;
    /**
     * Make sure the three codes this app draws from exist: 'order' (ORD-), 'delivery' (DEL-) and 'return' (RET-), each padded to six digits and stepping by one. The app runs it for you on install, so a fresh tenant needs nothing; call it by hand after a range was deleted, or to check what a tenant has. Idempotent: a code that already exists comes back under 'existing' and is left EXACTLY as it is, counter included, so a merchant who changed the prefix keeps their change. Answers 200, never 201 — it is a reconcile, not a create — and it never repairs or renames a range that is already there. It also runs one bounded pass of the return-position backfill (see return_positions); a pass that did not finish is continued with POST /orders/migrations/return-positions, and a failure of the backfill is reported there rather than failing the seed. Placing an order never runs the backfill.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderNumberRangesSeeded>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesDefaults(idempotencyKey?: string): Promise<Models.OrderNumberRangesSeeded>;
    ordersNumberRangesDefaults(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.OrderNumberRangesSeeded> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/orders/number-ranges/defaults';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Remove a counter a tenant no longer numbers anything from. It touches nothing that was numbered out of it: existing orders, delivery notes and returns keep the numbers they were given, because a number is copied onto the row at place-time and is not a reference to this table. Only a range that has never drawn a number can be removed: one whose counter is above 0 answers 409 range_in_use, because a standard code would come back at 0 on the next draw and hand out numbers that already exist.
     *
     * @param {string} params.id - The number range id (uuid).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderDeleted>}
     */
    ordersNumberRangesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.OrderDeleted>;
    /**
     * Remove a counter a tenant no longer numbers anything from. It touches nothing that was numbered out of it: existing orders, delivery notes and returns keep the numbers they were given, because a number is copied onto the row at place-time and is not a reference to this table. Only a range that has never drawn a number can be removed: one whose counter is above 0 answers 409 range_in_use, because a standard code would come back at 0 on the next draw and hand out numbers that already exist.
     *
     * @param {string} id - The number range id (uuid).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesDelete(id: string, idempotencyKey?: string): Promise<Models.OrderDeleted>;
    ordersNumberRangesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.OrderDeleted> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One counter with its whole configuration: the prefix and suffix around the number, how wide it is padded, how far each draw moves it, where it currently stands, and the position_step new order lines are numbered in. Reach for it when you hold the id — from the list, or from what a create answered — and want the row as it stands now. Reading does not draw a number and does not move `counter`; the id is the range's uuid, not its `code`, and a code is turned into a range through GET /orders/number-ranges?code=order.
     *
     * @param {string} params.id - The number range id (uuid).
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     */
    ordersNumberRangesGet(params: { id: string }): Promise<Models.NumberRange>;
    /**
     * One counter with its whole configuration: the prefix and suffix around the number, how wide it is padded, how far each draw moves it, where it currently stands, and the position_step new order lines are numbered in. Reach for it when you hold the id — from the list, or from what a create answered — and want the row as it stands now. Reading does not draw a number and does not move `counter`; the id is the range's uuid, not its `code`, and a code is turned into a range through GET /orders/number-ranges?code=order.
     *
     * @param {string} id - The number range id (uuid).
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesGet(id: string): Promise<Models.NumberRange>;
    ordersNumberRangesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.NumberRange> {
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

        const apiPath = '/v1/orders/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Change the format or the state of an existing counter: a new prefix or suffix, a wider padding, a different step, a different position_step for new order lines — or `counter` itself, which is state rather than configuration. Everything takes effect on the NEXT draw only: nothing that was already numbered is renumbered, so widening the padding leaves ORD-000123 and starts writing ORD-0000124. Moving `counter` forward skips numbers; moving it BACK is refused (422 counter_rewind), because it would hand out numbers orders already carry — resending the counter the range already has is fine, only a change is checked. Renaming `code` to one another range of this tenant already holds is a 409. updated_at is stamped by the server: any updated_at in the body is dropped, an older one from an edit form included, so the edit is saved. A created_at other than the stored one is 400 server_owned_field; one repeated as stored is dropped.
     *
     * @param {string} params.id - The number range id (uuid).
     * @param {boolean} params.active - Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off. Defaults to true.
     * @param {string} params.channelId - The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {string} params.code - Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {number} params.counter - The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409). Defaults to 0, so the first number drawn is step.
     * @param {Record<string, string>} params.labels - The name per locale, keyed by locale code. Falls back to `title` for a locale that is missing. The standard ranges carry de and en; a standard range created before names existed is given them by the next seed or draw, and a name that is already there is never overwritten.
     * @param {object} params.metadata - Free-form data for the caller. This app stores it and returns it, and reads nothing out of it.
     * @param {number} params.padding - How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn. Defaults to 6.
     * @param {number} params.positionStep - The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only. Defaults to 10.
     * @param {string} params.prefix - Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default. Defaults to ''.
     * @param {number} params.step - How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice. Defaults to 1.
     * @param {string} params.suffix - Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use. Defaults to ''.
     * @param {string} params.title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     */
    ordersNumberRangesUpdate(params: { id: string, active?: boolean, channelId?: string, code?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string }): Promise<Models.NumberRange>;
    /**
     * Change the format or the state of an existing counter: a new prefix or suffix, a wider padding, a different step, a different position_step for new order lines — or `counter` itself, which is state rather than configuration. Everything takes effect on the NEXT draw only: nothing that was already numbered is renumbered, so widening the padding leaves ORD-000123 and starts writing ORD-0000124. Moving `counter` forward skips numbers; moving it BACK is refused (422 counter_rewind), because it would hand out numbers orders already carry — resending the counter the range already has is fine, only a change is checked. Renaming `code` to one another range of this tenant already holds is a 409. updated_at is stamped by the server: any updated_at in the body is dropped, an older one from an edit form included, so the edit is saved. A created_at other than the stored one is 400 server_owned_field; one repeated as stored is dropped.
     *
     * @param {string} id - The number range id (uuid).
     * @param {boolean} active - Whether numbers may be drawn from this range. True by default. A draw that would use an inactive range is refused with 422 'number_range_inactive' rather than falling back to another range; numbers already issued stay as they are, and seeding the standard ranges never re-activates one a merchant switched off. Defaults to true.
     * @param {string} channelId - The sales channel this range was created for, as a label. It does NOT select the range: a draw finds the range by `code` alone, and the unique index (tenant, code) means one code is one range per tenant — so an order on another channel draws from the same range this one names. Null on the three seeded ranges, which is every tenant-wide range.
     * @param {string} code - Which counter this is, in the app's own words: 'order' numbers orders, 'delivery' numbers delivery notes, 'return' numbers returns. Unique per tenant, and the value the order_number_range_code / delivery_number_range_code / return_number_range_code settings point at — a setting naming a code no range carries is the 422 'number_range_missing'.
     * @param {number} counter - The last number DRAWN — state, not configuration. The next draw is counter + step and writes the new value back, so moving this forward skips numbers and moving it back re-issues them (and the unique index then answers 409). Defaults to 0, so the first number drawn is step.
     * @param {Record<string, string>} labels - The name per locale, keyed by locale code. Falls back to `title` for a locale that is missing. The standard ranges carry de and en; a standard range created before names existed is given them by the next seed or draw, and a name that is already there is never overwritten.
     * @param {object} metadata - Free-form data for the caller. This app stores it and returns it, and reads nothing out of it.
     * @param {number} padding - How wide the counter is written, zero-padded: 6 makes 123 into 000123. 0 writes the bare number. Widening it later does not renumber what was already drawn. Defaults to 6.
     * @param {number} positionStep - The gap between the position numbers of a new order: 10 numbers the lines 10, 20, 30 — room to slot a line in between later without renumbering the rest. Read from the ORDER range only. Defaults to 10.
     * @param {string} prefix - Literal text in front of the counter: 'ORD-' turns counter 123 into ORD-000123. Empty by default. Defaults to ''.
     * @param {number} step - How far the counter moves per draw. 1 is consecutive numbering; a larger step is what a merchant chooses who does not want their order volume readable off an invoice. Defaults to 1.
     * @param {string} suffix - Literal text after the counter — a market or year marker on merchants who number that way. Empty by default, which is what most of them use. Defaults to ''.
     * @param {string} title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The three standard ranges are named 'Order numbers', 'Delivery note numbers' and 'Return numbers'; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersNumberRangesUpdate(id: string, active?: boolean, channelId?: string, code?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string): Promise<Models.NumberRange>;
    ordersNumberRangesUpdate(
        paramsOrFirst: { id: string, active?: boolean, channelId?: string, code?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (string)?, (number)?, (Record<string, string>)?, (object)?, (number)?, (number)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.NumberRange> {
        let params: { id: string, active?: boolean, channelId?: string, code?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, channelId?: string, code?: string, counter?: number, labels?: Record<string, string>, metadata?: object, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                channelId: rest[1] as string,
                code: rest[2] as string,
                counter: rest[3] as number,
                labels: rest[4] as Record<string, string>,
                metadata: rest[5] as object,
                padding: rest[6] as number,
                positionStep: rest[7] as number,
                prefix: rest[8] as string,
                step: rest[9] as number,
                suffix: rest[10] as string,
                title: rest[11] as string,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const channelId = params.channelId;
        const code = params.code;
        const counter = params.counter;
        const labels = params.labels;
        const metadata = params.metadata;
        const padding = params.padding;
        const positionStep = params.positionStep;
        const prefix = params.prefix;
        const step = params.step;
        const suffix = params.suffix;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof counter !== 'undefined') {
            apiPayload['counter'] = counter;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof padding !== 'undefined') {
            apiPayload['padding'] = padding;
        }
        if (typeof positionStep !== 'undefined') {
            apiPayload['position_step'] = positionStep;
        }
        if (typeof prefix !== 'undefined') {
            apiPayload['prefix'] = prefix;
        }
        if (typeof step !== 'undefined') {
            apiPayload['step'] = step;
        }
        if (typeof suffix !== 'undefined') {
            apiPayload['suffix'] = suffix;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The way an order comes into existence — the call a checkout, a punch-out or an ERP import makes once the basket is final. The body is a SNAPSHOT: items with their product copies, plus the buyer, the addresses and the payment and shipping choices frozen as they were at this moment, so the order stays readable when the catalogue or the customer changes underneath it. The app draws the order number from the tenant's order range, numbers the positions, computes subtotal, tax and grand_total from the lines, and writes the order.placed event that carries the order onto the bus. It does not reserve stock, take payment or talk to an ERP: those are separate capabilities, and this route's job ends when the event is on the bus. Two things can turn a placement into a REQUEST awaiting approval, and both still answer 201 — with status='pending' and no placed_at: a principal holding only revenexx.orders.request, and an order worth more than the tenant's require_approval_above_value (a principal holding revenexx.orders.approve is exempt from the threshold). The order.requested event says which, in 'approval_reason'. The currency defaults to the market's default_currency setting and the position cap is the tenant's max_items_per_order. PRICES ARE THE CALLER'S: this app reads no price list, so the unit price, the tax rate, the shipping charge and the promotions a caller evaluated are taken as sent — refused only when they cannot be money (a negative price or shipping charge, a tax rate outside 0–100). Totals, tax amounts and the discount split are computed here.
     *
     * @param {Models.OrderItemCreateRequest[]} params.items - The order positions — at least one, and at most the tenant's max_items_per_order (500 out of the box; a longer list is a 400 naming the limit).
     * @param {object} params.attribution - Where the order came from, as the cart carried it (see the column). Checked like the cart checks it: an unknown key or a malformed value is a 400 naming the field (`unknown_attribution_field`, `invalid_attribution`). The storefront sends the attribution of the cart it converts; omitted or null places the order without one.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} params.billingAddress - The invoice address, FROZEN at place-time with `formatted`, the lines it prints as, and the `source_address_id` the caller copied it from. Held to the platform address type on every write (400 naming the field otherwise); the old flat shape (street, zip, city, country) and the storefront's camelCase one are accepted and stored as the type. A read also answers the old flat keys beside the type, derived and never stored, until every client has moved. Changing the customer's address afterwards does not change what this order was billed to.
     * @param {{ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }} params.buyer - The ordering party as it was at place-time, FROZEN: a copy, not a reference, so the order still reads correctly after the customer record is renamed, merged or deleted. The caller decides what goes in; this app stores it and reads nothing out of it.
     * @param {string} params.cartId - The cart this order was placed from, when a storefront handed one over. A reference across an app boundary (the carts app), not a foreign key — nothing here checks that it resolves. Null for an order an integration or an operator created. The carts.order hand-over sets it.
     * @param {string} params.channelId - The sales channel the order arrived through — webshop, app, phone desk, EDI. Null when the caller named none.
     * @param {string} params.contactId - The PERSON who ordered — a contact in the customers app. Resolved from the acting principal whenever the caller carries one, and a body value that disagrees is refused rather than silently overridden. Null for a guest checkout. Ignored when the caller carries a principal — the RESOLVED contact wins, and a body value that disagrees is a 400 rather than a silent override.
     * @param {string} params.currency - ISO 4217 code of EVERY amount on this order. Frozen at place-time from the market's default_currency unless the caller named one. Nothing on this order is ever converted, and the approval threshold is read in this currency — which is why the threshold is a per-market setting. Defaults to the market's default_currency setting.
     * @param {string} params.customerOrderNumber - The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {Models.OrderDiscountInput[]} params.discounts - What the promotions did to this order, step by step — the caller's evaluation, frozen onto it. At most 200 entries. Omitted or null places the order undiscounted.
     * @param {string} params.externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. Sending it a second time is a 409, not a second order: the key is unique per tenant, which is what makes a retried import safe to run. Recover by reading the order back with GET /orders?external_id=… and correcting that one.
     * @param {object} params.externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {number} params.grandTotal - Optional, and CHECKED rather than used: the order always computes its own total from the positions, the shipping cost and the tax. Under on_unorderable_position = drop it is the total of the positions that remain. Send it as a checksum on that arithmetic — if it agrees the order is placed, and if it disagrees the call is refused with 400 naming both numbers, yours and the computed one. The comparison is at 2 decimal places (this app stores 4, ERPs work to 2, so a difference below a cent is agreement). It is never taken as the order value: the approval threshold and the revenue rollup read the computed number, which is why a total that disagrees is an error rather than an override.
     * @param {object} params.metadata - Free-form data belonging to the INTEGRATION side — an ERP's own bookkeeping about this order. Stored and returned untouched; nothing here reads it.
     * @param {string} params.organizationId - The COMPANY the order is booked on — an organization in the customers app, and the B2B half of who ordered. This is what orders.reports.customer-rollup aggregates by and what makes an order visible to a buyer's colleagues. Null on a private or guest order, which the rollup counts separately because it cannot attribute it. A principal's own organization wins over this when it has one.
     * @param {{ method?: string; payment_id?: string; status?: string }} params.payment - The payment arrangement as it was chosen, FROZEN. This app reads exactly two keys and stores the rest untouched: 'status' seeds payment_status at place-time when it names one of the permitted values (anything else is ignored and the order starts 'open'; a buyer's own call may only send 'open'), and 'payment_id' is merged in by POST /orders/{id}/payment-status. The method itself, its provider fields and any redirect state belong to the payments app.
     * @param {string} params.placedByRep - The code of the sales rep this order is placed for, sent by an app that places for a rep — procurement, after a rep checked out in the rep portal. Not accepted on a buyer's call (400 `placed_by_rep_not_accepted`): there the gateway names the rep who opened a handed-over session, and the order takes it from there. The name and the ERP number are read from sales-reps; a rep that cannot be read leaves the order with the code alone. 1 to 100 printable characters (400 `invalid_placed_by_rep`).
     * @param {string} params.requestedDeliveryDate - The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped. 'YYYY-MM-DD'. A value that is not a day that exists is a 400. Omit it and `user_data.requested_date` is taken instead, which is where a caller written before this field existed puts it — send the field and that copy is ignored.
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the order goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Anything that is not a country's code is a 400.
     * @param {{ method?: string; price?: number; tax_rate?: number }} params.shipping - The shipping arrangement as it was chosen, FROZEN. Two keys are READ at place-time and feed the totals: 'price' becomes shipping_total (the shipping_total field is only the fallback when this is absent) and 'tax_rate' is what shipping is taxed at, because shipping is a Nebenleistung and is taxed too. Everything else — the carrier product, the delivery window, the pickup point — is stored untouched and belongs to the shipping app.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} params.shippingAddress - The delivery address, FROZEN at place-time with `formatted` — the lines on the label of every shipment of this order — and held to the platform address type like the billing address. Null on an order that is never delivered (a service, a digital item, a collection).
     * @param {number} params.shippingTotal - NET shipping cost, taken from shipping.price or, when the snapshot carries no price, from the request's shipping_total. In `currency`. This is the price BEFORE any promotion reduced it; the reduction is a row in the discount components. Only read when the shipping snapshot carries no 'price'. Below zero is a 400, and so is a 'shipping.price' below zero or a 'shipping.tax_rate' outside 0–100.
     * @param {object} params.sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} params.sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns.
     * @param {object} params.userData - Free-form data belonging to the ORDERING side — carried through from the storefront or the cart and handed back untouched. One of the few fields PUT /orders/{id} may still change. One key of it is read: `requested_date`, which is where the wanted delivery date was collected before it had a column, and which is taken as the date only when `requested_delivery_date` names none. The blob itself is never rewritten by that reading.
     * @param {Models.OrderSurchargeInput[]} params.surcharges - What the promotions ADDED to this order, one entry per surcharge, each with its own tax rate (RAD-706). Added to tax_total and grand_total and kept as surcharge_total; never part of subtotal or discount_total. At most 200 entries. Omitted or null places the order with none, every total exactly as before.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {Models.OrderChargeInput[]} params.charges - What installed apps charged for this purchase, one entry per charge and tax rate, as the cart stored them (RAD-717). Booked ones are added to tax_total and grand_total and kept as charge_total; the rest are stated as charge_shown_total and part of no total. Every one is stored as a step, so the order snapshot an ERP export reads carries each charge and whether the ERP calculates it. At most 500 entries. Omitted or null places the order with none, every total exactly as before.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderPlaced>}
     */
    ordersPlace(params: { items: Models.OrderItemCreateRequest[], attribution?: object, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discounts?: Models.OrderDiscountInput[], externalId?: string, externalRefs?: object, grandTotal?: number, metadata?: object, organizationId?: string, payment?: { method?: string; payment_id?: string; status?: string }, placedByRep?: string, requestedDeliveryDate?: string, senderCountry?: string, shipping?: { method?: string; price?: number; tax_rate?: number }, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, userData?: object, surcharges?: Models.OrderSurchargeInput[], idempotencyKey?: string, charges?: Models.OrderChargeInput[] }): Promise<Models.OrderPlaced>;
    /**
     * The way an order comes into existence — the call a checkout, a punch-out or an ERP import makes once the basket is final. The body is a SNAPSHOT: items with their product copies, plus the buyer, the addresses and the payment and shipping choices frozen as they were at this moment, so the order stays readable when the catalogue or the customer changes underneath it. The app draws the order number from the tenant's order range, numbers the positions, computes subtotal, tax and grand_total from the lines, and writes the order.placed event that carries the order onto the bus. It does not reserve stock, take payment or talk to an ERP: those are separate capabilities, and this route's job ends when the event is on the bus. Two things can turn a placement into a REQUEST awaiting approval, and both still answer 201 — with status='pending' and no placed_at: a principal holding only revenexx.orders.request, and an order worth more than the tenant's require_approval_above_value (a principal holding revenexx.orders.approve is exempt from the threshold). The order.requested event says which, in 'approval_reason'. The currency defaults to the market's default_currency setting and the position cap is the tenant's max_items_per_order. PRICES ARE THE CALLER'S: this app reads no price list, so the unit price, the tax rate, the shipping charge and the promotions a caller evaluated are taken as sent — refused only when they cannot be money (a negative price or shipping charge, a tax rate outside 0–100). Totals, tax amounts and the discount split are computed here.
     *
     * @param {Models.OrderItemCreateRequest[]} items - The order positions — at least one, and at most the tenant's max_items_per_order (500 out of the box; a longer list is a 400 naming the limit).
     * @param {object} attribution - Where the order came from, as the cart carried it (see the column). Checked like the cart checks it: an unknown key or a malformed value is a 400 naming the field (`unknown_attribution_field`, `invalid_attribution`). The storefront sends the attribution of the cart it converts; omitted or null places the order without one.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} billingAddress - The invoice address, FROZEN at place-time with `formatted`, the lines it prints as, and the `source_address_id` the caller copied it from. Held to the platform address type on every write (400 naming the field otherwise); the old flat shape (street, zip, city, country) and the storefront's camelCase one are accepted and stored as the type. A read also answers the old flat keys beside the type, derived and never stored, until every client has moved. Changing the customer's address afterwards does not change what this order was billed to.
     * @param {{ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }} buyer - The ordering party as it was at place-time, FROZEN: a copy, not a reference, so the order still reads correctly after the customer record is renamed, merged or deleted. The caller decides what goes in; this app stores it and reads nothing out of it.
     * @param {string} cartId - The cart this order was placed from, when a storefront handed one over. A reference across an app boundary (the carts app), not a foreign key — nothing here checks that it resolves. Null for an order an integration or an operator created. The carts.order hand-over sets it.
     * @param {string} channelId - The sales channel the order arrived through — webshop, app, phone desk, EDI. Null when the caller named none.
     * @param {string} contactId - The PERSON who ordered — a contact in the customers app. Resolved from the acting principal whenever the caller carries one, and a body value that disagrees is refused rather than silently overridden. Null for a guest checkout. Ignored when the caller carries a principal — the RESOLVED contact wins, and a body value that disagrees is a 400 rather than a silent override.
     * @param {string} currency - ISO 4217 code of EVERY amount on this order. Frozen at place-time from the market's default_currency unless the caller named one. Nothing on this order is ever converted, and the approval threshold is read in this currency — which is why the threshold is a per-market setting. Defaults to the market's default_currency setting.
     * @param {string} customerOrderNumber - The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {Models.OrderDiscountInput[]} discounts - What the promotions did to this order, step by step — the caller's evaluation, frozen onto it. At most 200 entries. Omitted or null places the order undiscounted.
     * @param {string} externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. Sending it a second time is a 409, not a second order: the key is unique per tenant, which is what makes a retried import safe to run. Recover by reading the order back with GET /orders?external_id=… and correcting that one.
     * @param {object} externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {number} grandTotal - Optional, and CHECKED rather than used: the order always computes its own total from the positions, the shipping cost and the tax. Under on_unorderable_position = drop it is the total of the positions that remain. Send it as a checksum on that arithmetic — if it agrees the order is placed, and if it disagrees the call is refused with 400 naming both numbers, yours and the computed one. The comparison is at 2 decimal places (this app stores 4, ERPs work to 2, so a difference below a cent is agreement). It is never taken as the order value: the approval threshold and the revenue rollup read the computed number, which is why a total that disagrees is an error rather than an override.
     * @param {object} metadata - Free-form data belonging to the INTEGRATION side — an ERP's own bookkeeping about this order. Stored and returned untouched; nothing here reads it.
     * @param {string} organizationId - The COMPANY the order is booked on — an organization in the customers app, and the B2B half of who ordered. This is what orders.reports.customer-rollup aggregates by and what makes an order visible to a buyer's colleagues. Null on a private or guest order, which the rollup counts separately because it cannot attribute it. A principal's own organization wins over this when it has one.
     * @param {{ method?: string; payment_id?: string; status?: string }} payment - The payment arrangement as it was chosen, FROZEN. This app reads exactly two keys and stores the rest untouched: 'status' seeds payment_status at place-time when it names one of the permitted values (anything else is ignored and the order starts 'open'; a buyer's own call may only send 'open'), and 'payment_id' is merged in by POST /orders/{id}/payment-status. The method itself, its provider fields and any redirect state belong to the payments app.
     * @param {string} placedByRep - The code of the sales rep this order is placed for, sent by an app that places for a rep — procurement, after a rep checked out in the rep portal. Not accepted on a buyer's call (400 `placed_by_rep_not_accepted`): there the gateway names the rep who opened a handed-over session, and the order takes it from there. The name and the ERP number are read from sales-reps; a rep that cannot be read leaves the order with the code alone. 1 to 100 printable characters (400 `invalid_placed_by_rep`).
     * @param {string} requestedDeliveryDate - The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped. 'YYYY-MM-DD'. A value that is not a day that exists is a 400. Omit it and `user_data.requested_date` is taken instead, which is where a caller written before this field existed puts it — send the field and that copy is ignored.
     * @param {string} senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the order goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Anything that is not a country's code is a 400.
     * @param {{ method?: string; price?: number; tax_rate?: number }} shipping - The shipping arrangement as it was chosen, FROZEN. Two keys are READ at place-time and feed the totals: 'price' becomes shipping_total (the shipping_total field is only the fallback when this is absent) and 'tax_rate' is what shipping is taxed at, because shipping is a Nebenleistung and is taxed too. Everything else — the carrier product, the delivery window, the pickup point — is stored untouched and belongs to the shipping app.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} shippingAddress - The delivery address, FROZEN at place-time with `formatted` — the lines on the label of every shipment of this order — and held to the platform address type like the billing address. Null on an order that is never delivered (a service, a digital item, a collection).
     * @param {number} shippingTotal - NET shipping cost, taken from shipping.price or, when the snapshot carries no price, from the request's shipping_total. In `currency`. This is the price BEFORE any promotion reduced it; the reduction is a row in the discount components. Only read when the shipping snapshot carries no 'price'. Below zero is a 400, and so is a 'shipping.price' below zero or a 'shipping.tax_rate' outside 0–100.
     * @param {object} sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns.
     * @param {object} userData - Free-form data belonging to the ORDERING side — carried through from the storefront or the cart and handed back untouched. One of the few fields PUT /orders/{id} may still change. One key of it is read: `requested_date`, which is where the wanted delivery date was collected before it had a column, and which is taken as the date only when `requested_delivery_date` names none. The blob itself is never rewritten by that reading.
     * @param {Models.OrderSurchargeInput[]} surcharges - What the promotions ADDED to this order, one entry per surcharge, each with its own tax rate (RAD-706). Added to tax_total and grand_total and kept as surcharge_total; never part of subtotal or discount_total. At most 200 entries. Omitted or null places the order with none, every total exactly as before.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {Models.OrderChargeInput[]} charges - What installed apps charged for this purchase, one entry per charge and tax rate, as the cart stored them (RAD-717). Booked ones are added to tax_total and grand_total and kept as charge_total; the rest are stated as charge_shown_total and part of no total. Every one is stored as a step, so the order snapshot an ERP export reads carries each charge and whether the ERP calculates it. At most 500 entries. Omitted or null places the order with none, every total exactly as before.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderPlaced>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersPlace(items: Models.OrderItemCreateRequest[], attribution?: object, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discounts?: Models.OrderDiscountInput[], externalId?: string, externalRefs?: object, grandTotal?: number, metadata?: object, organizationId?: string, payment?: { method?: string; payment_id?: string; status?: string }, placedByRep?: string, requestedDeliveryDate?: string, senderCountry?: string, shipping?: { method?: string; price?: number; tax_rate?: number }, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, userData?: object, surcharges?: Models.OrderSurchargeInput[], idempotencyKey?: string, charges?: Models.OrderChargeInput[]): Promise<Models.OrderPlaced>;
    ordersPlace(
        paramsOrFirst: { items: Models.OrderItemCreateRequest[], attribution?: object, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discounts?: Models.OrderDiscountInput[], externalId?: string, externalRefs?: object, grandTotal?: number, metadata?: object, organizationId?: string, payment?: { method?: string; payment_id?: string; status?: string }, placedByRep?: string, requestedDeliveryDate?: string, senderCountry?: string, shipping?: { method?: string; price?: number; tax_rate?: number }, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, userData?: object, surcharges?: Models.OrderSurchargeInput[], idempotencyKey?: string, charges?: Models.OrderChargeInput[] } | Models.OrderItemCreateRequest[],
        ...rest: [(object)?, ({ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null })?, ({ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string })?, (string)?, (string)?, (string)?, (string)?, (string)?, (Models.OrderDiscountInput[])?, (string)?, (object)?, (number)?, (object)?, (string)?, ({ method?: string; payment_id?: string; status?: string })?, (string)?, (string)?, (string)?, ({ method?: string; price?: number; tax_rate?: number })?, ({ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null })?, (number)?, (object)?, (string)?, (object)?, (Models.OrderSurchargeInput[])?, (string)?, (Models.OrderChargeInput[])?]    
    ): Promise<Models.OrderPlaced> {
        let params: { items: Models.OrderItemCreateRequest[], attribution?: object, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discounts?: Models.OrderDiscountInput[], externalId?: string, externalRefs?: object, grandTotal?: number, metadata?: object, organizationId?: string, payment?: { method?: string; payment_id?: string; status?: string }, placedByRep?: string, requestedDeliveryDate?: string, senderCountry?: string, shipping?: { method?: string; price?: number; tax_rate?: number }, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, userData?: object, surcharges?: Models.OrderSurchargeInput[], idempotencyKey?: string, charges?: Models.OrderChargeInput[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('items' in paramsOrFirst || 'attribution' in paramsOrFirst || 'billingAddress' in paramsOrFirst || 'buyer' in paramsOrFirst || 'cartId' in paramsOrFirst || 'channelId' in paramsOrFirst || 'contactId' in paramsOrFirst || 'currency' in paramsOrFirst || 'customerOrderNumber' in paramsOrFirst || 'discounts' in paramsOrFirst || 'externalId' in paramsOrFirst || 'externalRefs' in paramsOrFirst || 'grandTotal' in paramsOrFirst || 'metadata' in paramsOrFirst || 'organizationId' in paramsOrFirst || 'payment' in paramsOrFirst || 'placedByRep' in paramsOrFirst || 'requestedDeliveryDate' in paramsOrFirst || 'senderCountry' in paramsOrFirst || 'shipping' in paramsOrFirst || 'shippingAddress' in paramsOrFirst || 'shippingTotal' in paramsOrFirst || 'sourceData' in paramsOrFirst || 'sourceSyncedAt' in paramsOrFirst || 'userData' in paramsOrFirst || 'surcharges' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst || 'charges' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { items: Models.OrderItemCreateRequest[], attribution?: object, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discounts?: Models.OrderDiscountInput[], externalId?: string, externalRefs?: object, grandTotal?: number, metadata?: object, organizationId?: string, payment?: { method?: string; payment_id?: string; status?: string }, placedByRep?: string, requestedDeliveryDate?: string, senderCountry?: string, shipping?: { method?: string; price?: number; tax_rate?: number }, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, userData?: object, surcharges?: Models.OrderSurchargeInput[], idempotencyKey?: string, charges?: Models.OrderChargeInput[] };
        } else {
            params = {
                items: paramsOrFirst as Models.OrderItemCreateRequest[],
                attribution: rest[0] as object,
                billingAddress: rest[1] as { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null },
                buyer: rest[2] as { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string },
                cartId: rest[3] as string,
                channelId: rest[4] as string,
                contactId: rest[5] as string,
                currency: rest[6] as string,
                customerOrderNumber: rest[7] as string,
                discounts: rest[8] as Models.OrderDiscountInput[],
                externalId: rest[9] as string,
                externalRefs: rest[10] as object,
                grandTotal: rest[11] as number,
                metadata: rest[12] as object,
                organizationId: rest[13] as string,
                payment: rest[14] as { method?: string; payment_id?: string; status?: string },
                placedByRep: rest[15] as string,
                requestedDeliveryDate: rest[16] as string,
                senderCountry: rest[17] as string,
                shipping: rest[18] as { method?: string; price?: number; tax_rate?: number },
                shippingAddress: rest[19] as { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null },
                shippingTotal: rest[20] as number,
                sourceData: rest[21] as object,
                sourceSyncedAt: rest[22] as string,
                userData: rest[23] as object,
                surcharges: rest[24] as Models.OrderSurchargeInput[],
                idempotencyKey: rest[25] as string,
                charges: rest[26] as Models.OrderChargeInput[]            
            };
        }
        
        const items = params.items;
        const attribution = params.attribution;
        const billingAddress = params.billingAddress;
        const buyer = params.buyer;
        const cartId = params.cartId;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const customerOrderNumber = params.customerOrderNumber;
        const discounts = params.discounts;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const grandTotal = params.grandTotal;
        const metadata = params.metadata;
        const organizationId = params.organizationId;
        const payment = params.payment;
        const placedByRep = params.placedByRep;
        const requestedDeliveryDate = params.requestedDeliveryDate;
        const senderCountry = params.senderCountry;
        const shipping = params.shipping;
        const shippingAddress = params.shippingAddress;
        const shippingTotal = params.shippingTotal;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const userData = params.userData;
        const surcharges = params.surcharges;
        const idempotencyKey = params.idempotencyKey;
        const charges = params.charges;

        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/orders/place';
        const apiPayload: Payload = {};
        if (typeof attribution !== 'undefined') {
            apiPayload['attribution'] = attribution;
        }
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = Client.toWireKeys(billingAddress, {"addressLine1":{"wire":"address_line1","children":null},"addressLine2":{"wire":"address_line2","children":null},"addressLine3":{"wire":"address_line3","children":null},"administrativeAreaCode":{"wire":"administrative_area_code","children":null},"administrativeAreaName":{"wire":"administrative_area_name","children":null},"careOf":{"wire":"care_of","children":null},"countryCode":{"wire":"country_code","children":null},"deliveryPointId":{"wire":"delivery_point_id","children":null},"deliveryPointType":{"wire":"delivery_point_type","children":null},"dependentLocality":{"wire":"dependent_locality","children":null},"houseNumber":{"wire":"house_number","children":null},"houseNumberAddition":{"wire":"house_number_addition","children":null},"languageCode":{"wire":"language_code","children":null},"organizationName":{"wire":"organization_name","children":null},"postalCode":{"wire":"postal_code","children":null},"recipientName":{"wire":"recipient_name","children":null},"sortingCode":{"wire":"sorting_code","children":null},"sourceAddressId":{"wire":"source_address_id","children":null},"streetName":{"wire":"street_name","children":null},"validatedAt":{"wire":"validated_at","children":null},"validationSource":{"wire":"validation_source","children":null},"validationStatus":{"wire":"validation_status","children":null}});
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = Client.toWireKeys(buyer, {"contactId":{"wire":"contact_id","children":null},"customerNumber":{"wire":"customer_number","children":null},"organizationId":{"wire":"organization_id","children":null}});
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof charges !== 'undefined') {
            apiPayload['charges'] = Client.toWireKeys(charges, {"erpCalculates":{"wire":"erp_calculates","children":null},"linePosition":{"wire":"line_position","children":null},"taxRate":{"wire":"tax_rate","children":null},"unitAmount":{"wire":"unit_amount","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof discounts !== 'undefined') {
            apiPayload['discounts'] = Client.toWireKeys(discounts, {"appliesTo":{"wire":"applies_to","children":null},"effectKind":{"wire":"effect_kind","children":null},"linePosition":{"wire":"line_position","children":null},"promotionId":{"wire":"promotion_id","children":null},"promotionName":{"wire":"promotion_name","children":null},"valueType":{"wire":"value_type","children":null},"voucherCode":{"wire":"voucher_code","children":null}});
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof grandTotal !== 'undefined') {
            apiPayload['grand_total'] = grandTotal;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"compareReason":{"wire":"compare_reason","children":null},"compareUnitPrice":{"wire":"compare_unit_price","children":null},"costCenter":{"wire":"cost_center","children":null},"externalId":{"wire":"external_id","children":null},"externalRefs":{"wire":"external_refs","children":null},"positionText":{"wire":"position_text","children":null},"productId":{"wire":"product_id","children":null},"requestedDeliveryDate":{"wire":"requested_delivery_date","children":null},"sourceData":{"wire":"source_data","children":null},"sourceSyncedAt":{"wire":"source_synced_at","children":null},"taxAmount":{"wire":"tax_amount","children":null},"taxRate":{"wire":"tax_rate","children":null},"unitPrice":{"wire":"unit_price","children":null},"userData":{"wire":"user_data","children":null}});
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payment !== 'undefined') {
            apiPayload['payment'] = Client.toWireKeys(payment, {"paymentId":{"wire":"payment_id","children":null}});
        }
        if (typeof placedByRep !== 'undefined') {
            apiPayload['placed_by_rep'] = placedByRep;
        }
        if (typeof requestedDeliveryDate !== 'undefined') {
            apiPayload['requested_delivery_date'] = requestedDeliveryDate;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shipping !== 'undefined') {
            apiPayload['shipping'] = Client.toWireKeys(shipping, {"taxRate":{"wire":"tax_rate","children":null}});
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = Client.toWireKeys(shippingAddress, {"addressLine1":{"wire":"address_line1","children":null},"addressLine2":{"wire":"address_line2","children":null},"addressLine3":{"wire":"address_line3","children":null},"administrativeAreaCode":{"wire":"administrative_area_code","children":null},"administrativeAreaName":{"wire":"administrative_area_name","children":null},"careOf":{"wire":"care_of","children":null},"countryCode":{"wire":"country_code","children":null},"deliveryPointId":{"wire":"delivery_point_id","children":null},"deliveryPointType":{"wire":"delivery_point_type","children":null},"dependentLocality":{"wire":"dependent_locality","children":null},"houseNumber":{"wire":"house_number","children":null},"houseNumberAddition":{"wire":"house_number_addition","children":null},"languageCode":{"wire":"language_code","children":null},"organizationName":{"wire":"organization_name","children":null},"postalCode":{"wire":"postal_code","children":null},"recipientName":{"wire":"recipient_name","children":null},"sortingCode":{"wire":"sorting_code","children":null},"sourceAddressId":{"wire":"source_address_id","children":null},"streetName":{"wire":"street_name","children":null},"validatedAt":{"wire":"validated_at","children":null},"validationSource":{"wire":"validation_source","children":null},"validationStatus":{"wire":"validation_status","children":null}});
        }
        if (typeof shippingTotal !== 'undefined') {
            apiPayload['shipping_total'] = shippingTotal;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof surcharges !== 'undefined') {
            apiPayload['surcharges'] = Client.toWireKeys(surcharges, {"promotionId":{"wire":"promotion_id","children":null},"promotionName":{"wire":"promotion_name","children":null},"taxRate":{"wire":"tax_rate","children":null},"valueType":{"wire":"value_type","children":null},"voucherCode":{"wire":"voucher_code","children":null}});
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What each company has bought, as numbers another app can keep: order count, lifetime revenue, first and last order date, and the same count and revenue over the last 30, 90 and 365 days. This is what a customer segment like "bought for more than 100k last year" is built on, and the customers app materialises it into a local projection its segment rules query. It answers about ORGANIZATIONS — a private or guest order carries none and is counted in orders_without_organization rather than attributed to anybody — unless the caller names contact_ids, which answers the same figures per private buyer over their orders without an organization (a guest order without a contact stays unattributed). It converts nothing, so an organization that ordered in two currencies gets both listed and one summed number to read with care. Revenue lives in orders, customer segments live in the customers app, and the two may not join (ADR-0055: no cross-app FK, grant or view). This capability is the hand-over. Every number is additive (count/sum/min/max) so partial answers merge; the average order value is deliberately not returned — it is revenue_total / order_count over the merged parts. Windows are anchored at as_of, which is echoed back so a loop measures one consistent picture.
     *
     * @param {string} params.asOf - Anchor for the rolling windows (default now). Pin it and send it back on every call of a loop, otherwise the windows drift by the duration of the loop.
     * @param {string[]} params.contactIds - Roll up the private orders of exactly these people: their orders that carry no organization_id. An order booked on a company stays that company's and is not counted here. The rows come back in `contacts`, keyed by contact_id, and `items` is empty. At most 200, and never together with organization_ids (400). Paged and resumed with `cursor` like the other forms.
     * @param {string} params.cursor - Continue an unfinished scan: the exact value the previous call returned, which is the id of the last order it read. Do not construct one — it is a resume point, not an offset. Omit it on the first call. It is honoured in BOTH call shapes, organization_ids included: send the whole batch again alongside it whenever `done` came back false, or the part of the batch after the cursor is simply never read.
     * @param {string[]} params.organizationIds - Roll up exactly these organizations and no others — at most 200, because the ids travel to the data plane as one in.() filter. Naming them does NOT make the answer complete by itself: the scan is the same paged, time-budgeted loop either way, so a batch with more orders than one page can still stop early with `done: false` and a cursor. Small batches finish in one call, which is the normal case, but check `done` rather than assume it. Omitted = scan every order and answer for every organization that appears on one.
     * @param {OrderStatus[]} params.statuses - Which lifecycle statuses count as revenue. Defaults to placed, in_fulfillment and completed: a pending order was never placed, and a cancelled one is not revenue. Widening this is how a merchant who books on approval gets their own definition of the same numbers.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderCustomerRollupResponse>}
     */
    ordersReportsCustomerRollup(params?: { asOf?: string, contactIds?: string[], cursor?: string, organizationIds?: string[], statuses?: OrderStatus[], idempotencyKey?: string }): Promise<Models.OrderCustomerRollupResponse>;
    /**
     * What each company has bought, as numbers another app can keep: order count, lifetime revenue, first and last order date, and the same count and revenue over the last 30, 90 and 365 days. This is what a customer segment like "bought for more than 100k last year" is built on, and the customers app materialises it into a local projection its segment rules query. It answers about ORGANIZATIONS — a private or guest order carries none and is counted in orders_without_organization rather than attributed to anybody — unless the caller names contact_ids, which answers the same figures per private buyer over their orders without an organization (a guest order without a contact stays unattributed). It converts nothing, so an organization that ordered in two currencies gets both listed and one summed number to read with care. Revenue lives in orders, customer segments live in the customers app, and the two may not join (ADR-0055: no cross-app FK, grant or view). This capability is the hand-over. Every number is additive (count/sum/min/max) so partial answers merge; the average order value is deliberately not returned — it is revenue_total / order_count over the merged parts. Windows are anchored at as_of, which is echoed back so a loop measures one consistent picture.
     *
     * @param {string} asOf - Anchor for the rolling windows (default now). Pin it and send it back on every call of a loop, otherwise the windows drift by the duration of the loop.
     * @param {string[]} contactIds - Roll up the private orders of exactly these people: their orders that carry no organization_id. An order booked on a company stays that company's and is not counted here. The rows come back in `contacts`, keyed by contact_id, and `items` is empty. At most 200, and never together with organization_ids (400). Paged and resumed with `cursor` like the other forms.
     * @param {string} cursor - Continue an unfinished scan: the exact value the previous call returned, which is the id of the last order it read. Do not construct one — it is a resume point, not an offset. Omit it on the first call. It is honoured in BOTH call shapes, organization_ids included: send the whole batch again alongside it whenever `done` came back false, or the part of the batch after the cursor is simply never read.
     * @param {string[]} organizationIds - Roll up exactly these organizations and no others — at most 200, because the ids travel to the data plane as one in.() filter. Naming them does NOT make the answer complete by itself: the scan is the same paged, time-budgeted loop either way, so a batch with more orders than one page can still stop early with `done: false` and a cursor. Small batches finish in one call, which is the normal case, but check `done` rather than assume it. Omitted = scan every order and answer for every organization that appears on one.
     * @param {OrderStatus[]} statuses - Which lifecycle statuses count as revenue. Defaults to placed, in_fulfillment and completed: a pending order was never placed, and a cancelled one is not revenue. Widening this is how a merchant who books on approval gets their own definition of the same numbers.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderCustomerRollupResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReportsCustomerRollup(asOf?: string, contactIds?: string[], cursor?: string, organizationIds?: string[], statuses?: OrderStatus[], idempotencyKey?: string): Promise<Models.OrderCustomerRollupResponse>;
    ordersReportsCustomerRollup(
        paramsOrFirst?: { asOf?: string, contactIds?: string[], cursor?: string, organizationIds?: string[], statuses?: OrderStatus[], idempotencyKey?: string } | string,
        ...rest: [(string[])?, (string)?, (string[])?, (OrderStatus[])?, (string)?]    
    ): Promise<Models.OrderCustomerRollupResponse> {
        let params: { asOf?: string, contactIds?: string[], cursor?: string, organizationIds?: string[], statuses?: OrderStatus[], idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { asOf?: string, contactIds?: string[], cursor?: string, organizationIds?: string[], statuses?: OrderStatus[], idempotencyKey?: string };
        } else {
            params = {
                asOf: paramsOrFirst as string,
                contactIds: rest[0] as string[],
                cursor: rest[1] as string,
                organizationIds: rest[2] as string[],
                statuses: rest[3] as OrderStatus[],
                idempotencyKey: rest[4] as string            
            };
        }
        
        const asOf = params.asOf;
        const contactIds = params.contactIds;
        const cursor = params.cursor;
        const organizationIds = params.organizationIds;
        const statuses = params.statuses;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/orders/reports/customer-rollup';
        const apiPayload: Payload = {};
        if (typeof asOf !== 'undefined') {
            apiPayload['as_of'] = asOf;
        }
        if (typeof contactIds !== 'undefined') {
            apiPayload['contact_ids'] = contactIds;
        }
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof organizationIds !== 'undefined') {
            apiPayload['organization_ids'] = organizationIds;
        }
        if (typeof statuses !== 'undefined') {
            apiPayload['statuses'] = statuses;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The reasons a merchant takes goods back under, in their own words and in the order a picker should offer them — what a returns dialog fills its reason select from, and what turns the `reason_code` on a return into a title somebody can read. It is the one vocabulary of this app the MERCHANT keeps rather than the database: why a customer sent something back differs per trade, so it is a table and a merchant gets their own without a release of this app. The set is served whole and seeds itself: a tenant that has never read it is given the nine standard reasons on the way, so this route never answers an empty select. Exactly one row carries `is_default` — the reason a picker preselects, repaired on read if nothing holds it — and it is deliberately 'other' rather than a real reason, because `order_returns.reason_code` is nullable and nothing here falls back to the flag. Every parameter below is an exact match on the column it names, and a key that names no column is 400 unknown_filter; limit, offset and order ('column.asc' | 'column.desc') page and sort it. The jsonb columns `labels` and `descriptions` are not offered, because the data plane answers 400 for anything that is not a whole JSON document. Adding, renaming and retiring a reason has no address here yet.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the reason. The {id} segment of the item route; `code` is what a return stores.
     * @param {string} params.code - Look one reason up by the code a return carries. Exact match, and the way to turn a `reason_code` off a return into the row that titles it. The stable identifier a return carries in `reason_code`, and the one thing about a reason that is not a label: lowercase, starting with a letter, with digits, '-' and '_' after it. It is what a report groups by and what an ERP mapping keys on, so it is fixed once created — the title is what a merchant renames.
     * @param {string} params.title - Filter to rows whose `title` is exactly this value. What an operator reads in the picker, in the tenant's own words. Renaming it rewrites no return, because a return stores the code.
     * @param {string} params.description - Filter to rows whose `description` is exactly this value. One sentence on when to pick this reason, for whoever is choosing between two that sound alike. Null where nobody wrote one.
     * @param {boolean} params.isDefault - Filter to the one reason a picker preselects. Exactly one row of a tenant carries it. Exactly one reason of the tenant carries this: the one a picker preselects. It is NOT a fallback — `order_returns.reason_code` is nullable and a return registered without a code carries none, deliberately, because a default of 'Damaged in transit' would label returns that were never damaged. The seeded flag sits on 'other' for that reason. The set repairs itself on read when no row holds it.
     * @param {OrderVocabularyTone} params.tone - Filter to rows whose `tone` is exactly this value. The semantic badge colour a client renders this reason in — the same five tones every vocabulary of this platform uses. The client owns what each tone looks like.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where the reason sits in the picker, ascending. Ties fall back to whatever the database returns, so a merchant who cares about the order gives every row its own number.
     * @param {boolean} params.isSystem - Filter to rows whose `is_system` is exactly this value. True for a reason the app seeded, and it means only 'we put it there' — not that it is protected. A merchant may rename, re-tone and reorder a seeded reason like any other; nothing here branches on this flag.
     * @param {boolean} params.active - Filter to rows whose `active` is exactly this value. Whether a NEW return may be registered under this reason. True by default. An inactive reason is refused on registration with 409 'return_reason_inactive'; it stays in the set and in every read, so returns that already carry its code keep it and its title still resolves. Seeding never switches a reason back on.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the reason was created — the seed writes the nine standard ones on install.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the reason last changed.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: string; code?: string; created_at?: string; description?: string; id?: string; is_default?: string; is_system?: string; position?: string; title?: string; tone?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturnReason[]; page?: Models.OrderPage }>}
     */
    ordersReturnReasonsList(params?: { id?: string, code?: string, title?: string, description?: string, isDefault?: boolean, tone?: OrderVocabularyTone, position?: number, isSystem?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { active?: string; code?: string; created_at?: string; description?: string; id?: string; is_default?: string; is_system?: string; position?: string; title?: string; tone?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturnReason[]; page?: Models.OrderPage }>;
    /**
     * The reasons a merchant takes goods back under, in their own words and in the order a picker should offer them — what a returns dialog fills its reason select from, and what turns the `reason_code` on a return into a title somebody can read. It is the one vocabulary of this app the MERCHANT keeps rather than the database: why a customer sent something back differs per trade, so it is a table and a merchant gets their own without a release of this app. The set is served whole and seeds itself: a tenant that has never read it is given the nine standard reasons on the way, so this route never answers an empty select. Exactly one row carries `is_default` — the reason a picker preselects, repaired on read if nothing holds it — and it is deliberately 'other' rather than a real reason, because `order_returns.reason_code` is nullable and nothing here falls back to the flag. Every parameter below is an exact match on the column it names, and a key that names no column is 400 unknown_filter; limit, offset and order ('column.asc' | 'column.desc') page and sort it. The jsonb columns `labels` and `descriptions` are not offered, because the data plane answers 400 for anything that is not a whole JSON document. Adding, renaming and retiring a reason has no address here yet.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the reason. The {id} segment of the item route; `code` is what a return stores.
     * @param {string} code - Look one reason up by the code a return carries. Exact match, and the way to turn a `reason_code` off a return into the row that titles it. The stable identifier a return carries in `reason_code`, and the one thing about a reason that is not a label: lowercase, starting with a letter, with digits, '-' and '_' after it. It is what a report groups by and what an ERP mapping keys on, so it is fixed once created — the title is what a merchant renames.
     * @param {string} title - Filter to rows whose `title` is exactly this value. What an operator reads in the picker, in the tenant's own words. Renaming it rewrites no return, because a return stores the code.
     * @param {string} description - Filter to rows whose `description` is exactly this value. One sentence on when to pick this reason, for whoever is choosing between two that sound alike. Null where nobody wrote one.
     * @param {boolean} isDefault - Filter to the one reason a picker preselects. Exactly one row of a tenant carries it. Exactly one reason of the tenant carries this: the one a picker preselects. It is NOT a fallback — `order_returns.reason_code` is nullable and a return registered without a code carries none, deliberately, because a default of 'Damaged in transit' would label returns that were never damaged. The seeded flag sits on 'other' for that reason. The set repairs itself on read when no row holds it.
     * @param {OrderVocabularyTone} tone - Filter to rows whose `tone` is exactly this value. The semantic badge colour a client renders this reason in — the same five tones every vocabulary of this platform uses. The client owns what each tone looks like.
     * @param {number} position - Filter to rows whose `position` is exactly this value. Where the reason sits in the picker, ascending. Ties fall back to whatever the database returns, so a merchant who cares about the order gives every row its own number.
     * @param {boolean} isSystem - Filter to rows whose `is_system` is exactly this value. True for a reason the app seeded, and it means only 'we put it there' — not that it is protected. A merchant may rename, re-tone and reorder a seeded reason like any other; nothing here branches on this flag.
     * @param {boolean} active - Filter to rows whose `active` is exactly this value. Whether a NEW return may be registered under this reason. True by default. An inactive reason is refused on registration with 409 'return_reason_inactive'; it stays in the set and in every read, so returns that already carry its code keep it and its title still resolves. Seeding never switches a reason back on.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the reason was created — the seed writes the nine standard ones on install.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the reason last changed.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { active?: string; code?: string; created_at?: string; description?: string; id?: string; is_default?: string; is_system?: string; position?: string; title?: string; tone?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturnReason[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnReasonsList(id?: string, code?: string, title?: string, description?: string, isDefault?: boolean, tone?: OrderVocabularyTone, position?: number, isSystem?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { active?: string; code?: string; created_at?: string; description?: string; id?: string; is_default?: string; is_system?: string; position?: string; title?: string; tone?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturnReason[]; page?: Models.OrderPage }>;
    ordersReturnReasonsList(
        paramsOrFirst?: { id?: string, code?: string, title?: string, description?: string, isDefault?: boolean, tone?: OrderVocabularyTone, position?: number, isSystem?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?, (OrderVocabularyTone)?, (number)?, (boolean)?, (boolean)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { active?: string; code?: string; created_at?: string; description?: string; id?: string; is_default?: string; is_system?: string; position?: string; title?: string; tone?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturnReason[]; page?: Models.OrderPage }> {
        let params: { id?: string, code?: string, title?: string, description?: string, isDefault?: boolean, tone?: OrderVocabularyTone, position?: number, isSystem?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, code?: string, title?: string, description?: string, isDefault?: boolean, tone?: OrderVocabularyTone, position?: number, isSystem?: boolean, active?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                code: rest[0] as string,
                title: rest[1] as string,
                description: rest[2] as string,
                isDefault: rest[3] as boolean,
                tone: rest[4] as OrderVocabularyTone,
                position: rest[5] as number,
                isSystem: rest[6] as boolean,
                active: rest[7] as boolean,
                createdAt: rest[8] as string,
                updatedAt: rest[9] as string,
                limit: rest[10] as number,
                offset: rest[11] as number,
                order: rest[12] as string            
            };
        }
        
        const id = params.id;
        const code = params.code;
        const title = params.title;
        const description = params.description;
        const isDefault = params.isDefault;
        const tone = params.tone;
        const position = params.position;
        const isSystem = params.isSystem;
        const active = params.active;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/orders/return-reasons';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "title", title);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "is_default", isDefault);
        Client.appendQuery(uri, "tone", tone);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "is_system", isSystem);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * One reason with its code, its title, the labels and descriptions per locale and the badge tone a client renders it in. Reach for it when you hold the id — from the list, or off a Cockpit row. Addressed by uuid and not by code: a `reason_code` read off a return becomes a row through GET /orders/return-reasons?code=… . Unlike the list this route does NOT seed, because an id can only have come from a set that was already read.
     *
     * @param {string} params.id - The return reason id (uuid) — not its code. A code is turned into a row through GET /orders/return-reasons?code=damaged.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnReason>}
     */
    ordersReturnReasonsGet(params: { id: string }): Promise<Models.OrderReturnReason>;
    /**
     * One reason with its code, its title, the labels and descriptions per locale and the badge tone a client renders it in. Reach for it when you hold the id — from the list, or off a Cockpit row. Addressed by uuid and not by code: a `reason_code` read off a return becomes a row through GET /orders/return-reasons?code=… . Unlike the list this route does NOT seed, because an id can only have come from a set that was already read.
     *
     * @param {string} id - The return reason id (uuid) — not its code. A code is turned into a row through GET /orders/return-reasons?code=damaged.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnReason>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnReasonsGet(id: string): Promise<Models.OrderReturnReason>;
    ordersReturnReasonsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrderReturnReason> {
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

        const apiPath = '/v1/orders/return-reasons/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Every return of this tenant, whichever order it belongs to, oldest first — in every state, settled and rejected ones included. The read a nightly sweep makes: settling a return writes the return and the order's positions but never the order row, so an order's `updated_at` does not move and a sweep over orders cannot see it. Ask `?status=completed&completed_at=gte.<last run>&order=completed_at.asc` instead, and each row names its `order_id`, the `positions` that came back, the `resolution`, the `refund_mode` and the `refund_total`. Every timestamp column takes one bound (gt., gte., lt., lte.); every other parameter is an exact match on the column it names, and a key that names no column is 400 unknown_filter. The jsonb columns are not offered: the data plane answers 400 for anything that is not a whole JSON document. A sweep should start its next window a little before its last one ended: `completed_at` is the app's clock at the completion, taken just before the row is written, so a completion can land a moment after a read that already covered its time. Read-only — a return is registered and moved under its own order.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the return. The {rid} segment of the return routes.
     * @param {string} params.orderId - Filter to rows whose `order_id` is exactly this value. The order the goods are coming back from. A return of another order is a 404 on these routes, not a cross-order write.
     * @param {string} params.number - Filter to rows whose `number` is exactly this value. The RETURN number — drawn from the tenant's return range, unique per tenant, and a third series alongside orders and delivery notes. What the customer writes on the parcel.
     * @param {OrderReturnStatus} params.status - Filter to rows whose `status` is exactly this value. Where the return stands: 'registered' = announced, nothing booked; 'received' = the goods are back but not yet settled; 'completed' = settled, and the only transition that books quantity_returned; 'rejected' = refused, nothing booked. The last two are final.
     * @param {string} params.reasonCode - Filter to rows whose `reason_code` is exactly this value. Why the goods are coming back, as a code out of the set THIS TENANT keeps — GET /orders/return-reasons lists them. This is the field a report groups by; `reason` beside it is the sentence somebody wrote about this one return, and the two are separate because 'Damaged', 'damaged' and 'arrived broken' were one reason counted three times. Null on a return registered without one, which is allowed. There is no foreign key behind it: the registration refuses a code the tenant does not keep, and a code retired afterwards leaves the return carrying it rather than breaking it.
     * @param {string} params.reason - Filter to rows whose `reason` is exactly this value. Why the goods are coming back, free text as the customer or the desk stated it — the sentence beside the code, not a replacement for it. Also what /reject stores when it is given no resolution out of the published set.
     * @param {string} params.registeredAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was announced. Defaults to now.
     * @param {string} params.receivedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the goods physically arrived back. Null until POST …/receive — and null forever on a return that was completed straight out of registered, which is allowed.
     * @param {string} params.completedAt - Bound it to find what SETTLED in a period: `completed_at=gte.<last run>` is the sweep. One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was settled, stamped by the SERVER. Never taken from the body: a client clock records when a client thinks it acted, not when the goods were booked.
     * @param {string} params.rejectedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was refused. Null unless it was.
     * @param {string} params.resolution - Filter to rows whose `resolution` is exactly this value. How it ended, in one of the words this app publishes — the settlement words on a completion (refund, partial_refund, replacement, repair, store_credit), the refusal words on a rejection (wear_and_tear, not_returnable); GET /orders/vocabularies/return-resolutions carries both sets with the stage that accepts each. The column carries no database constraint; the ROUTES enforce the set, which is what stopped a client settling returns with a word nobody else knew. On a rejection that named no resolution, the free-text reason is stored here instead — which is the one case a value outside the two sets appears.
     * @param {OrderReturnRefundMode} params.refundMode - Filter to rows whose `refund_mode` is exactly this value. How the money was decided: 'proportional' — the buyer gets back the share of what THEY paid, discount and all, which is what this app computes; 'recomputed' — the merchant re-decided what the kept goods are worth and sent the figures with the call. The second exists because "buy three pay two" with one piece returned is a judgement about the offer, and that judgement is the promotions app's, not this one's.
     * @param {number} params.refundTotal - Filter to rows whose `refund_total` is exactly this value. What is owed back, in the order currency. Computed from what the buyer actually paid for the returned quantities — line_total_discounted, not line_total, because refunding a share of the list price on a discounted order hands the buyer money the promotion already took off. This app states the figure; it moves no money.
     * @param {number} params.discountReturned - Filter to rows whose `discount_returned` is exactly this value. How much of the order's discount went back with these goods, included in refund_total rather than added to it. Stated on its own because an ERP reconciling a promotion's cost needs to know what was given back as well as what was given.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. The key this return case has in the system that owns it — an ERP return order, an RMA portal's case handle. `number` beside it is the return number the customer writes on the parcel; this is what a write-back addresses. Unique per tenant where set. Null for a return registered here.
     * @param {string} params.sourceSyncedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When this return was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a return no source owns.
     * @param {string} params.createdAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return row was written.
     * @param {string} params.updatedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return last changed — each of its transitions writes it.
     * @param {string} params.organizationId - Filter to rows whose `organization_id` is exactly this value. The buyer's organization, copied from the order when the return is registered. Null on returns registered before it was recorded.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { completed_at?: string; created_at?: string; discount_returned?: string; external_id?: string; id?: string; number?: string; order_id?: string; organization_id?: string; reason?: string; reason_code?: string; received_at?: string; refund_mode?: string; refund_total?: string; registered_at?: string; rejected_at?: string; resolution?: string; source_synced_at?: string; status?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturn[]; page?: Models.OrderPage }>}
     */
    ordersReturnsList(params?: { id?: string, orderId?: string, number?: string, status?: OrderReturnStatus, reasonCode?: string, reason?: string, registeredAt?: string, receivedAt?: string, completedAt?: string, rejectedAt?: string, resolution?: string, refundMode?: OrderReturnRefundMode, refundTotal?: number, discountReturned?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, organizationId?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { completed_at?: string; created_at?: string; discount_returned?: string; external_id?: string; id?: string; number?: string; order_id?: string; organization_id?: string; reason?: string; reason_code?: string; received_at?: string; refund_mode?: string; refund_total?: string; registered_at?: string; rejected_at?: string; resolution?: string; source_synced_at?: string; status?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturn[]; page?: Models.OrderPage }>;
    /**
     * Every return of this tenant, whichever order it belongs to, oldest first — in every state, settled and rejected ones included. The read a nightly sweep makes: settling a return writes the return and the order's positions but never the order row, so an order's `updated_at` does not move and a sweep over orders cannot see it. Ask `?status=completed&completed_at=gte.<last run>&order=completed_at.asc` instead, and each row names its `order_id`, the `positions` that came back, the `resolution`, the `refund_mode` and the `refund_total`. Every timestamp column takes one bound (gt., gte., lt., lte.); every other parameter is an exact match on the column it names, and a key that names no column is 400 unknown_filter. The jsonb columns are not offered: the data plane answers 400 for anything that is not a whole JSON document. A sweep should start its next window a little before its last one ended: `completed_at` is the app's clock at the completion, taken just before the row is written, so a completion can land a moment after a read that already covered its time. Read-only — a return is registered and moved under its own order.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the return. The {rid} segment of the return routes.
     * @param {string} orderId - Filter to rows whose `order_id` is exactly this value. The order the goods are coming back from. A return of another order is a 404 on these routes, not a cross-order write.
     * @param {string} number - Filter to rows whose `number` is exactly this value. The RETURN number — drawn from the tenant's return range, unique per tenant, and a third series alongside orders and delivery notes. What the customer writes on the parcel.
     * @param {OrderReturnStatus} status - Filter to rows whose `status` is exactly this value. Where the return stands: 'registered' = announced, nothing booked; 'received' = the goods are back but not yet settled; 'completed' = settled, and the only transition that books quantity_returned; 'rejected' = refused, nothing booked. The last two are final.
     * @param {string} reasonCode - Filter to rows whose `reason_code` is exactly this value. Why the goods are coming back, as a code out of the set THIS TENANT keeps — GET /orders/return-reasons lists them. This is the field a report groups by; `reason` beside it is the sentence somebody wrote about this one return, and the two are separate because 'Damaged', 'damaged' and 'arrived broken' were one reason counted three times. Null on a return registered without one, which is allowed. There is no foreign key behind it: the registration refuses a code the tenant does not keep, and a code retired afterwards leaves the return carrying it rather than breaking it.
     * @param {string} reason - Filter to rows whose `reason` is exactly this value. Why the goods are coming back, free text as the customer or the desk stated it — the sentence beside the code, not a replacement for it. Also what /reject stores when it is given no resolution out of the published set.
     * @param {string} registeredAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was announced. Defaults to now.
     * @param {string} receivedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the goods physically arrived back. Null until POST …/receive — and null forever on a return that was completed straight out of registered, which is allowed.
     * @param {string} completedAt - Bound it to find what SETTLED in a period: `completed_at=gte.<last run>` is the sweep. One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was settled, stamped by the SERVER. Never taken from the body: a client clock records when a client thinks it acted, not when the goods were booked.
     * @param {string} rejectedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return was refused. Null unless it was.
     * @param {string} resolution - Filter to rows whose `resolution` is exactly this value. How it ended, in one of the words this app publishes — the settlement words on a completion (refund, partial_refund, replacement, repair, store_credit), the refusal words on a rejection (wear_and_tear, not_returnable); GET /orders/vocabularies/return-resolutions carries both sets with the stage that accepts each. The column carries no database constraint; the ROUTES enforce the set, which is what stopped a client settling returns with a word nobody else knew. On a rejection that named no resolution, the free-text reason is stored here instead — which is the one case a value outside the two sets appears.
     * @param {OrderReturnRefundMode} refundMode - Filter to rows whose `refund_mode` is exactly this value. How the money was decided: 'proportional' — the buyer gets back the share of what THEY paid, discount and all, which is what this app computes; 'recomputed' — the merchant re-decided what the kept goods are worth and sent the figures with the call. The second exists because "buy three pay two" with one piece returned is a judgement about the offer, and that judgement is the promotions app's, not this one's.
     * @param {number} refundTotal - Filter to rows whose `refund_total` is exactly this value. What is owed back, in the order currency. Computed from what the buyer actually paid for the returned quantities — line_total_discounted, not line_total, because refunding a share of the list price on a discounted order hands the buyer money the promotion already took off. This app states the figure; it moves no money.
     * @param {number} discountReturned - Filter to rows whose `discount_returned` is exactly this value. How much of the order's discount went back with these goods, included in refund_total rather than added to it. Stated on its own because an ERP reconciling a promotion's cost needs to know what was given back as well as what was given.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. The key this return case has in the system that owns it — an ERP return order, an RMA portal's case handle. `number` beside it is the return number the customer writes on the parcel; this is what a write-back addresses. Unique per tenant where set. Null for a return registered here.
     * @param {string} sourceSyncedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When this return was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a return no source owns.
     * @param {string} createdAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return row was written.
     * @param {string} updatedAt - One bound in the data plane's own grammar — `gte.2026-10-01T00:00:00Z` (also gt., lt., lte.) — or an exact moment. The bound is an ISO 8601 moment WITH its offset (Z or ±hh:mm), or a calendar day read as UTC midnight; anything else is 400 invalid_value. One bound per column: sending the key twice is 400 invalid_value rather than a window, and an operator on any other column is 400 unsupported_filter_operator. When the return last changed — each of its transitions writes it.
     * @param {string} organizationId - Filter to rows whose `organization_id` is exactly this value. The buyer's organization, copied from the order when the return is registered. Null on returns registered before it was recorded.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { completed_at?: string; created_at?: string; discount_returned?: string; external_id?: string; id?: string; number?: string; order_id?: string; organization_id?: string; reason?: string; reason_code?: string; received_at?: string; refund_mode?: string; refund_total?: string; registered_at?: string; rejected_at?: string; resolution?: string; source_synced_at?: string; status?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturn[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnsList(id?: string, orderId?: string, number?: string, status?: OrderReturnStatus, reasonCode?: string, reason?: string, registeredAt?: string, receivedAt?: string, completedAt?: string, rejectedAt?: string, resolution?: string, refundMode?: OrderReturnRefundMode, refundTotal?: number, discountReturned?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, organizationId?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { completed_at?: string; created_at?: string; discount_returned?: string; external_id?: string; id?: string; number?: string; order_id?: string; organization_id?: string; reason?: string; reason_code?: string; received_at?: string; refund_mode?: string; refund_total?: string; registered_at?: string; rejected_at?: string; resolution?: string; source_synced_at?: string; status?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturn[]; page?: Models.OrderPage }>;
    ordersReturnsList(
        paramsOrFirst?: { id?: string, orderId?: string, number?: string, status?: OrderReturnStatus, reasonCode?: string, reason?: string, registeredAt?: string, receivedAt?: string, completedAt?: string, rejectedAt?: string, resolution?: string, refundMode?: OrderReturnRefundMode, refundTotal?: number, discountReturned?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, organizationId?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (OrderReturnStatus)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (OrderReturnRefundMode)?, (number)?, (number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { completed_at?: string; created_at?: string; discount_returned?: string; external_id?: string; id?: string; number?: string; order_id?: string; organization_id?: string; reason?: string; reason_code?: string; received_at?: string; refund_mode?: string; refund_total?: string; registered_at?: string; rejected_at?: string; resolution?: string; source_synced_at?: string; status?: string; updated_at?: string; [key: string]: any }; items?: Models.OrderReturn[]; page?: Models.OrderPage }> {
        let params: { id?: string, orderId?: string, number?: string, status?: OrderReturnStatus, reasonCode?: string, reason?: string, registeredAt?: string, receivedAt?: string, completedAt?: string, rejectedAt?: string, resolution?: string, refundMode?: OrderReturnRefundMode, refundTotal?: number, discountReturned?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, organizationId?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, orderId?: string, number?: string, status?: OrderReturnStatus, reasonCode?: string, reason?: string, registeredAt?: string, receivedAt?: string, completedAt?: string, rejectedAt?: string, resolution?: string, refundMode?: OrderReturnRefundMode, refundTotal?: number, discountReturned?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, organizationId?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                orderId: rest[0] as string,
                number: rest[1] as string,
                status: rest[2] as OrderReturnStatus,
                reasonCode: rest[3] as string,
                reason: rest[4] as string,
                registeredAt: rest[5] as string,
                receivedAt: rest[6] as string,
                completedAt: rest[7] as string,
                rejectedAt: rest[8] as string,
                resolution: rest[9] as string,
                refundMode: rest[10] as OrderReturnRefundMode,
                refundTotal: rest[11] as number,
                discountReturned: rest[12] as number,
                externalId: rest[13] as string,
                sourceSyncedAt: rest[14] as string,
                createdAt: rest[15] as string,
                updatedAt: rest[16] as string,
                organizationId: rest[17] as string,
                limit: rest[18] as number,
                offset: rest[19] as number,
                order: rest[20] as string            
            };
        }
        
        const id = params.id;
        const orderId = params.orderId;
        const number = params.number;
        const status = params.status;
        const reasonCode = params.reasonCode;
        const reason = params.reason;
        const registeredAt = params.registeredAt;
        const receivedAt = params.receivedAt;
        const completedAt = params.completedAt;
        const rejectedAt = params.rejectedAt;
        const resolution = params.resolution;
        const refundMode = params.refundMode;
        const refundTotal = params.refundTotal;
        const discountReturned = params.discountReturned;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const organizationId = params.organizationId;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/orders/returns';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "order_id", orderId);
        Client.appendQuery(uri, "number", number);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "reason_code", reasonCode);
        Client.appendQuery(uri, "reason", reason);
        Client.appendQuery(uri, "registered_at", registeredAt);
        Client.appendQuery(uri, "received_at", receivedAt);
        Client.appendQuery(uri, "completed_at", completedAt);
        Client.appendQuery(uri, "rejected_at", rejectedAt);
        Client.appendQuery(uri, "resolution", resolution);
        Client.appendQuery(uri, "refund_mode", refundMode);
        Client.appendQuery(uri, "refund_total", refundTotal);
        Client.appendQuery(uri, "discount_returned", discountReturned);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * What a company or a person saved with promotions over a period — the figure a customer account dashboard shows as "Gespart mit Aktionen". Two parts, both frozen on the order when it was placed and never recomputed: the compare price on each position (compare_unit_price − unit_price, per piece the buyer kept, so a returned or cancelled piece saves nothing), and what the promotions engine took off the order (its discount_total, less the line discounts of cancelled quantities and the discount every completed return gave back). `saved` adds the compare savings of the reasons in `reasons` — 'promotion' unless the call names others — to the engine's; every reason is answered on its own in compare_saved either way. Counted are placed, in_fulfillment and completed orders, dated by placed_at (created_at where there is none) and inside the period when from ≤ that moment < to. Nothing is converted: one row per currency. organization_id, contact_id or both name whose orders count. On a buyer's own call the reach is the order list's: a buyer reads the savings on their own orders, an approver (revenexx.orders.approve) the organization's or a colleague's; a contact_id or organization_id that names somebody else is 400 buyer_mismatch. `complete` is false when the scan stopped at its time budget — the figures are then a lower bound.
     *
     * @param {string} params.organizationId - The company whose orders count. Required unless contact_id is sent.
     * @param {string} params.contactId - The person whose orders count. Required unless organization_id is sent; with both, the person's orders for that company.
     * @param {string} params.from - Start of the period, inclusive: an ISO 8601 date (its start, UTC) or date-time. Omitted = no lower bound.
     * @param {string} params.to - End of the period, exclusive: an ISO 8601 date (its start, UTC) or date-time. Omitted = no upper bound.
     * @param {string} params.reasons - Comma-separated compare reasons that count toward `saved`: promotion, customer_price, rrp. Default 'promotion'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderSavings>}
     */
    ordersSavings(params?: { organizationId?: string, contactId?: string, from?: string, to?: string, reasons?: string }): Promise<Models.OrderSavings>;
    /**
     * What a company or a person saved with promotions over a period — the figure a customer account dashboard shows as "Gespart mit Aktionen". Two parts, both frozen on the order when it was placed and never recomputed: the compare price on each position (compare_unit_price − unit_price, per piece the buyer kept, so a returned or cancelled piece saves nothing), and what the promotions engine took off the order (its discount_total, less the line discounts of cancelled quantities and the discount every completed return gave back). `saved` adds the compare savings of the reasons in `reasons` — 'promotion' unless the call names others — to the engine's; every reason is answered on its own in compare_saved either way. Counted are placed, in_fulfillment and completed orders, dated by placed_at (created_at where there is none) and inside the period when from ≤ that moment < to. Nothing is converted: one row per currency. organization_id, contact_id or both name whose orders count. On a buyer's own call the reach is the order list's: a buyer reads the savings on their own orders, an approver (revenexx.orders.approve) the organization's or a colleague's; a contact_id or organization_id that names somebody else is 400 buyer_mismatch. `complete` is false when the scan stopped at its time budget — the figures are then a lower bound.
     *
     * @param {string} organizationId - The company whose orders count. Required unless contact_id is sent.
     * @param {string} contactId - The person whose orders count. Required unless organization_id is sent; with both, the person's orders for that company.
     * @param {string} from - Start of the period, inclusive: an ISO 8601 date (its start, UTC) or date-time. Omitted = no lower bound.
     * @param {string} to - End of the period, exclusive: an ISO 8601 date (its start, UTC) or date-time. Omitted = no upper bound.
     * @param {string} reasons - Comma-separated compare reasons that count toward `saved`: promotion, customer_price, rrp. Default 'promotion'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderSavings>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersSavings(organizationId?: string, contactId?: string, from?: string, to?: string, reasons?: string): Promise<Models.OrderSavings>;
    ordersSavings(
        paramsOrFirst?: { organizationId?: string, contactId?: string, from?: string, to?: string, reasons?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.OrderSavings> {
        let params: { organizationId?: string, contactId?: string, from?: string, to?: string, reasons?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { organizationId?: string, contactId?: string, from?: string, to?: string, reasons?: string };
        } else {
            params = {
                organizationId: paramsOrFirst as string,
                contactId: rest[0] as string,
                from: rest[1] as string,
                to: rest[2] as string,
                reasons: rest[3] as string            
            };
        }
        
        const organizationId = params.organizationId;
        const contactId = params.contactId;
        const from = params.from;
        const to = params.to;
        const reasons = params.reasons;


        const apiPath = '/v1/orders/savings';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);
        Client.appendQuery(uri, "reasons", reasons);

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
     * Where no carrier interface reports delivery, the back office records it: delivery_status becomes 'delivered', delivered_at is the given time or now, delivery_source is 'manual' and the optional note is kept. It books nothing — quantities moved when the shipment was created — and fires no topic; the order's trail records an order.shipment.delivered entry. A shipment already marked delivered answers 422.
     *
     * @param {string} params.id - The shipment id (uuid).
     * @param {string} params.deliveredAt - When the parcel arrived, if not now.
     * @param {string} params.note - A sentence about the delivery, e.g. who signed for it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrdersOrderShipment>}
     */
    ordersShipmentsMarkDelivered(params: { id: string, deliveredAt?: string, note?: string, idempotencyKey?: string }): Promise<Models.OrdersOrderShipment>;
    /**
     * Where no carrier interface reports delivery, the back office records it: delivery_status becomes 'delivered', delivered_at is the given time or now, delivery_source is 'manual' and the optional note is kept. It books nothing — quantities moved when the shipment was created — and fires no topic; the order's trail records an order.shipment.delivered entry. A shipment already marked delivered answers 422.
     *
     * @param {string} id - The shipment id (uuid).
     * @param {string} deliveredAt - When the parcel arrived, if not now.
     * @param {string} note - A sentence about the delivery, e.g. who signed for it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrdersOrderShipment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersShipmentsMarkDelivered(id: string, deliveredAt?: string, note?: string, idempotencyKey?: string): Promise<Models.OrdersOrderShipment>;
    ordersShipmentsMarkDelivered(
        paramsOrFirst: { id: string, deliveredAt?: string, note?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.OrdersOrderShipment> {
        let params: { id: string, deliveredAt?: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, deliveredAt?: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                deliveredAt: rest[0] as string,
                note: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const deliveredAt = params.deliveredAt;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/shipments/{id}/mark-delivered'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof deliveredAt !== 'undefined') {
            apiPayload['delivered_at'] = deliveredAt;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Which value sets this app will describe for you, by name — order statuses, payment statuses, fulfillment statuses, item types, return statuses, return resolutions and the names an order's history is written under, among others — so a client can discover them instead of shipping its own copy of five statuses that goes stale one release later. The values themselves are deliberately NOT here: this is the index, and each set is fetched on its own. Most sets are read from a column's CHECK constraint; two have no constraint behind them and are enforced by the routes instead — 'return-resolutions' and 'event-names' — and the set itself says which ('source'). Discovery for the vocabulary routes. Names: cancellation-kinds, cancellation-scopes, comment-visibilities, compare-reasons, delivery-sources, delivery-statuses, discount-applies-to, discount-effect-kinds, discount-placements, discount-sources, discount-value-types, event-names, fulfillment-statuses, item-types, order-cancellation-kinds, payment-statuses, refund-modes, return-reason-tones, return-resolutions, return-statuses, statuses. Fetch one with GET /orders/vocabularies/{name}; a client holding the qualified pair 'orders.<name>' builds that URL from the pair alone. 'title' and 'description' are locale maps wherever somebody wrote the copy and plain strings where the fallback did — read both forms.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderVocabularyIndex>}
     */
    ordersVocabulariesList(): Promise<Models.OrderVocabularyIndex> {

        const apiPath = '/v1/orders/vocabularies';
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
     * Everything a UI needs to render one of this app's value sets without knowing it: every permitted value, in order, each with a title and description in the locales somebody wrote and a badge tone to colour it. Fetch it once and a status filter, a status badge and a resolution picker all stay correct through a lifecycle change, because the set served IS the set enforced. It answers about values, not about rows — nothing here says how many orders are in a status. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is lifecycle order for a status, and 'final' marks the values that END the lifecycle (completed, cancelled) so a client can ask "is this order still open?" instead of matching names it guessed. Every set is exhaustive ('closed' is always true); 'source' says who enforces it — 'schema' for a CHECK constraint, 'app' for 'return-resolutions' and 'event-names', whose columns carry none and whose words the routes enforce instead. The values of 'return-resolutions' additionally carry 'stage' (complete | reject): the transition that accepts them. 'title' and 'description' are locale maps where the copy was written and plain strings where the key-derived fallback answered, on the vocabulary and on every value alike. Names: cancellation-kinds, cancellation-scopes, comment-visibilities, compare-reasons, delivery-sources, delivery-statuses, discount-applies-to, discount-effect-kinds, discount-placements, discount-sources, discount-value-types, event-names, fulfillment-statuses, item-types, order-cancellation-kinds, payment-statuses, refund-modes, return-reason-tones, return-resolutions, return-statuses, statuses.
     *
     * @param {OrdersVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderVocabulary>}
     */
    ordersVocabulariesGet(params: { name: OrdersVocabulariesGetName }): Promise<Models.OrderVocabulary>;
    /**
     * Everything a UI needs to render one of this app's value sets without knowing it: every permitted value, in order, each with a title and description in the locales somebody wrote and a badge tone to colour it. Fetch it once and a status filter, a status badge and a resolution picker all stay correct through a lifecycle change, because the set served IS the set enforced. It answers about values, not about rows — nothing here says how many orders are in a status. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is lifecycle order for a status, and 'final' marks the values that END the lifecycle (completed, cancelled) so a client can ask "is this order still open?" instead of matching names it guessed. Every set is exhaustive ('closed' is always true); 'source' says who enforces it — 'schema' for a CHECK constraint, 'app' for 'return-resolutions' and 'event-names', whose columns carry none and whose words the routes enforce instead. The values of 'return-resolutions' additionally carry 'stage' (complete | reject): the transition that accepts them. 'title' and 'description' are locale maps where the copy was written and plain strings where the key-derived fallback answered, on the vocabulary and on every value alike. Names: cancellation-kinds, cancellation-scopes, comment-visibilities, compare-reasons, delivery-sources, delivery-statuses, discount-applies-to, discount-effect-kinds, discount-placements, discount-sources, discount-value-types, event-names, fulfillment-statuses, item-types, order-cancellation-kinds, payment-statuses, refund-modes, return-reason-tones, return-resolutions, return-statuses, statuses.
     *
     * @param {OrdersVocabulariesGetName} name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersVocabulariesGet(name: OrdersVocabulariesGetName): Promise<Models.OrderVocabulary>;
    ordersVocabulariesGet(
        paramsOrFirst: { name: OrdersVocabulariesGetName } | OrdersVocabulariesGetName    
    ): Promise<Models.OrderVocabulary> {
        let params: { name: OrdersVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: OrdersVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as OrdersVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/orders/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
     * The single source of order information, and what an order detail screen is built from: the order row plus its positions, its shipments with the shipment_items each one booked, its returns and its cancellations — one call, no assembling five lists. A cancellation's and a return's 'positions' are ARRAYS of {order_item_id, quantity}; a return's entries additionally carry 'restock'. Two things it does not carry: the comments and the event trail, which are their own paginated routes because both grow without bound. Addressed by uuid — an order number goes through GET /orders?number=… first. The fields currency, grand_total, contact_id and status and the five statuses are read by other apps (payments checks a payment against them) and are stable from 1.0. A SALES USER (a caller the rep portal or the Sales Companion asserts) is answered only the orders of the organizations in the data scope of revenexx.orders.read, as the gateway states it — their own customers, their team's or all: any other order is absent from a list and its total, and a 404 at its address.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderDetail>}
     */
    ordersGet(params: { id: string }): Promise<Models.OrderDetail>;
    /**
     * The single source of order information, and what an order detail screen is built from: the order row plus its positions, its shipments with the shipment_items each one booked, its returns and its cancellations — one call, no assembling five lists. A cancellation's and a return's 'positions' are ARRAYS of {order_item_id, quantity}; a return's entries additionally carry 'restock'. Two things it does not carry: the comments and the event trail, which are their own paginated routes because both grow without bound. Addressed by uuid — an order number goes through GET /orders?number=… first. The fields currency, grand_total, contact_id and status and the five statuses are read by other apps (payments checks a payment against them) and are stable from 1.0. A SALES USER (a caller the rep portal or the Sales Companion asserts) is answered only the orders of the organizations in the data scope of revenexx.orders.read, as the gateway states it — their own customers, their team's or all: any other order is absent from a list and its total, and a 404 at its address.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderDetail>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersGet(id: string): Promise<Models.OrderDetail>;
    ordersGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrderDetail> {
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

        const apiPath = '/v1/orders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The narrow correction window a service desk needs: the customer gave the wrong delivery address, the buyer's name is misspelled, their purchase-order number was missing. Ten columns and no others — customer_order_number, buyer, billing_address, shipping_address, user_data, metadata, and the four that say where the order came from (external_id, external_refs, source_synced_at, source_data) — and each is REPLACED whole, not merged, so send the entire address rather than the one line that changed. The last four are the only ones a delta run needs, and this is the only address that refreshes them without moving the order: a new ETag and a new confirmation time arrive here. It moves nothing: status, payment_status, fulfillment_status and the quantities belong to the action routes, and a body carrying them is accepted with those keys quietly dropped — except created_at, which is the server's and answers 400 server_owned_field when it differs from the stored one. Any updated_at is dropped: the server stamps it. The window closes when the fulfilling system acknowledges the order, because from then on the ERP holds the copy that ships — unless the tenant set allow_modification_after_acknowledge. Every accepted change writes an order.updated event naming the columns it touched.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} params.billingAddress - The invoice address, FROZEN at place-time with `formatted`, the lines it prints as, and the `source_address_id` the caller copied it from. Held to the platform address type on every write (400 naming the field otherwise); the old flat shape (street, zip, city, country) and the storefront's camelCase one are accepted and stored as the type. A read also answers the old flat keys beside the type, derived and never stored, until every client has moved. Changing the customer's address afterwards does not change what this order was billed to. Replaced wholesale — send the whole address, not a patch of it.
     * @param {{ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }} params.buyer - The ordering party as it was at place-time, FROZEN: a copy, not a reference, so the order still reads correctly after the customer record is renamed, merged or deleted. The caller decides what goes in; this app stores it and reads nothing out of it. Replaced wholesale — send the whole snapshot, not a patch of it.
     * @param {string} params.customerOrderNumber - The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {string} params.externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. Replaced wholesale, and null disowns the order — no source then answers for it. Moving it to a key another order of this tenant holds is a 409.
     * @param {object} params.externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer. Replaced wholesale — send the whole map, not the one system that changed.
     * @param {object} params.metadata - Free-form data belonging to the INTEGRATION side — an ERP's own bookkeeping about this order. Stored and returned untouched; nothing here reads it. Replaced wholesale.
     * @param {string} params.requestedDeliveryDate - The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped. The buyer rang up and asked for a different day. 'YYYY-MM-DD', and null withdraws the request entirely. It moves the ORDER's date only — a position that named its own keeps it, because the line wins. It is not held to any lead time here: a date the merchant cannot serve is a conversation, not a 400.
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the order goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Read only when an address is corrected on a placed order, and not one of the modifiable columns. Anything that is not a country's code is a 400.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} params.shippingAddress - The delivery address, FROZEN at place-time with `formatted` — the lines on the label of every shipment of this order — and held to the platform address type like the billing address. Null on an order that is never delivered (a service, a digital item, a collection). Replaced wholesale. This is the one correction that actually matters after placement: the label of every shipment still to go out is printed from it.
     * @param {object} params.sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it. Replaced wholesale, which is how a fresh ETag arrives: send what the source said THIS time, not a patch of what it said last time.
     * @param {string} params.sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns. This is where a delta run stamps the run it confirmed the order in.
     * @param {object} params.userData - Free-form data belonging to the ORDERING side — carried through from the storefront or the cart and handed back untouched. One of the few fields PUT /orders/{id} may still change. One key of it is read: `requested_date`, which is where the wanted delivery date was collected before it had a column, and which is taken as the date only when `requested_delivery_date` names none. The blob itself is never rewritten by that reading. Replaced wholesale — the `requested_date` key included, so a body that rewrites this blob without it drops that echo. The typed column is unaffected either way.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersUpdate(params: { id: string, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, customerOrderNumber?: string, externalId?: string, externalRefs?: object, metadata?: object, requestedDeliveryDate?: string, senderCountry?: string, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, sourceData?: object, sourceSyncedAt?: string, userData?: object, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * The narrow correction window a service desk needs: the customer gave the wrong delivery address, the buyer's name is misspelled, their purchase-order number was missing. Ten columns and no others — customer_order_number, buyer, billing_address, shipping_address, user_data, metadata, and the four that say where the order came from (external_id, external_refs, source_synced_at, source_data) — and each is REPLACED whole, not merged, so send the entire address rather than the one line that changed. The last four are the only ones a delta run needs, and this is the only address that refreshes them without moving the order: a new ETag and a new confirmation time arrive here. It moves nothing: status, payment_status, fulfillment_status and the quantities belong to the action routes, and a body carrying them is accepted with those keys quietly dropped — except created_at, which is the server's and answers 400 server_owned_field when it differs from the stored one. Any updated_at is dropped: the server stamps it. The window closes when the fulfilling system acknowledges the order, because from then on the ERP holds the copy that ships — unless the tenant set allow_modification_after_acknowledge. Every accepted change writes an order.updated event naming the columns it touched.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} billingAddress - The invoice address, FROZEN at place-time with `formatted`, the lines it prints as, and the `source_address_id` the caller copied it from. Held to the platform address type on every write (400 naming the field otherwise); the old flat shape (street, zip, city, country) and the storefront's camelCase one are accepted and stored as the type. A read also answers the old flat keys beside the type, derived and never stored, until every client has moved. Changing the customer's address afterwards does not change what this order was billed to. Replaced wholesale — send the whole address, not a patch of it.
     * @param {{ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }} buyer - The ordering party as it was at place-time, FROZEN: a copy, not a reference, so the order still reads correctly after the customer record is renamed, merged or deleted. The caller decides what goes in; this app stores it and reads nothing out of it. Replaced wholesale — send the whole snapshot, not a patch of it.
     * @param {string} customerOrderNumber - The BUYER's own reference — their purchase-order number. Free text, not unique, never generated here: it exists so the paperwork can carry the number the buyer's accounts payable will look for. One of the few fields PUT /orders/{id} may still change.
     * @param {string} externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. Replaced wholesale, and null disowns the order — no source then answers for it. Moving it to a key another order of this tenant holds is a 409.
     * @param {object} externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer. Replaced wholesale — send the whole map, not the one system that changed.
     * @param {object} metadata - Free-form data belonging to the INTEGRATION side — an ERP's own bookkeeping about this order. Stored and returned untouched; nothing here reads it. Replaced wholesale.
     * @param {string} requestedDeliveryDate - The calendar day the BUYER asked to be delivered on, as a date and not a moment — a buyer asks for Tuesday, not for Tuesday at 14:03 in a timezone nobody named. It is a wish and nothing here judges it: a date in the past, a weekend or a day inside the lead time is stored as sent, because what is deliverable is the merchant's answer and this app reads neither stock nor carrier calendar. The positions carry their own, and A POSITION'S DATE WINS over this one — this is the proposal for every position that names none. Null on an order that asked for nothing, which is the ordinary case. It was collected in `user_data.requested_date` before this column existed and is still echoed there by callers that have not moved over; the column is what is compared, sorted and mapped. The buyer rang up and asked for a different day. 'YYYY-MM-DD', and null withdraws the request entirely. It moves the ORDER's date only — a position that named its own keeps it, because the line wins. It is not held to any lead time here: a date the merchant cannot serve is a conversation, not a 400.
     * @param {string} senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the order goes abroad, none at home. Omit it and the request's market counts when its code is a country's code (de, at); otherwise nothing but the country line is in capitals. Used to print, never stored. Read only when an address is corrected on a placed order, and not one of the modifiable columns. Anything that is not a country's code is a 400.
     * @param {{ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }} shippingAddress - The delivery address, FROZEN at place-time with `formatted` — the lines on the label of every shipment of this order — and held to the platform address type like the billing address. Null on an order that is never delivered (a service, a digital item, a collection). Replaced wholesale. This is the one correction that actually matters after placement: the label of every shipment still to go out is printed from it.
     * @param {object} sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it. Replaced wholesale, which is how a fresh ETag arrives: send what the source said THIS time, not a patch of what it said last time.
     * @param {string} sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns. This is where a delta run stamps the run it confirmed the order in.
     * @param {object} userData - Free-form data belonging to the ORDERING side — carried through from the storefront or the cart and handed back untouched. One of the few fields PUT /orders/{id} may still change. One key of it is read: `requested_date`, which is where the wanted delivery date was collected before it had a column, and which is taken as the date only when `requested_delivery_date` names none. The blob itself is never rewritten by that reading. Replaced wholesale — the `requested_date` key included, so a body that rewrites this blob without it drops that echo. The typed column is unaffected either way.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersUpdate(id: string, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, customerOrderNumber?: string, externalId?: string, externalRefs?: object, metadata?: object, requestedDeliveryDate?: string, senderCountry?: string, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, sourceData?: object, sourceSyncedAt?: string, userData?: object, idempotencyKey?: string): Promise<Models.Order>;
    ordersUpdate(
        paramsOrFirst: { id: string, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, customerOrderNumber?: string, externalId?: string, externalRefs?: object, metadata?: object, requestedDeliveryDate?: string, senderCountry?: string, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, sourceData?: object, sourceSyncedAt?: string, userData?: object, idempotencyKey?: string } | string,
        ...rest: [({ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null })?, ({ company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string })?, (string)?, (string)?, (object)?, (object)?, (string)?, (string)?, ({ address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null })?, (object)?, (string)?, (object)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, customerOrderNumber?: string, externalId?: string, externalRefs?: object, metadata?: object, requestedDeliveryDate?: string, senderCountry?: string, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, sourceData?: object, sourceSyncedAt?: string, userData?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, billingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, buyer?: { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string }, customerOrderNumber?: string, externalId?: string, externalRefs?: object, metadata?: object, requestedDeliveryDate?: string, senderCountry?: string, shippingAddress?: { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null }, sourceData?: object, sourceSyncedAt?: string, userData?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                billingAddress: rest[0] as { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null },
                buyer: rest[1] as { company?: string; contact_id?: string; customer_number?: string; email?: string; name?: string; organization_id?: string; phone?: string },
                customerOrderNumber: rest[2] as string,
                externalId: rest[3] as string,
                externalRefs: rest[4] as object,
                metadata: rest[5] as object,
                requestedDeliveryDate: rest[6] as string,
                senderCountry: rest[7] as string,
                shippingAddress: rest[8] as { address_line1?: string | null; address_line2?: string | null; address_line3?: string | null; administrative_area_code?: string | null; administrative_area_name?: string | null; care_of?: string | null; country_code?: string; delivery_point_id?: string | null; delivery_point_type?: string | null; dependent_locality?: string | null; email?: string | null; formatted?: string[] | null; house_number?: string | null; house_number_addition?: string | null; language_code?: string | null; latin?: object | null; locality?: string | null; organization_name?: string | null; phone?: string | null; postal_code?: string | null; recipient_name?: string | null; script?: string | null; sorting_code?: string | null; source_address_id?: string | null; street_name?: string | null; validated_at?: string | null; validation_source?: string | null; validation_status?: string | null },
                sourceData: rest[9] as object,
                sourceSyncedAt: rest[10] as string,
                userData: rest[11] as object,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const id = params.id;
        const billingAddress = params.billingAddress;
        const buyer = params.buyer;
        const customerOrderNumber = params.customerOrderNumber;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const metadata = params.metadata;
        const requestedDeliveryDate = params.requestedDeliveryDate;
        const senderCountry = params.senderCountry;
        const shippingAddress = params.shippingAddress;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const userData = params.userData;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = Client.toWireKeys(billingAddress, {"addressLine1":{"wire":"address_line1","children":null},"addressLine2":{"wire":"address_line2","children":null},"addressLine3":{"wire":"address_line3","children":null},"administrativeAreaCode":{"wire":"administrative_area_code","children":null},"administrativeAreaName":{"wire":"administrative_area_name","children":null},"careOf":{"wire":"care_of","children":null},"countryCode":{"wire":"country_code","children":null},"deliveryPointId":{"wire":"delivery_point_id","children":null},"deliveryPointType":{"wire":"delivery_point_type","children":null},"dependentLocality":{"wire":"dependent_locality","children":null},"houseNumber":{"wire":"house_number","children":null},"houseNumberAddition":{"wire":"house_number_addition","children":null},"languageCode":{"wire":"language_code","children":null},"organizationName":{"wire":"organization_name","children":null},"postalCode":{"wire":"postal_code","children":null},"recipientName":{"wire":"recipient_name","children":null},"sortingCode":{"wire":"sorting_code","children":null},"sourceAddressId":{"wire":"source_address_id","children":null},"streetName":{"wire":"street_name","children":null},"validatedAt":{"wire":"validated_at","children":null},"validationSource":{"wire":"validation_source","children":null},"validationStatus":{"wire":"validation_status","children":null}});
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = Client.toWireKeys(buyer, {"contactId":{"wire":"contact_id","children":null},"customerNumber":{"wire":"customer_number","children":null},"organizationId":{"wire":"organization_id","children":null}});
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof requestedDeliveryDate !== 'undefined') {
            apiPayload['requested_delivery_date'] = requestedDeliveryDate;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = Client.toWireKeys(shippingAddress, {"addressLine1":{"wire":"address_line1","children":null},"addressLine2":{"wire":"address_line2","children":null},"addressLine3":{"wire":"address_line3","children":null},"administrativeAreaCode":{"wire":"administrative_area_code","children":null},"administrativeAreaName":{"wire":"administrative_area_name","children":null},"careOf":{"wire":"care_of","children":null},"countryCode":{"wire":"country_code","children":null},"deliveryPointId":{"wire":"delivery_point_id","children":null},"deliveryPointType":{"wire":"delivery_point_type","children":null},"dependentLocality":{"wire":"dependent_locality","children":null},"houseNumber":{"wire":"house_number","children":null},"houseNumberAddition":{"wire":"house_number_addition","children":null},"languageCode":{"wire":"language_code","children":null},"organizationName":{"wire":"organization_name","children":null},"postalCode":{"wire":"postal_code","children":null},"recipientName":{"wire":"recipient_name","children":null},"sortingCode":{"wire":"sorting_code","children":null},"sourceAddressId":{"wire":"source_address_id","children":null},"streetName":{"wire":"street_name","children":null},"validatedAt":{"wire":"validated_at","children":null},"validationSource":{"wire":"validation_source","children":null},"validationStatus":{"wire":"validation_status","children":null}});
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The return channel for whatever fulfils the order. An Integration Studio workflow picks up order.placed, books the order into the ERP, and calls this with what the ERP gave it — the readable order number in external_ref, the ERP's own key in external_id, and the token a later write-back has to hand back in source_data. That is what makes the two systems mutually findable, and an external_id another order of this tenant already holds is a 409 rather than a silent second claim on the same ERP record. It stamps acknowledged_at from the server's clock, and that timestamp is what closes the correction window: PUT /orders/{id} refuses afterwards, because the copy that ships now lives elsewhere. It is a handshake and nothing more — it does not change status, payment_status or fulfillment_status, and it does not ship anything. Once only: a second call is a 422 rather than a silent overwrite of the first system's reference.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. The key beside the document number, and the one a write-back addresses. Keeps the existing value when omitted; a key another order of this tenant already holds is a 409.
     * @param {string} params.externalRef - The FULFILLING system's reference for this order, typically the ERP order number. Written once by POST /orders/{id}/acknowledge and null until an integration acknowledged it. Keeps the existing value when omitted.
     * @param {object} params.externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer. Keeps the existing value when omitted.
     * @param {object} params.sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it. Where the ETag of the handover belongs. Keeps the existing value when omitted.
     * @param {string} params.sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns. Keeps the existing value when omitted — the acknowledgement itself is stamped in acknowledged_at, which is a different fact.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersAcknowledge(params: { id: string, externalId?: string, externalRef?: string, externalRefs?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * The return channel for whatever fulfils the order. An Integration Studio workflow picks up order.placed, books the order into the ERP, and calls this with what the ERP gave it — the readable order number in external_ref, the ERP's own key in external_id, and the token a later write-back has to hand back in source_data. That is what makes the two systems mutually findable, and an external_id another order of this tenant already holds is a 409 rather than a silent second claim on the same ERP record. It stamps acknowledged_at from the server's clock, and that timestamp is what closes the correction window: PUT /orders/{id} refuses afterwards, because the copy that ships now lives elsewhere. It is a handshake and nothing more — it does not change status, payment_status or fulfillment_status, and it does not ship anything. Once only: a second call is a 422 rather than a silent overwrite of the first system's reference.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} externalId - The key this order has in the system that OWNS it — the ERP's own handle on the sales order, which is what a write-back addresses. Distinct from `external_ref`, which is the readable ORDER NUMBER that system quotes at a human, and from `number`, which is the one this app issued. Unique per tenant where set, so a retried import that sends the same key again is refused rather than founding a second order. Null for an order the shop owns. The key beside the document number, and the one a write-back addresses. Keeps the existing value when omitted; a key another order of this tenant already holds is a 409.
     * @param {string} externalRef - The FULFILLING system's reference for this order, typically the ERP order number. Written once by POST /orders/{id}/acknowledge and null until an integration acknowledged it. Keeps the existing value when omitted.
     * @param {object} externalRefs - Every OTHER system that knows this order, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer. Keeps the existing value when omitted.
     * @param {object} sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it. Where the ETag of the handover belongs. Keeps the existing value when omitted.
     * @param {string} sourceSyncedAt - When this order was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a order no source owns. Keeps the existing value when omitted — the acknowledgement itself is stamped in acknowledged_at, which is a different fact.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersAcknowledge(id: string, externalId?: string, externalRef?: string, externalRefs?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersAcknowledge(
        paramsOrFirst: { id: string, externalId?: string, externalRef?: string, externalRefs?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (object)?, (object)?, (string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, externalId?: string, externalRef?: string, externalRefs?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, externalId?: string, externalRef?: string, externalRefs?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                externalId: rest[0] as string,
                externalRef: rest[1] as string,
                externalRefs: rest[2] as object,
                sourceData: rest[3] as object,
                sourceSyncedAt: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const id = params.id;
        const externalId = params.externalId;
        const externalRef = params.externalRef;
        const externalRefs = params.externalRefs;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/acknowledge'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The way out of the approval queue: a pending order becomes 'placed', placed_at is stamped now, and order.placed goes onto the bus carrying exactly what a direct placement carries, plus approved_by and the approval_reason (and threshold) the order.requested event named. approved_by is who the platform says is acting — the buyer's contact, or the operator the gateway names — and null for a system calling as itself; there is no body, and one sent is not read. Downstream sees one order.placed per order either way. A retry is safe: when an approval died after placing the order but before it was announced, the retry announces it and answers 200 rather than 422 — the event id is derived from the order, so a second publish is absorbed. Rejecting is POST /orders/{id}/reject. A hold survives approval: it stops fulfilment, not placement. The back office approves any pending order. A buyer's own call needs revenexx.orders.approve, reaches only orders of the buyer's own organization, and never the buyer's own order. There is no amount limit per approver — tiered sign-off is procurement's.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersApprove(params: { id: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * The way out of the approval queue: a pending order becomes 'placed', placed_at is stamped now, and order.placed goes onto the bus carrying exactly what a direct placement carries, plus approved_by and the approval_reason (and threshold) the order.requested event named. approved_by is who the platform says is acting — the buyer's contact, or the operator the gateway names — and null for a system calling as itself; there is no body, and one sent is not read. Downstream sees one order.placed per order either way. A retry is safe: when an approval died after placing the order but before it was announced, the retry announces it and answers 200 rather than 422 — the event id is derived from the order, so a second publish is absorbed. Rejecting is POST /orders/{id}/reject. A hold survives approval: it stops fulfilment, not placement. The back office approves any pending order. A buyer's own call needs revenexx.orders.approve, reaches only orders of the buyer's own organization, and never the buyer's own order. There is no amount limit per approver — tiered sign-off is procurement's.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersApprove(id: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersApprove(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Call the whole order off: every position's full quantity is booked as cancelled, the order moves to 'cancelled', a cancellation record is written with the reason and who gave it, and an order.cancelled event goes onto the bus. Only while NOTHING has shipped — once a single position has gone out the order is partly real and this answers 422; take the remaining quantities off with POST /orders/{id}/items/cancel instead, and handle what already shipped as a return. It refunds nothing and returns nothing to stock: payment travels through /payment-status and restocking is an explicit inventories call by the orchestrator. The answer names what it took off (cancellation). With dry_run true it writes and sends nothing and answers what it would do, without cancelled_at and updated_at. A tenant may require a reason (cancel_requires_reason), and a hold may block it (on_hold_blocks = 'shipping_and_cancel'). A pending order may be cancelled. A BUYER's own call reaches further back only: the buyer cancels while the order is pending or placed, not acknowledged by a fulfilling system and with nothing shipped — otherwise 422 order_not_cancellable, and the merchant decides.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.cancelledBy - Who cancelled, as the caller reported it. The Cockpit writes one of 'customer', 'merchant' or 'support', or the text of cancelled_by_other; an API caller may send any text, and this app does not resolve it against a user directory. On a rejection it is NOT the caller's word but the platform's: the approver's contact id on a buyer's own call, the operator's user id when the gateway names one, otherwise null.
     * @param {string} params.cancelledByOther - Who cancelled, in words, when none of the Cockpit's three fits. Filled, it wins over cancelled_by and is stored as written; cancelled_by 'other' without it is a 400.
     * @param {string} params.reason - Why it was cancelled, free text. Mandatory when the tenant sets cancel_requires_reason — for those merchants an unexplained cancellation is refused with a 400.
     * @param {boolean} params.dryRun - True runs every check of the cancellation and answers what it would do, writing nothing: no order, position, cancellation or trail row, no event, and no unfinished cancellation finished. It refuses exactly where the cancellation refuses. Anything but true or false is a 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderCancelled>}
     */
    ordersCancel(params: { id: string, cancelledBy?: string, cancelledByOther?: string, reason?: string, dryRun?: boolean, idempotencyKey?: string }): Promise<Models.OrderCancelled>;
    /**
     * Call the whole order off: every position's full quantity is booked as cancelled, the order moves to 'cancelled', a cancellation record is written with the reason and who gave it, and an order.cancelled event goes onto the bus. Only while NOTHING has shipped — once a single position has gone out the order is partly real and this answers 422; take the remaining quantities off with POST /orders/{id}/items/cancel instead, and handle what already shipped as a return. It refunds nothing and returns nothing to stock: payment travels through /payment-status and restocking is an explicit inventories call by the orchestrator. The answer names what it took off (cancellation). With dry_run true it writes and sends nothing and answers what it would do, without cancelled_at and updated_at. A tenant may require a reason (cancel_requires_reason), and a hold may block it (on_hold_blocks = 'shipping_and_cancel'). A pending order may be cancelled. A BUYER's own call reaches further back only: the buyer cancels while the order is pending or placed, not acknowledged by a fulfilling system and with nothing shipped — otherwise 422 order_not_cancellable, and the merchant decides.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} cancelledBy - Who cancelled, as the caller reported it. The Cockpit writes one of 'customer', 'merchant' or 'support', or the text of cancelled_by_other; an API caller may send any text, and this app does not resolve it against a user directory. On a rejection it is NOT the caller's word but the platform's: the approver's contact id on a buyer's own call, the operator's user id when the gateway names one, otherwise null.
     * @param {string} cancelledByOther - Who cancelled, in words, when none of the Cockpit's three fits. Filled, it wins over cancelled_by and is stored as written; cancelled_by 'other' without it is a 400.
     * @param {string} reason - Why it was cancelled, free text. Mandatory when the tenant sets cancel_requires_reason — for those merchants an unexplained cancellation is refused with a 400.
     * @param {boolean} dryRun - True runs every check of the cancellation and answers what it would do, writing nothing: no order, position, cancellation or trail row, no event, and no unfinished cancellation finished. It refuses exactly where the cancellation refuses. Anything but true or false is a 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderCancelled>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersCancel(id: string, cancelledBy?: string, cancelledByOther?: string, reason?: string, dryRun?: boolean, idempotencyKey?: string): Promise<Models.OrderCancelled>;
    ordersCancel(
        paramsOrFirst: { id: string, cancelledBy?: string, cancelledByOther?: string, reason?: string, dryRun?: boolean, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?, (string)?]    
    ): Promise<Models.OrderCancelled> {
        let params: { id: string, cancelledBy?: string, cancelledByOther?: string, reason?: string, dryRun?: boolean, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, cancelledBy?: string, cancelledByOther?: string, reason?: string, dryRun?: boolean, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                cancelledBy: rest[0] as string,
                cancelledByOther: rest[1] as string,
                reason: rest[2] as string,
                dryRun: rest[3] as boolean,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const cancelledBy = params.cancelledBy;
        const cancelledByOther = params.cancelledByOther;
        const reason = params.reason;
        const dryRun = params.dryRun;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof cancelledBy !== 'undefined') {
            apiPayload['cancelled_by'] = cancelledBy;
        }
        if (typeof cancelledByOther !== 'undefined') {
            apiPayload['cancelled_by_other'] = cancelledByOther;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What people have written about this order, oldest first: the service desk's own notes and the messages meant for the customer, in one list. Filter by ?visibility=customer to build the version a customer may see, and by ?visibility=internal for the desk's own — on a back-office call the route does NOT decide that for you; on a buyer's own call it does, and only the customer-visible ones exist (asking for ?visibility=internal is 403 buyer_not_permitted). Comments are prose about the order and never move it; the lifecycle lives in the event trail. Every parameter below is an exact match on the column it names. `order_id` is deliberately absent: the route fixes it from the path AFTER the query filter is read, so sending one is accepted and then overwritten — it filters nothing.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.idQuery - Filter to rows whose `id` is exactly this value. Primary key of the comment.
     * @param {string} params.body - Filter to rows whose `body` is exactly this value. The comment itself. Plain text; this app neither renders nor sanitizes it.
     * @param {OrderCommentVisibility} params.visibility - Filter to internal notes or to the customer-visible ones. `visibility=customer` is what a customer order view should read. Who may see it: 'internal' is a note between operators, 'customer' is meant to be shown in the customer's order view. Nothing here enforces that — this app labels the comment and the client showing it decides. Defaults to the tenant's default_comment_visibility.
     * @param {string} params.author - Filter by exact author, as it was reported. Free text — this is not resolved against a user directory, so it matches only what was written. Who wrote it, as the caller reported it. Free text; not resolved against a user directory.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the comment was written. Comments come back oldest first.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { author?: string; body?: string; created_at?: string; id?: string; order_id?: string; visibility?: string; [key: string]: any }; items?: Models.OrderComment[]; page?: Models.OrderPage }>}
     */
    ordersCommentsList(params: { id: string, idQuery?: string, body?: string, visibility?: OrderCommentVisibility, author?: string, createdAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { author?: string; body?: string; created_at?: string; id?: string; order_id?: string; visibility?: string; [key: string]: any }; items?: Models.OrderComment[]; page?: Models.OrderPage }>;
    /**
     * What people have written about this order, oldest first: the service desk's own notes and the messages meant for the customer, in one list. Filter by ?visibility=customer to build the version a customer may see, and by ?visibility=internal for the desk's own — on a back-office call the route does NOT decide that for you; on a buyer's own call it does, and only the customer-visible ones exist (asking for ?visibility=internal is 403 buyer_not_permitted). Comments are prose about the order and never move it; the lifecycle lives in the event trail. Every parameter below is an exact match on the column it names. `order_id` is deliberately absent: the route fixes it from the path AFTER the query filter is read, so sending one is accepted and then overwritten — it filters nothing.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} idQuery - Filter to rows whose `id` is exactly this value. Primary key of the comment.
     * @param {string} body - Filter to rows whose `body` is exactly this value. The comment itself. Plain text; this app neither renders nor sanitizes it.
     * @param {OrderCommentVisibility} visibility - Filter to internal notes or to the customer-visible ones. `visibility=customer` is what a customer order view should read. Who may see it: 'internal' is a note between operators, 'customer' is meant to be shown in the customer's order view. Nothing here enforces that — this app labels the comment and the client showing it decides. Defaults to the tenant's default_comment_visibility.
     * @param {string} author - Filter by exact author, as it was reported. Free text — this is not resolved against a user directory, so it matches only what was written. Who wrote it, as the caller reported it. Free text; not resolved against a user directory.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the comment was written. Comments come back oldest first.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { author?: string; body?: string; created_at?: string; id?: string; order_id?: string; visibility?: string; [key: string]: any }; items?: Models.OrderComment[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersCommentsList(id: string, idQuery?: string, body?: string, visibility?: OrderCommentVisibility, author?: string, createdAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { author?: string; body?: string; created_at?: string; id?: string; order_id?: string; visibility?: string; [key: string]: any }; items?: Models.OrderComment[]; page?: Models.OrderPage }>;
    ordersCommentsList(
        paramsOrFirst: { id: string, idQuery?: string, body?: string, visibility?: OrderCommentVisibility, author?: string, createdAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (OrderCommentVisibility)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { author?: string; body?: string; created_at?: string; id?: string; order_id?: string; visibility?: string; [key: string]: any }; items?: Models.OrderComment[]; page?: Models.OrderPage }> {
        let params: { id: string, idQuery?: string, body?: string, visibility?: OrderCommentVisibility, author?: string, createdAt?: string, limit?: number, offset?: number, order?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idQuery?: string, body?: string, visibility?: OrderCommentVisibility, author?: string, createdAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idQuery: rest[0] as string,
                body: rest[1] as string,
                visibility: rest[2] as OrderCommentVisibility,
                author: rest[3] as string,
                createdAt: rest[4] as string,
                limit: rest[5] as number,
                offset: rest[6] as number,
                order: rest[7] as string            
            };
        }
        
        const id = params.id;
        const idQuery = params.idQuery;
        const body = params.body;
        const visibility = params.visibility;
        const author = params.author;
        const createdAt = params.createdAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/comments'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", idQuery);
        Client.appendQuery(uri, "body", body);
        Client.appendQuery(uri, "visibility", visibility);
        Client.appendQuery(uri, "author", author);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Write down what happened that the state machine cannot record: what the customer said on the phone, why an exception was made, what the warehouse found in the box. `visibility` decides who the note is for — 'internal' for the service desk, 'customer' for text meant to be shown to the buyer — and it defaults to the tenant's default_comment_visibility, which is 'internal' out of the box, so a note is never accidentally customer-facing. Adding one writes an order.comment.added event, so the trail shows that a note was made and its visibility, without copying the text onto the bus. It changes nothing about the order, and it sends nothing to anybody: this stores a comment, it does not email the customer. On a buyer's own call the note is always 'customer' — a buyer writes to the merchant, not into the desk's internal notes, and asking for 'internal' is 403 buyer_not_permitted. A SALES USER (a caller the rep portal or the Sales Companion asserts) may write a comment when they hold revenexx.orders.comments.create, and only on an order of a customer in the data scope of that key, as the gateway states it: any other order is a 404, as an unknown one is. The note is the merchant's side, so either visibility may be chosen. The author is recorded as rep:<code> — the platform's word — and an `author` in the body that names anybody else is 400 server_owned_field. The order.comment.added history row names the same reference as its actor.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.body - The comment itself. Plain text; this app neither renders nor sanitizes it.
     * @param {string} params.author - Who wrote it, as the caller reported it. Free text; not resolved against a user directory.
     * @param {OrderCommentVisibility} params.visibility - Who may see it: 'internal' is a note between operators, 'customer' is meant to be shown in the customer's order view. Nothing here enforces that — this app labels the comment and the client showing it decides. Defaults to the tenant's default_comment_visibility. Defaults to the tenant's default_comment_visibility setting, which is 'internal' out of the box.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderComment>}
     */
    ordersCommentsCreate(params: { id: string, body: string, author?: string, visibility?: OrderCommentVisibility, idempotencyKey?: string }): Promise<Models.OrderComment>;
    /**
     * Write down what happened that the state machine cannot record: what the customer said on the phone, why an exception was made, what the warehouse found in the box. `visibility` decides who the note is for — 'internal' for the service desk, 'customer' for text meant to be shown to the buyer — and it defaults to the tenant's default_comment_visibility, which is 'internal' out of the box, so a note is never accidentally customer-facing. Adding one writes an order.comment.added event, so the trail shows that a note was made and its visibility, without copying the text onto the bus. It changes nothing about the order, and it sends nothing to anybody: this stores a comment, it does not email the customer. On a buyer's own call the note is always 'customer' — a buyer writes to the merchant, not into the desk's internal notes, and asking for 'internal' is 403 buyer_not_permitted. A SALES USER (a caller the rep portal or the Sales Companion asserts) may write a comment when they hold revenexx.orders.comments.create, and only on an order of a customer in the data scope of that key, as the gateway states it: any other order is a 404, as an unknown one is. The note is the merchant's side, so either visibility may be chosen. The author is recorded as rep:<code> — the platform's word — and an `author` in the body that names anybody else is 400 server_owned_field. The order.comment.added history row names the same reference as its actor.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} body - The comment itself. Plain text; this app neither renders nor sanitizes it.
     * @param {string} author - Who wrote it, as the caller reported it. Free text; not resolved against a user directory.
     * @param {OrderCommentVisibility} visibility - Who may see it: 'internal' is a note between operators, 'customer' is meant to be shown in the customer's order view. Nothing here enforces that — this app labels the comment and the client showing it decides. Defaults to the tenant's default_comment_visibility. Defaults to the tenant's default_comment_visibility setting, which is 'internal' out of the box.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderComment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersCommentsCreate(id: string, body: string, author?: string, visibility?: OrderCommentVisibility, idempotencyKey?: string): Promise<Models.OrderComment>;
    ordersCommentsCreate(
        paramsOrFirst: { id: string, body: string, author?: string, visibility?: OrderCommentVisibility, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (OrderCommentVisibility)?, (string)?]    
    ): Promise<Models.OrderComment> {
        let params: { id: string, body: string, author?: string, visibility?: OrderCommentVisibility, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, body: string, author?: string, visibility?: OrderCommentVisibility, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                body: rest[0] as string,
                author: rest[1] as string,
                visibility: rest[2] as OrderCommentVisibility,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const body = params.body;
        const author = params.author;
        const visibility = params.visibility;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof body === 'undefined') {
            throw new RevenexxException('Missing required parameter: "body"');
        }

        const apiPath = '/v1/orders/{id}/comments'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof author !== 'undefined') {
            apiPayload['author'] = author;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof visibility !== 'undefined') {
            apiPayload['visibility'] = visibility;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Declare the order finished, whatever the quantities say — the service was delivered, the download was fetched, or an operator has decided the rest is not coming. status moves to 'completed' and completed_at is stamped from the server's clock. It does NOT ship anything or change the quantities, so fulfillment_status stays whatever the positions make it, and an order completed with lines still open shows exactly that. A completed order is final: modification, shipping and cancellation all refuse afterwards, and only a return may still be registered against it. The counterpart of auto_complete_on = 'payment' | 'manual': something has to close an order that shipping no longer closes by itself, and it is also the honest end for a service or digital order that never ships. Writes an order_events row 'order.completed' with via='manual'.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {boolean} params.checkOpen - Ask before closing: true refuses with 409 `order_not_fulfilled` while positions are not shipped in full or the payment is not settled (paid or refunded), with a sentence naming what is open and the counts in `details`. Left out or false, the order is closed as it stands — the answer to that question.
     * @param {string} params.completedBy - Who closed the order, as the caller reports it. Not stored on the order: it is carried in the order.completed event's payload, which is where the audit trail keeps who did what. Free text, not resolved against a user directory.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersComplete(params: { id: string, checkOpen?: boolean, completedBy?: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * Declare the order finished, whatever the quantities say — the service was delivered, the download was fetched, or an operator has decided the rest is not coming. status moves to 'completed' and completed_at is stamped from the server's clock. It does NOT ship anything or change the quantities, so fulfillment_status stays whatever the positions make it, and an order completed with lines still open shows exactly that. A completed order is final: modification, shipping and cancellation all refuse afterwards, and only a return may still be registered against it. The counterpart of auto_complete_on = 'payment' | 'manual': something has to close an order that shipping no longer closes by itself, and it is also the honest end for a service or digital order that never ships. Writes an order_events row 'order.completed' with via='manual'.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {boolean} checkOpen - Ask before closing: true refuses with 409 `order_not_fulfilled` while positions are not shipped in full or the payment is not settled (paid or refunded), with a sentence naming what is open and the counts in `details`. Left out or false, the order is closed as it stands — the answer to that question.
     * @param {string} completedBy - Who closed the order, as the caller reports it. Not stored on the order: it is carried in the order.completed event's payload, which is where the audit trail keeps who did what. Free text, not resolved against a user directory.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersComplete(id: string, checkOpen?: boolean, completedBy?: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersComplete(
        paramsOrFirst: { id: string, checkOpen?: boolean, completedBy?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, checkOpen?: boolean, completedBy?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, checkOpen?: boolean, completedBy?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                checkOpen: rest[0] as boolean,
                completedBy: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const checkOpen = params.checkOpen;
        const completedBy = params.completedBy;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/complete'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof checkOpen !== 'undefined') {
            apiPayload['check_open'] = checkOpen;
        }
        if (typeof completedBy !== 'undefined') {
            apiPayload['completed_by'] = completedBy;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Everything that has ever happened to this order, oldest first: placed or requested, updated, acknowledged, shipped, held, paid, returned, completed, cancelled — each with the payload the action carried. This is the audit trail an operator reads to answer "why is this order in this state", and it is the same row the platform publishes as a domain event, so what a workflow reacted to and what a person sees here cannot diverge. It is append-only and this route is read-only: rows are written by the action routes and there is no way to add, edit or remove one. An order's trail grows for as long as the order lives, so it is paginated like every other list — 'page.hasMore' says whether more of it exists. Every parameter below is an exact match on the column it names; `order_id` is deliberately absent, because the route fixes it from the path after the query filter is read and a value sent for it is overwritten rather than honoured. The jsonb column 'payload' is not offered for the same reason it is not offered on the order list: the data plane answers 400 for anything that is not a whole JSON document.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.idQuery - Filter to rows whose `id` is exactly this value. Primary key of the event row.
     * @param {string} params.name - Filter the trail to one kind of event — `order.shipment.created` for the dispatch history, `order.return.completed` for the settled returns. WHAT happened, and this is the domain event: the manifest emits order_event.created on insert and this value is the event name on the bus. The names this app writes are order.placed, order.requested, order.updated, order.acknowledged, order.cancelled, order.item.cancelled, order.shipment.created, order.completed, order.held, order.unheld, order.payment_status.changed, order.comment.added, order.return.registered, order.return.received, order.return.completed and order.return.rejected.
     * @param {string} params.actor - Filter to the events one principal caused. Only order.placed and order.requested carry an actor, so this filters to those two names by construction. Who caused it: the resolved contact id of the acting principal. Only order.placed and order.requested carry one today — every other row is null — so filtering on it filters to those two names. The database constrains nothing here (the column is text); the uuid shape is what this app WRITES, which is also why no example is published: no id an app invents names a row a tenant holds.
     * @param {string} params.idempotencyKey - Filter to rows whose `idempotency_key` is exactly this value. Set only on an entry that must exist once per order — today `order.cancelled:<order_id>` on the whole-order cancellation (3.10.0) — so two calls finishing the same order at once write one entry; a unique index holds it. Null on every other entry and on every entry written before 3.10.0.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When it happened. The trail comes back oldest first, which is the order a human reads a history in.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { actor?: string; created_at?: string; id?: string; idempotency_key?: string; name?: string; order_id?: string; [key: string]: any }; items?: Models.OrderEvent[]; page?: Models.OrderPage }>}
     */
    ordersEventsList(params: { id: string, idQuery?: string, name?: string, actor?: string, idempotencyKey?: string, createdAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { actor?: string; created_at?: string; id?: string; idempotency_key?: string; name?: string; order_id?: string; [key: string]: any }; items?: Models.OrderEvent[]; page?: Models.OrderPage }>;
    /**
     * Everything that has ever happened to this order, oldest first: placed or requested, updated, acknowledged, shipped, held, paid, returned, completed, cancelled — each with the payload the action carried. This is the audit trail an operator reads to answer "why is this order in this state", and it is the same row the platform publishes as a domain event, so what a workflow reacted to and what a person sees here cannot diverge. It is append-only and this route is read-only: rows are written by the action routes and there is no way to add, edit or remove one. An order's trail grows for as long as the order lives, so it is paginated like every other list — 'page.hasMore' says whether more of it exists. Every parameter below is an exact match on the column it names; `order_id` is deliberately absent, because the route fixes it from the path after the query filter is read and a value sent for it is overwritten rather than honoured. The jsonb column 'payload' is not offered for the same reason it is not offered on the order list: the data plane answers 400 for anything that is not a whole JSON document.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} idQuery - Filter to rows whose `id` is exactly this value. Primary key of the event row.
     * @param {string} name - Filter the trail to one kind of event — `order.shipment.created` for the dispatch history, `order.return.completed` for the settled returns. WHAT happened, and this is the domain event: the manifest emits order_event.created on insert and this value is the event name on the bus. The names this app writes are order.placed, order.requested, order.updated, order.acknowledged, order.cancelled, order.item.cancelled, order.shipment.created, order.completed, order.held, order.unheld, order.payment_status.changed, order.comment.added, order.return.registered, order.return.received, order.return.completed and order.return.rejected.
     * @param {string} actor - Filter to the events one principal caused. Only order.placed and order.requested carry an actor, so this filters to those two names by construction. Who caused it: the resolved contact id of the acting principal. Only order.placed and order.requested carry one today — every other row is null — so filtering on it filters to those two names. The database constrains nothing here (the column is text); the uuid shape is what this app WRITES, which is also why no example is published: no id an app invents names a row a tenant holds.
     * @param {string} idempotencyKey - Filter to rows whose `idempotency_key` is exactly this value. Set only on an entry that must exist once per order — today `order.cancelled:<order_id>` on the whole-order cancellation (3.10.0) — so two calls finishing the same order at once write one entry; a unique index holds it. Null on every other entry and on every entry written before 3.10.0.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When it happened. The trail comes back oldest first, which is the order a human reads a history in.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped to 200 rather than refused.
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending, the direction is lower case, and the column has to exist — the value reaches the data plane verbatim and anything else is a 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { actor?: string; created_at?: string; id?: string; idempotency_key?: string; name?: string; order_id?: string; [key: string]: any }; items?: Models.OrderEvent[]; page?: Models.OrderPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersEventsList(id: string, idQuery?: string, name?: string, actor?: string, idempotencyKey?: string, createdAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { actor?: string; created_at?: string; id?: string; idempotency_key?: string; name?: string; order_id?: string; [key: string]: any }; items?: Models.OrderEvent[]; page?: Models.OrderPage }>;
    ordersEventsList(
        paramsOrFirst: { id: string, idQuery?: string, name?: string, actor?: string, idempotencyKey?: string, createdAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { actor?: string; created_at?: string; id?: string; idempotency_key?: string; name?: string; order_id?: string; [key: string]: any }; items?: Models.OrderEvent[]; page?: Models.OrderPage }> {
        let params: { id: string, idQuery?: string, name?: string, actor?: string, idempotencyKey?: string, createdAt?: string, limit?: number, offset?: number, order?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idQuery?: string, name?: string, actor?: string, idempotencyKey?: string, createdAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idQuery: rest[0] as string,
                name: rest[1] as string,
                actor: rest[2] as string,
                idempotencyKey: rest[3] as string,
                createdAt: rest[4] as string,
                limit: rest[5] as number,
                offset: rest[6] as number,
                order: rest[7] as string            
            };
        }
        
        const id = params.id;
        const idQuery = params.idQuery;
        const name = params.name;
        const actor = params.actor;
        const idempotencyKey = params.idempotencyKey;
        const createdAt = params.createdAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/events'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", idQuery);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "actor", actor);
        Client.appendQuery(uri, "idempotency_key", idempotencyKey);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Stop an order from moving while a human sorts something out — a credit check, a suspected fraud, an address nobody can deliver to. It sets a flag with the reason attached, and the flag is deliberately ORTHOGONAL to the lifecycle: the order keeps its status, its payment status and its quantities, and appears on a worklist as 'held' rather than being pushed into a state it will have to come back out of. How far the hold reaches is the tenant's setting on_hold_blocks: shipping only, shipping and cancellation (the credit-check case, where the order must move in neither direction), or nothing at all, which leaves the flag advisory. Holding an order twice is allowed and simply replaces the reason; releasing it is POST /orders/{id}/unhold.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.reason - Why the order is held, in the words the shipping guard quotes back. Null when it is not held — releasing a hold clears it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersHold(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * Stop an order from moving while a human sorts something out — a credit check, a suspected fraud, an address nobody can deliver to. It sets a flag with the reason attached, and the flag is deliberately ORTHOGONAL to the lifecycle: the order keeps its status, its payment status and its quantities, and appears on a worklist as 'held' rather than being pushed into a state it will have to come back out of. How far the hold reaches is the tenant's setting on_hold_blocks: shipping only, shipping and cancellation (the credit-check case, where the order must move in neither direction), or nothing at all, which leaves the flag advisory. Holding an order twice is allowed and simply replaces the reason; releasing it is POST /orders/{id}/unhold.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} reason - Why the order is held, in the words the shipping guard quotes back. Null when it is not held — releasing a hold clears it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersHold(id: string, reason?: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersHold(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/hold'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Take quantities off an order that is otherwise going ahead — three of the ten are discontinued, one line is out of stock and the customer would rather not wait. Each named quantity is booked onto its position as cancelled and guarded against the OPEN quantity (ordered − shipped − cancelled), so nothing already shipped can be cancelled away underneath a shipment. The order's fulfillment_status is re-derived afterwards, and when every position ends up fully cancelled the order itself moves to 'cancelled' — which is how this becomes a full cancel by arithmetic rather than by a second call. Positions are REQUIRED here, unlike on /ship and /return: cancelling an entire order by omitting a field is not something anybody should be able to do by accident; that is what POST /orders/{id}/cancel is for. Read GET /orders/{id}/shippable for the open quantity per position before calling.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {Models.OrderCancelPosition[]} params.positions - The quantities to take off the order. Required here, unlike on /ship and /return: cancelling everything by default is not a thing anybody should be able to do by omission — that is what /cancel is for.
     * @param {string} params.cancelledBy - Who cancelled, as the caller reported it. The Cockpit writes one of 'customer', 'merchant' or 'support', or the text of cancelled_by_other; an API caller may send any text, and this app does not resolve it against a user directory. On a rejection it is NOT the caller's word but the platform's: the approver's contact id on a buyer's own call, the operator's user id when the gateway names one, otherwise null.
     * @param {string} params.cancelledByOther - Who cancelled, in words, when none of the Cockpit's three fits. Filled, it wins over cancelled_by and is stored as written; cancelled_by 'other' without it is a 400.
     * @param {string} params.reason - Why it was cancelled, free text. Mandatory when the tenant sets cancel_requires_reason — for those merchants an unexplained cancellation is refused with a 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersItemsCancel(params: { id: string, positions: Models.OrderCancelPosition[], cancelledBy?: string, cancelledByOther?: string, reason?: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * Take quantities off an order that is otherwise going ahead — three of the ten are discontinued, one line is out of stock and the customer would rather not wait. Each named quantity is booked onto its position as cancelled and guarded against the OPEN quantity (ordered − shipped − cancelled), so nothing already shipped can be cancelled away underneath a shipment. The order's fulfillment_status is re-derived afterwards, and when every position ends up fully cancelled the order itself moves to 'cancelled' — which is how this becomes a full cancel by arithmetic rather than by a second call. Positions are REQUIRED here, unlike on /ship and /return: cancelling an entire order by omitting a field is not something anybody should be able to do by accident; that is what POST /orders/{id}/cancel is for. Read GET /orders/{id}/shippable for the open quantity per position before calling.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {Models.OrderCancelPosition[]} positions - The quantities to take off the order. Required here, unlike on /ship and /return: cancelling everything by default is not a thing anybody should be able to do by omission — that is what /cancel is for.
     * @param {string} cancelledBy - Who cancelled, as the caller reported it. The Cockpit writes one of 'customer', 'merchant' or 'support', or the text of cancelled_by_other; an API caller may send any text, and this app does not resolve it against a user directory. On a rejection it is NOT the caller's word but the platform's: the approver's contact id on a buyer's own call, the operator's user id when the gateway names one, otherwise null.
     * @param {string} cancelledByOther - Who cancelled, in words, when none of the Cockpit's three fits. Filled, it wins over cancelled_by and is stored as written; cancelled_by 'other' without it is a 400.
     * @param {string} reason - Why it was cancelled, free text. Mandatory when the tenant sets cancel_requires_reason — for those merchants an unexplained cancellation is refused with a 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersItemsCancel(id: string, positions: Models.OrderCancelPosition[], cancelledBy?: string, cancelledByOther?: string, reason?: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersItemsCancel(
        paramsOrFirst: { id: string, positions: Models.OrderCancelPosition[], cancelledBy?: string, cancelledByOther?: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(Models.OrderCancelPosition[])?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, positions: Models.OrderCancelPosition[], cancelledBy?: string, cancelledByOther?: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, positions: Models.OrderCancelPosition[], cancelledBy?: string, cancelledByOther?: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                positions: rest[0] as Models.OrderCancelPosition[],
                cancelledBy: rest[1] as string,
                cancelledByOther: rest[2] as string,
                reason: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const positions = params.positions;
        const cancelledBy = params.cancelledBy;
        const cancelledByOther = params.cancelledByOther;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof positions === 'undefined') {
            throw new RevenexxException('Missing required parameter: "positions"');
        }

        const apiPath = '/v1/orders/{id}/items/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof cancelledBy !== 'undefined') {
            apiPayload['cancelled_by'] = cancelledBy;
        }
        if (typeof cancelledByOther !== 'undefined') {
            apiPayload['cancelled_by_other'] = cancelledByOther;
        }
        if (typeof positions !== 'undefined') {
            apiPayload['positions'] = Client.toWireKeys(positions, {"orderItemId":{"wire":"order_item_id","children":null}});
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Payment is the one status dimension this app does not decide for itself: it is FED IN from whatever took the money — the payments app, a PSP webhook relayed by a workflow, or a finance clerk marking an invoice settled. This route writes that word onto the order and records the change as an order.payment_status.changed event carrying the previous value, so the trail shows the sequence and not just the current state. Optionally attach the provider's reference for the transaction it came from as transaction_reference (payment_id, the older name, is still accepted). It takes no money, refunds none and validates nothing about the amount — it records a fact somebody else established, and any of the seven words may follow any other. The other half of auto_complete_on = 'payment': an order that has shipped in full is completed by this call when the status becomes 'paid'.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {OrderPaymentStatus} params.status - The new value of the payment dimension. Whether the order is PAID, and the dimension this app does not decide: it is fed from outside through POST /orders/{id}/payment-status (the payments app or an ERP), and only seeded at place-time from payment.status. Orthogonal to the lifecycle — a completed order can still be open, and a paid one can still be pending.
     * @param {string} params.paymentId - The older name of 'transaction_reference', still accepted and treated the same. Sending both with different values is a 400.
     * @param {string} params.transactionReference - The payment provider's reference for the payment, e.g. its transaction number. MERGED into the order's payment snapshot under 'payment_id' — the rest of the snapshot is left alone — and carried in the order.payment_status.changed event as 'payment_id'. Omitted leaves the snapshot untouched.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersPaymentStatusUpdate(params: { id: string, status: OrderPaymentStatus, paymentId?: string, transactionReference?: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * Payment is the one status dimension this app does not decide for itself: it is FED IN from whatever took the money — the payments app, a PSP webhook relayed by a workflow, or a finance clerk marking an invoice settled. This route writes that word onto the order and records the change as an order.payment_status.changed event carrying the previous value, so the trail shows the sequence and not just the current state. Optionally attach the provider's reference for the transaction it came from as transaction_reference (payment_id, the older name, is still accepted). It takes no money, refunds none and validates nothing about the amount — it records a fact somebody else established, and any of the seven words may follow any other. The other half of auto_complete_on = 'payment': an order that has shipped in full is completed by this call when the status becomes 'paid'.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {OrderPaymentStatus} status - The new value of the payment dimension. Whether the order is PAID, and the dimension this app does not decide: it is fed from outside through POST /orders/{id}/payment-status (the payments app or an ERP), and only seeded at place-time from payment.status. Orthogonal to the lifecycle — a completed order can still be open, and a paid one can still be pending.
     * @param {string} paymentId - The older name of 'transaction_reference', still accepted and treated the same. Sending both with different values is a 400.
     * @param {string} transactionReference - The payment provider's reference for the payment, e.g. its transaction number. MERGED into the order's payment snapshot under 'payment_id' — the rest of the snapshot is left alone — and carried in the order.payment_status.changed event as 'payment_id'. Omitted leaves the snapshot untouched.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersPaymentStatusUpdate(id: string, status: OrderPaymentStatus, paymentId?: string, transactionReference?: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersPaymentStatusUpdate(
        paramsOrFirst: { id: string, status: OrderPaymentStatus, paymentId?: string, transactionReference?: string, idempotencyKey?: string } | string,
        ...rest: [(OrderPaymentStatus)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, status: OrderPaymentStatus, paymentId?: string, transactionReference?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, status: OrderPaymentStatus, paymentId?: string, transactionReference?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                status: rest[0] as OrderPaymentStatus,
                paymentId: rest[1] as string,
                transactionReference: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const status = params.status;
        const paymentId = params.paymentId;
        const transactionReference = params.transactionReference;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof status === 'undefined') {
            throw new RevenexxException('Missing required parameter: "status"');
        }

        const apiPath = '/v1/orders/{id}/payment-status'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof paymentId !== 'undefined') {
            apiPayload['payment_id'] = paymentId;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof transactionReference !== 'undefined') {
            apiPayload['transaction_reference'] = transactionReference;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The other way out of the approval queue, and not a cancellation by another name: /cancel is a buyer or the merchant withdrawing an order, this is an approver saying no to one that waited. A pending order becomes 'cancelled' with every position cancelled in full, a cancellation record of kind 'rejection' is written with the reason and the rejecting person, and order.cancelled goes onto the bus with rejected_by and rejection_reason added. The reason is required. Who rejected is the platform's to state — the buyer's contact, or the operator the gateway names, or null for a system calling as itself — and is never read from the body. The same people may reject as may approve: the back office any pending order; a buyer's own call needs revenexx.orders.approve, reaches only orders of the buyer's own organization, and never the buyer's own order (that one they cancel). A hold does not stop it, and it freezes the addresses as an approval does. A retry is safe: one that died after the order was cancelled but before it was announced finishes the announcement and answers 200, naming whoever rejected it; any caller allowed to reject finishes such an order from what it says, and only its rejecter is then answered 200 — anybody else gets 422 order_not_pending. A second click by the same rejecter while the first is still finishing is answered 200; once finished, rejecting again is 422 order_not_pending. Only an order this route cancelled is finished that way — the order's cancellation_kind says so, written in the same step as the status — and one withdrawn through /cancel or cut down position by position is 422 order_not_pending.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.reason - Why the order is not approved, for the requester to read. Blank is a 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersReject(params: { id: string, reason: string, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * The other way out of the approval queue, and not a cancellation by another name: /cancel is a buyer or the merchant withdrawing an order, this is an approver saying no to one that waited. A pending order becomes 'cancelled' with every position cancelled in full, a cancellation record of kind 'rejection' is written with the reason and the rejecting person, and order.cancelled goes onto the bus with rejected_by and rejection_reason added. The reason is required. Who rejected is the platform's to state — the buyer's contact, or the operator the gateway names, or null for a system calling as itself — and is never read from the body. The same people may reject as may approve: the back office any pending order; a buyer's own call needs revenexx.orders.approve, reaches only orders of the buyer's own organization, and never the buyer's own order (that one they cancel). A hold does not stop it, and it freezes the addresses as an approval does. A retry is safe: one that died after the order was cancelled but before it was announced finishes the announcement and answers 200, naming whoever rejected it; any caller allowed to reject finishes such an order from what it says, and only its rejecter is then answered 200 — anybody else gets 422 order_not_pending. A second click by the same rejecter while the first is still finishing is answered 200; once finished, rejecting again is 422 order_not_pending. Only an order this route cancelled is finished that way — the order's cancellation_kind says so, written in the same step as the status — and one withdrawn through /cancel or cut down position by position is 422 order_not_pending.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} reason - Why the order is not approved, for the requester to read. Blank is a 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReject(id: string, reason: string, idempotencyKey?: string): Promise<Models.Order>;
    ordersReject(
        paramsOrFirst: { id: string, reason: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, reason: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/orders/{id}/reject'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Open a return case: the customer has announced goods are coming back, and this is where that becomes a tracked thing with a return number of its own, drawn from the tenant's return range. Positions are guarded against what actually SHIPPED and is neither back nor already claimed by another open return, so two returns cannot claim the same pieces. Each position carries a `restock` flag saying whether the item is expected to be sellable again — recorded now, acted on only when the return completes. Omitting `positions` registers everything still returnable, the 'the customer sent the whole delivery back' case. Nothing is booked yet: quantity_returned stays where it is and the order does not move — the return starts as 'registered' and travels through receive and complete or reject. Allowed on a completed order, refused on a cancelled one.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.externalId - The key this return case has in the system that owns it — an ERP return order, an RMA portal's case handle. `number` beside it is the return number the customer writes on the parcel; this is what a write-back addresses. Unique per tenant where set. Null for a return registered here. Send it when the case was opened in an RMA portal or an ERP — that system then finds this return again by its own key. The three transitions below do not take it: a return is registered once, and its provenance is set there.
     * @param {object} params.externalRefs - Every OTHER system that knows this return, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {object} params.metadata - Free-form data for the caller — the returns portal's own reference. Stored and returned untouched.
     * @param {Models.OrderReturnPosition[]} params.positions - What is coming back. Omitted = every position with a returnable (shipped, not yet returned) quantity, in full.
     * @param {string} params.reason - Why the goods are coming back, free text as the customer or the desk stated it — the sentence beside the code, not a replacement for it. Also what /reject stores when it is given no resolution out of the published set.
     * @param {string} params.reasonCode - Why the goods are coming back, as a code out of the set THIS TENANT keeps — GET /orders/return-reasons lists them. This is the field a report groups by; `reason` beside it is the sentence somebody wrote about this one return, and the two are separate because 'Damaged', 'damaged' and 'arrived broken' were one reason counted three times. Null on a return registered without one, which is allowed. There is no foreign key behind it: the registration refuses a code the tenant does not keep, and a code retired afterwards leaves the return carrying it rather than breaking it. Read the codes from GET /orders/return-reasons. Lowercased on the way in. A code this tenant does not keep is a 400 that names the ones it does; omit it and the return is registered without a code, which is allowed. Send `reason` beside it for the sentence — the two are not alternatives.
     * @param {boolean} params.restock - The default restock flag for positions that carry none of their own — and the only way to say "put it all back into stock" when the positions are defaulted. It does not restock anything itself: it decides what the completion REPORTS for the orchestrator's inventories.restock call.
     * @param {object} params.sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} params.sourceSyncedAt - When this return was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a return no source owns.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     */
    ordersReturn(params: { id: string, externalId?: string, externalRefs?: object, metadata?: object, positions?: Models.OrderReturnPosition[], reason?: string, reasonCode?: string, restock?: boolean, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.OrderReturn>;
    /**
     * Open a return case: the customer has announced goods are coming back, and this is where that becomes a tracked thing with a return number of its own, drawn from the tenant's return range. Positions are guarded against what actually SHIPPED and is neither back nor already claimed by another open return, so two returns cannot claim the same pieces. Each position carries a `restock` flag saying whether the item is expected to be sellable again — recorded now, acted on only when the return completes. Omitting `positions` registers everything still returnable, the 'the customer sent the whole delivery back' case. Nothing is booked yet: quantity_returned stays where it is and the order does not move — the return starts as 'registered' and travels through receive and complete or reject. Allowed on a completed order, refused on a cancelled one.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} externalId - The key this return case has in the system that owns it — an ERP return order, an RMA portal's case handle. `number` beside it is the return number the customer writes on the parcel; this is what a write-back addresses. Unique per tenant where set. Null for a return registered here. Send it when the case was opened in an RMA portal or an ERP — that system then finds this return again by its own key. The three transitions below do not take it: a return is registered once, and its provenance is set there.
     * @param {object} externalRefs - Every OTHER system that knows this return, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {object} metadata - Free-form data for the caller — the returns portal's own reference. Stored and returned untouched.
     * @param {Models.OrderReturnPosition[]} positions - What is coming back. Omitted = every position with a returnable (shipped, not yet returned) quantity, in full.
     * @param {string} reason - Why the goods are coming back, free text as the customer or the desk stated it — the sentence beside the code, not a replacement for it. Also what /reject stores when it is given no resolution out of the published set.
     * @param {string} reasonCode - Why the goods are coming back, as a code out of the set THIS TENANT keeps — GET /orders/return-reasons lists them. This is the field a report groups by; `reason` beside it is the sentence somebody wrote about this one return, and the two are separate because 'Damaged', 'damaged' and 'arrived broken' were one reason counted three times. Null on a return registered without one, which is allowed. There is no foreign key behind it: the registration refuses a code the tenant does not keep, and a code retired afterwards leaves the return carrying it rather than breaking it. Read the codes from GET /orders/return-reasons. Lowercased on the way in. A code this tenant does not keep is a 400 that names the ones it does; omit it and the return is registered without a code, which is allowed. Send `reason` beside it for the sentence — the two are not alternatives.
     * @param {boolean} restock - The default restock flag for positions that carry none of their own — and the only way to say "put it all back into stock" when the positions are defaulted. It does not restock anything itself: it decides what the completion REPORTS for the orchestrator's inventories.restock call.
     * @param {object} sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} sourceSyncedAt - When this return was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a return no source owns.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturn(id: string, externalId?: string, externalRefs?: object, metadata?: object, positions?: Models.OrderReturnPosition[], reason?: string, reasonCode?: string, restock?: boolean, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.OrderReturn>;
    ordersReturn(
        paramsOrFirst: { id: string, externalId?: string, externalRefs?: object, metadata?: object, positions?: Models.OrderReturnPosition[], reason?: string, reasonCode?: string, restock?: boolean, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (object)?, (Models.OrderReturnPosition[])?, (string)?, (string)?, (boolean)?, (object)?, (string)?, (string)?]    
    ): Promise<Models.OrderReturn> {
        let params: { id: string, externalId?: string, externalRefs?: object, metadata?: object, positions?: Models.OrderReturnPosition[], reason?: string, reasonCode?: string, restock?: boolean, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, externalId?: string, externalRefs?: object, metadata?: object, positions?: Models.OrderReturnPosition[], reason?: string, reasonCode?: string, restock?: boolean, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                externalId: rest[0] as string,
                externalRefs: rest[1] as object,
                metadata: rest[2] as object,
                positions: rest[3] as Models.OrderReturnPosition[],
                reason: rest[4] as string,
                reasonCode: rest[5] as string,
                restock: rest[6] as boolean,
                sourceData: rest[7] as object,
                sourceSyncedAt: rest[8] as string,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const id = params.id;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const metadata = params.metadata;
        const positions = params.positions;
        const reason = params.reason;
        const reasonCode = params.reasonCode;
        const restock = params.restock;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/return'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof positions !== 'undefined') {
            apiPayload['positions'] = Client.toWireKeys(positions, {"orderItemId":{"wire":"order_item_id","children":null}});
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof reasonCode !== 'undefined') {
            apiPayload['reason_code'] = reasonCode;
        }
        if (typeof restock !== 'undefined') {
            apiPayload['restock'] = restock;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What a return dialog needs before it can offer anything: per position, what shipped, what came back, what open returns already claim and what is left to take back, plus one boolean saying whether a return would be accepted at all. Reach for it to offer a line and quantity selection for a partial return instead of subtracting the quantities client-side. It changes nothing and books nothing — it is the question POST /orders/{id}/return answers with an action. The read half of orders.return: the budget per position (shipped − returned − claimed by registered or received returns) and the two guards (cancelled order, pending approval) are the SAME code the return route runs, so what this answers and what that accepts cannot drift. A completed order still answers positions, because goods come back after the sale is over. A discount placed as a position of its own is money, not goods, and is not listed.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnable>}
     */
    ordersReturnable(params: { id: string }): Promise<Models.OrderReturnable>;
    /**
     * What a return dialog needs before it can offer anything: per position, what shipped, what came back, what open returns already claim and what is left to take back, plus one boolean saying whether a return would be accepted at all. Reach for it to offer a line and quantity selection for a partial return instead of subtracting the quantities client-side. It changes nothing and books nothing — it is the question POST /orders/{id}/return answers with an action. The read half of orders.return: the budget per position (shipped − returned − claimed by registered or received returns) and the two guards (cancelled order, pending approval) are the SAME code the return route runs, so what this answers and what that accepts cannot drift. A completed order still answers positions, because goods come back after the sale is over. A discount placed as a position of its own is money, not goods, and is not listed.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnable(id: string): Promise<Models.OrderReturnable>;
    ordersReturnable(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrderReturnable> {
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

        const apiPath = '/v1/orders/{id}/returnable'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Accept the return and close the case: the goods are taken back on the order's books and the settlement is recorded as one of the published words — refunded, credited, replaced and so on. This is the step a refund or a credit note hangs off, and the only step that moves quantity_returned. It does not refund money and does not put stock back itself: the answer's 'restock' array names what the orchestrator should hand to inventories.restock, and payment travels through /payment-status. Once completed the return is final — receive, complete and reject all refuse afterwards. The goods accounting moves here and nowhere else: quantity_returned is booked onto each position, completed_at is stamped by the SERVER, and positions flagged restock are reported back in the answer's 'restock' array for the orchestrator's inventories.restock call. 'resolution' is validated against the settlement words this app publishes (refund, partial_refund, replacement, repair, store_credit — see GET /orders/vocabularies/return-resolutions); anything else is refused rather than stored as a word no reader knows. It is checked before the positions are booked, so a rejected value leaves nothing behind. The refunds of all completed returns of one order together never exceed its grand_total: a refund_total that would cross it is 422 refund_exceeds_order, checked before anything is booked.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {OrderReturnSettlement} params.resolution - How the return was settled. Omitted = settled without recording how.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnCompleted>}
     */
    ordersReturnsComplete(params: { id: string, rid: string, resolution?: OrderReturnSettlement, idempotencyKey?: string }): Promise<Models.OrderReturnCompleted>;
    /**
     * Accept the return and close the case: the goods are taken back on the order's books and the settlement is recorded as one of the published words — refunded, credited, replaced and so on. This is the step a refund or a credit note hangs off, and the only step that moves quantity_returned. It does not refund money and does not put stock back itself: the answer's 'restock' array names what the orchestrator should hand to inventories.restock, and payment travels through /payment-status. Once completed the return is final — receive, complete and reject all refuse afterwards. The goods accounting moves here and nowhere else: quantity_returned is booked onto each position, completed_at is stamped by the SERVER, and positions flagged restock are reported back in the answer's 'restock' array for the orchestrator's inventories.restock call. 'resolution' is validated against the settlement words this app publishes (refund, partial_refund, replacement, repair, store_credit — see GET /orders/vocabularies/return-resolutions); anything else is refused rather than stored as a word no reader knows. It is checked before the positions are booked, so a rejected value leaves nothing behind. The refunds of all completed returns of one order together never exceed its grand_total: a refund_total that would cross it is 422 refund_exceeds_order, checked before anything is booked.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {OrderReturnSettlement} resolution - How the return was settled. Omitted = settled without recording how.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturnCompleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnsComplete(id: string, rid: string, resolution?: OrderReturnSettlement, idempotencyKey?: string): Promise<Models.OrderReturnCompleted>;
    ordersReturnsComplete(
        paramsOrFirst: { id: string, rid: string, resolution?: OrderReturnSettlement, idempotencyKey?: string } | string,
        ...rest: [(string)?, (OrderReturnSettlement)?, (string)?]    
    ): Promise<Models.OrderReturnCompleted> {
        let params: { id: string, rid: string, resolution?: OrderReturnSettlement, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, rid: string, resolution?: OrderReturnSettlement, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                rid: rest[0] as string,
                resolution: rest[1] as OrderReturnSettlement,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const rid = params.rid;
        const resolution = params.resolution;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof rid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rid"');
        }

        const apiPath = '/v1/orders/{id}/returns/{rid}/complete'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{rid}', encodeURIComponent(Client.simpleValue(rid)));
        const apiPayload: Payload = {};
        if (typeof resolution !== 'undefined') {
            apiPayload['resolution'] = resolution;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The goods-in scan: the parcel is physically back, warehouse staff have it in their hands, and nobody has decided yet whether the customer gets their money. It moves the return from 'registered' to 'received' and stamps received_at, which is what separates 'announced' from 'here' on a returns worklist. It books nothing — quantity_returned is written by the complete step and by nothing else — so a return that arrives damaged can still be rejected afterwards. Only a registered return can be received; a second call, or one against a settled return, is a 422. This step is skippable: a return may be completed straight from 'registered' where a merchant does not scan goods in.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     */
    ordersReturnsReceive(params: { id: string, rid: string, data: object, idempotencyKey?: string }): Promise<Models.OrderReturn>;
    /**
     * The goods-in scan: the parcel is physically back, warehouse staff have it in their hands, and nobody has decided yet whether the customer gets their money. It moves the return from 'registered' to 'received' and stamps received_at, which is what separates 'announced' from 'here' on a returns worklist. It books nothing — quantity_returned is written by the complete step and by nothing else — so a return that arrives damaged can still be rejected afterwards. Only a registered return can be received; a second call, or one against a settled return, is a 422. This step is skippable: a return may be completed straight from 'registered' where a merchant does not scan goods in.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnsReceive(id: string, rid: string, data: object, idempotencyKey?: string): Promise<Models.OrderReturn>;
    ordersReturnsReceive(
        paramsOrFirst: { id: string, rid: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (string)?]    
    ): Promise<Models.OrderReturn> {
        let params: { id: string, rid: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, rid: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                rid: rest[0] as string,
                data: rest[1] as object,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const rid = params.rid;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof rid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rid"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/orders/{id}/returns/{rid}/receive'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{rid}', encodeURIComponent(Client.simpleValue(rid)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Close the case against the customer: the goods came back used, outside the window, or were never covered in the first place. The return moves to 'rejected', rejected_at is stamped, and the refusal is recorded either as one of the published refusal words or as a sentence somebody wrote about this one return. The order is untouched — the quantities still count as shipped and not returned, which is the point: a rejected return must leave the books exactly as they were. Rejection is final, and it says nothing about where the physical goods go. Nothing is booked onto the positions. 'resolution' is validated against the refusal words (wear_and_tear, not_returnable); 'reason' stays free text — a sentence about this one return rather than a value out of a set — and is what is stored when no resolution is named.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {string} params.reason - Free-text fallback for 'resolution' — a sentence about this one return, not a value out of the set.
     * @param {OrderReturnRefusal} params.resolution - Why the return was refused.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     */
    ordersReturnsReject(params: { id: string, rid: string, reason?: string, resolution?: OrderReturnRefusal, idempotencyKey?: string }): Promise<Models.OrderReturn>;
    /**
     * Close the case against the customer: the goods came back used, outside the window, or were never covered in the first place. The return moves to 'rejected', rejected_at is stamped, and the refusal is recorded either as one of the published refusal words or as a sentence somebody wrote about this one return. The order is untouched — the quantities still count as shipped and not returned, which is the point: a rejected return must leave the books exactly as they were. Rejection is final, and it says nothing about where the physical goods go. Nothing is booked onto the positions. 'resolution' is validated against the refusal words (wear_and_tear, not_returnable); 'reason' stays free text — a sentence about this one return rather than a value out of a set — and is what is stored when no resolution is named.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} rid - The return id (uuid). It must belong to the order in {id} — a return of another order is a 404, not a cross-order write.
     * @param {string} reason - Free-text fallback for 'resolution' — a sentence about this one return, not a value out of the set.
     * @param {OrderReturnRefusal} resolution - Why the return was refused.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderReturn>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersReturnsReject(id: string, rid: string, reason?: string, resolution?: OrderReturnRefusal, idempotencyKey?: string): Promise<Models.OrderReturn>;
    ordersReturnsReject(
        paramsOrFirst: { id: string, rid: string, reason?: string, resolution?: OrderReturnRefusal, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (OrderReturnRefusal)?, (string)?]    
    ): Promise<Models.OrderReturn> {
        let params: { id: string, rid: string, reason?: string, resolution?: OrderReturnRefusal, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, rid: string, reason?: string, resolution?: OrderReturnRefusal, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                rid: rest[0] as string,
                reason: rest[1] as string,
                resolution: rest[2] as OrderReturnRefusal,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const rid = params.rid;
        const reason = params.reason;
        const resolution = params.resolution;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof rid === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rid"');
        }

        const apiPath = '/v1/orders/{id}/returns/{rid}/reject'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{rid}', encodeURIComponent(Client.simpleValue(rid)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        if (typeof resolution !== 'undefined') {
            apiPayload['resolution'] = resolution;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Book goods out: which positions and how much of each, with the carrier and the tracking code that go to the customer. It draws a delivery-note number from the tenant's delivery range, books quantity_shipped onto every named position, re-derives the order's fulfillment_status from the arithmetic (unfulfilled → partial → fulfilled) and emits order.shipment.created. Omitting `positions` means everything still open, in full, which is the ordinary 'send the rest' case and the only one a UI without a line editor can express; the answer always names the quantities that actually went out. It does not print a label, buy postage or notify anybody — a shipping workflow reacts to the event. Whether a full shipment CLOSES the order is the tenant's call (setting auto_complete_on): 'shipment' completes it here, 'payment' leaves it in_fulfillment until payment_status becomes paid, 'manual' waits for orders.complete. The order.completed event follows the order, so it is only emitted when the order actually completed.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} params.carrier - Who is carrying it, by name — what an ERP or a customer notification reads. Free text: this app neither validates it nor knows the carrier's API. Older and imported shipments carry only this.
     * @param {string} params.carrierCode - The carrier's code as the shipping app keeps it (its carriers' `code`), so shipments can be grouped and named by carrier however the name was spelled. Stored as given: this app does not read the shipping app, so it cannot check that the code exists. Null on shipments booked before the code was recorded, and on any a caller booked with a name only. Send it beside `carrier`: the code is what groups shipments by carrier, the name is what a person and an external system read.
     * @param {string} params.externalId - The key this shipment has in the system that issued it — the ERP's or the warehouse's handle on the delivery. `number` beside it is the DELIVERY NOTE number, which is what a customer asking after their parcel quotes; this is what a write-back addresses. Unique per tenant where set. Null for a shipment booked here. Send it when the delivery was issued elsewhere — `number` then carries that system's delivery-note number and this carries its key. A key another shipment of this tenant holds is a 409.
     * @param {object} params.externalRefs - Every OTHER system that knows this shipment, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {object} params.metadata - Free-form data for the caller — the warehouse system's own reference for this handover. Stored and returned untouched.
     * @param {string} params.number - The DELIVERY NOTE number — drawn from the tenant's delivery range, unique per tenant, and a different series from the order number. A caller may supply its own when the number is issued by the warehouse system instead. Drawn from the 'delivery' range when omitted; supply one only when the number is issued elsewhere.
     * @param {Models.OrderShipmentPosition[]} params.positions - What this shipment carries. Omitted = every position with an open quantity, in full. GET /orders/{id}/shippable answers exactly the budget each one is guarded against.
     * @param {string} params.shippedAt - When the goods actually left. Defaults to now, and a caller may backdate it — a shipment booked on Monday for a Friday handover says Friday.
     * @param {object} params.sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} params.sourceSyncedAt - When this shipment was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a shipment no source owns.
     * @param {string} params.trackingCode - The consignment number the carrier issued. Free text: every carrier formats it differently and this app stores whatever it is given.
     * @param {string} params.trackingUrl - Where a human can follow the parcel. Supplied by the caller — this app does not build it, because only the caller knows the carrier's tracking address.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderShipmentCreated>}
     */
    ordersShip(params: { id: string, carrier?: string, carrierCode?: string, externalId?: string, externalRefs?: object, metadata?: object, number?: string, positions?: Models.OrderShipmentPosition[], shippedAt?: string, sourceData?: object, sourceSyncedAt?: string, trackingCode?: string, trackingUrl?: string, idempotencyKey?: string }): Promise<Models.OrderShipmentCreated>;
    /**
     * Book goods out: which positions and how much of each, with the carrier and the tracking code that go to the customer. It draws a delivery-note number from the tenant's delivery range, books quantity_shipped onto every named position, re-derives the order's fulfillment_status from the arithmetic (unfulfilled → partial → fulfilled) and emits order.shipment.created. Omitting `positions` means everything still open, in full, which is the ordinary 'send the rest' case and the only one a UI without a line editor can express; the answer always names the quantities that actually went out. It does not print a label, buy postage or notify anybody — a shipping workflow reacts to the event. Whether a full shipment CLOSES the order is the tenant's call (setting auto_complete_on): 'shipment' completes it here, 'payment' leaves it in_fulfillment until payment_status becomes paid, 'manual' waits for orders.complete. The order.completed event follows the order, so it is only emitted when the order actually completed.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {string} carrier - Who is carrying it, by name — what an ERP or a customer notification reads. Free text: this app neither validates it nor knows the carrier's API. Older and imported shipments carry only this.
     * @param {string} carrierCode - The carrier's code as the shipping app keeps it (its carriers' `code`), so shipments can be grouped and named by carrier however the name was spelled. Stored as given: this app does not read the shipping app, so it cannot check that the code exists. Null on shipments booked before the code was recorded, and on any a caller booked with a name only. Send it beside `carrier`: the code is what groups shipments by carrier, the name is what a person and an external system read.
     * @param {string} externalId - The key this shipment has in the system that issued it — the ERP's or the warehouse's handle on the delivery. `number` beside it is the DELIVERY NOTE number, which is what a customer asking after their parcel quotes; this is what a write-back addresses. Unique per tenant where set. Null for a shipment booked here. Send it when the delivery was issued elsewhere — `number` then carries that system's delivery-note number and this carries its key. A key another shipment of this tenant holds is a 409.
     * @param {object} externalRefs - Every OTHER system that knows this shipment, keyed by system name — a second ERP, a procurement platform, a portal. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document, so look the row up by `external_id` and read this off the answer.
     * @param {object} metadata - Free-form data for the caller — the warehouse system's own reference for this handover. Stored and returned untouched.
     * @param {string} number - The DELIVERY NOTE number — drawn from the tenant's delivery range, unique per tenant, and a different series from the order number. A caller may supply its own when the number is issued by the warehouse system instead. Drawn from the 'delivery' range when omitted; supply one only when the number is issued elsewhere.
     * @param {Models.OrderShipmentPosition[]} positions - What this shipment carries. Omitted = every position with an open quantity, in full. GET /orders/{id}/shippable answers exactly the budget each one is guarded against.
     * @param {string} shippedAt - When the goods actually left. Defaults to now, and a caller may backdate it — a shipment booked on Monday for a Friday handover says Friday.
     * @param {object} sourceData - What the source said about this row, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model, so they survive a round trip instead of being lost on the first edit. Nothing here reads it, and no transition clears it.
     * @param {string} sourceSyncedAt - When this shipment was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — an edit made here does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a shipment no source owns.
     * @param {string} trackingCode - The consignment number the carrier issued. Free text: every carrier formats it differently and this app stores whatever it is given.
     * @param {string} trackingUrl - Where a human can follow the parcel. Supplied by the caller — this app does not build it, because only the caller knows the carrier's tracking address.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderShipmentCreated>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersShip(id: string, carrier?: string, carrierCode?: string, externalId?: string, externalRefs?: object, metadata?: object, number?: string, positions?: Models.OrderShipmentPosition[], shippedAt?: string, sourceData?: object, sourceSyncedAt?: string, trackingCode?: string, trackingUrl?: string, idempotencyKey?: string): Promise<Models.OrderShipmentCreated>;
    ordersShip(
        paramsOrFirst: { id: string, carrier?: string, carrierCode?: string, externalId?: string, externalRefs?: object, metadata?: object, number?: string, positions?: Models.OrderShipmentPosition[], shippedAt?: string, sourceData?: object, sourceSyncedAt?: string, trackingCode?: string, trackingUrl?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (object)?, (object)?, (string)?, (Models.OrderShipmentPosition[])?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.OrderShipmentCreated> {
        let params: { id: string, carrier?: string, carrierCode?: string, externalId?: string, externalRefs?: object, metadata?: object, number?: string, positions?: Models.OrderShipmentPosition[], shippedAt?: string, sourceData?: object, sourceSyncedAt?: string, trackingCode?: string, trackingUrl?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, carrier?: string, carrierCode?: string, externalId?: string, externalRefs?: object, metadata?: object, number?: string, positions?: Models.OrderShipmentPosition[], shippedAt?: string, sourceData?: object, sourceSyncedAt?: string, trackingCode?: string, trackingUrl?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                carrier: rest[0] as string,
                carrierCode: rest[1] as string,
                externalId: rest[2] as string,
                externalRefs: rest[3] as object,
                metadata: rest[4] as object,
                number: rest[5] as string,
                positions: rest[6] as Models.OrderShipmentPosition[],
                shippedAt: rest[7] as string,
                sourceData: rest[8] as object,
                sourceSyncedAt: rest[9] as string,
                trackingCode: rest[10] as string,
                trackingUrl: rest[11] as string,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const id = params.id;
        const carrier = params.carrier;
        const carrierCode = params.carrierCode;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const metadata = params.metadata;
        const number = params.number;
        const positions = params.positions;
        const shippedAt = params.shippedAt;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const trackingCode = params.trackingCode;
        const trackingUrl = params.trackingUrl;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/orders/{id}/ship'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof carrier !== 'undefined') {
            apiPayload['carrier'] = carrier;
        }
        if (typeof carrierCode !== 'undefined') {
            apiPayload['carrier_code'] = carrierCode;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        if (typeof positions !== 'undefined') {
            apiPayload['positions'] = Client.toWireKeys(positions, {"orderItemId":{"wire":"order_item_id","children":null}});
        }
        if (typeof shippedAt !== 'undefined') {
            apiPayload['shipped_at'] = shippedAt;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof trackingCode !== 'undefined') {
            apiPayload['tracking_code'] = trackingCode;
        }
        if (typeof trackingUrl !== 'undefined') {
            apiPayload['tracking_url'] = trackingUrl;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * What a shipment dialog needs before it can offer anything: the open quantity per position, and one boolean saying whether a shipment would be accepted at all. Reach for it to fill a picking screen or to decide whether a 'create shipment' button is enabled, instead of subtracting the quantities client-side. It changes nothing and books nothing — it is the question POST /orders/{id}/ship answers with an action. The read half of orders.ship. The open quantity per position and the two guards (cancelled/completed order, hold) are the SAME code the ship route runs, so what this answers and what that accepts cannot drift — a client subtracting the quantities itself eventually offers a shipment the server refuses, or one it should have refused. 'shippable' is false with a 'blocked_reason' when the order is held, cancelled, completed, still pending approval or has nothing open. A discount placed as a position of its own is money, not goods, and is not listed.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderShippable>}
     */
    ordersShippable(params: { id: string }): Promise<Models.OrderShippable>;
    /**
     * What a shipment dialog needs before it can offer anything: the open quantity per position, and one boolean saying whether a shipment would be accepted at all. Reach for it to fill a picking screen or to decide whether a 'create shipment' button is enabled, instead of subtracting the quantities client-side. It changes nothing and books nothing — it is the question POST /orders/{id}/ship answers with an action. The read half of orders.ship. The open quantity per position and the two guards (cancelled/completed order, hold) are the SAME code the ship route runs, so what this answers and what that accepts cannot drift — a client subtracting the quantities itself eventually offers a shipment the server refuses, or one it should have refused. 'shippable' is false with a 'blocked_reason' when the order is held, cancelled, completed, still pending approval or has nothing open. A discount placed as a position of its own is money, not goods, and is not listed.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrderShippable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersShippable(id: string): Promise<Models.OrderShippable>;
    ordersShippable(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrderShippable> {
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

        const apiPath = '/v1/orders/{id}/shippable'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The whole of the release: the flag comes off, the reason is cleared, and an order.unheld event says the order may move again. Whatever the hold was blocking — shipping, and cancellation on tenants configured that way — is accepted from this call on. It restores nothing else and skips nothing: the order continues from exactly the status and quantities it had when it was held, and any shipping that was due meanwhile still has to be done by hand. An order that is not on hold answers 422 rather than pretending to release one, so this is safe to give to a worklist and not to a loop that calls it blindly.
     *
     * @param {string} params.id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     */
    ordersUnhold(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.Order>;
    /**
     * The whole of the release: the flag comes off, the reason is cleared, and an order.unheld event says the order may move again. Whatever the hold was blocking — shipping, and cancellation on tenants configured that way — is accepted from this call on. It restores nothing else and skips nothing: the order continues from exactly the status and quantities it had when it was held, and any shipping that was due meanwhile still has to be done by hand. An order that is not on hold answers 422 rather than pretending to release one, so this is safe to give to a worklist and not to a loop that calls it blindly.
     *
     * @param {string} id - The order id (uuid). This segment reaches a uuid column: an order NUMBER is not accepted here — filter GET /orders by ?number= to resolve one.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Order>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    ordersUnhold(id: string, data: object, idempotencyKey?: string): Promise<Models.Order>;
    ordersUnhold(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.Order> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/orders/{id}/unhold'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
