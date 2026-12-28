export enum OrderCheckoutBlockCode {
    UnorderablePosition = 'unorderable_position',
    NothingOrderable = 'nothing_orderable',
    ProvisionalPrice = 'provisional_price',
    TooManyPositions = 'too_many_positions',
    NoShippingMethod = 'no_shipping_method',
    NoPaymentMethod = 'no_payment_method',
    PermissionDenied = 'permission_denied',
}