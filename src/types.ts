export const ORDER_STATUSES = [
  { key: 'CREATED', label: 'Created' },
  { key: 'FINDING_RIDER', label: 'Finding rider' },
  { key: 'ASSIGNED', label: 'Assigned' },
  { key: 'PICKED_UP', label: 'Picked up' },
  { key: 'DELIVERED', label: 'Delivered' },
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]['key']

export interface OrderStatusCounts {
  total: number
  counts: Record<OrderStatus, number>
}
