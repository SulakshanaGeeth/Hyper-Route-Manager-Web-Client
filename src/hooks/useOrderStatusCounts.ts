import { useEffect, useState } from 'react'
import type { OrderStatusCounts } from '../types'

const RETRY_MS = 5000

/**
 * Live order counts. Updates arrive over a WebSocket; while it is disconnected,
 * the REST endpoint is used instead and the socket is retried.
 */
export function useOrderStatusCounts() {
  const [data, setData] = useState<OrderStatusCounts | null>(null)
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let socket: WebSocket
    let retry: number | undefined
    let stopped = false
    let connected = false

    const apply = (next: OrderStatusCounts) => {
      setData(next)
      setUpdatedAt(new Date())
    }

    const fetchOnce = async () => {
      try {
        const response = await fetch('/api/orders/status-counts')
        if (!response.ok) return
        const next: OrderStatusCounts = await response.json()
        // A socket snapshot is newer than a slow REST reply
        if (!stopped && !connected) apply(next)
      } catch {
        // Service unreachable: keep the last values and try again later
      }
    }

    const connect = () => {
      const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
      socket = new WebSocket(`${protocol}://${window.location.host}/ws/order-status`)
      socket.onopen = () => {
        connected = true
        setLive(true)
      }
      socket.onmessage = (event) => apply(JSON.parse(event.data))
      socket.onclose = () => {
        connected = false
        if (stopped) return
        setLive(false)
        void fetchOnce()
        retry = window.setTimeout(connect, RETRY_MS)
      }
    }

    void fetchOnce()
    connect()

    return () => {
      stopped = true
      window.clearTimeout(retry)
      socket.close()
    }
  }, [])

  return { data, updatedAt, live }
}
