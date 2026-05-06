import { io, type Socket } from 'socket.io-client'
import type { ReactNode } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { notification } from 'antd'

import { SOCKET_EVENTS } from '@/sockets/events'
import type { DnxSocketContextValue } from '@/sockets/socket-context'
import { SocketContext } from '@/sockets/socket-context'
import { dnxApi } from '@/store/api/dnxApi'
import { useAppDispatch } from '@/store/hooks'
import { upsertDevices } from '@/store/slices/deviceSlice'
import { pushNotification } from '@/store/slices/notificationSlice'
import { applyAthletePatch, applySessionSnapshot } from '@/store/slices/sessionSlice'
import type { AlertEventPayload, AthleteSocketPayload, DeviceStatusPayload, SessionUpdatePayload } from '@/types/socket'

import { mockLiveSessions, mockStations } from '@/utils/mockData'

function varySessions(rows: SessionUpdatePayload['sessions']) {
  return rows.map((r) => ({
    ...r,
    heartRate: Math.min(190, Math.max(72, r.heartRate + Math.round((Math.random() - 0.45) * 8))),
    sessionSeconds: r.sessionSeconds + Math.floor(Math.random() * 4) + 1,
    loadScore: Math.min(100, Math.max(12, r.loadScore + Math.round((Math.random() - 0.45) * 3))),
    recoveryScore: Math.min(98, Math.max(40, r.recoveryScore + Math.round((Math.random() - 0.52) * 2))),
    fatigue: Math.min(94, Math.max(8, r.fatigue + Math.round((Math.random() - 0.48) * 2))),
  }))
}

export function SocketProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  const [socket, setSocket] = useState<Socket | null>(null)
  const [connected, setConnected] = useState(false)
  const mockTimerRef = useRef<number | null>(null)
  const demoMode = !import.meta.env.VITE_SOCKET_URL

  useEffect(() => {
    if (demoMode) {
      mockTimerRef.current = window.setInterval(() => {
        const sessions = varySessions(structuredClone(mockLiveSessions))
        dispatch(
          applySessionSnapshot({
            sessions,
            stationsOnline: mockStations.length,
          }),
        )
        const pick = sessions[Math.floor(Math.random() * sessions.length)]
        dispatch(
          applyAthletePatch({
            athleteId: pick.athleteId,
            patch: {
              heartRate: pick.heartRate,
              loadScore: pick.loadScore,
              sessionSeconds: pick.sessionSeconds,
              status: pick.status,
            },
          }),
        )
      }, 2400)

      return () => {
        if (mockTimerRef.current) window.clearInterval(mockTimerRef.current)
      }
    }

    const url = import.meta.env.VITE_SOCKET_URL
    if (!url) return
    const s = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 800,
      reconnectionDelayMax: 8000,
    })
    queueMicrotask(() => setSocket(s))

    const onConnect = () => setConnected(true)
    const onDisconnect = () => setConnected(false)

    const onSession = (payload: SessionUpdatePayload) => dispatch(applySessionSnapshot(payload))
    const onAthlete = (payload: AthleteSocketPayload) => dispatch(applyAthletePatch(payload))
    const onDevice = (payload: DeviceStatusPayload) => dispatch(upsertDevices(payload.devices))
    const onRanking = () => {
      dispatch(dnxApi.util.invalidateTags(['Rankings']))
    }
    const onAlert = (payload: AlertEventPayload) => {
      dispatch(
        pushNotification({
          ...payload,
          id: payload.id || `sock-${Date.now()}`,
          read: payload.read ?? false,
          createdAt: payload.createdAt || new Date().toISOString(),
        }),
      )
      const desc = payload.message
      if (payload.severity === 'error') notification.error({ message: payload.title, description: desc })
      else if (payload.severity === 'warning') notification.warning({ message: payload.title, description: desc })
      else if (payload.severity === 'success')
        notification.success({ message: payload.title, description: desc })
      else notification.info({ message: payload.title, description: desc })
    }

    s.on('connect', onConnect)
    s.on('disconnect', onDisconnect)
    s.on(SOCKET_EVENTS.sessionUpdate, onSession)
    s.on(SOCKET_EVENTS.athleteUpdate, onAthlete)
    s.on(SOCKET_EVENTS.deviceStatus, onDevice)
    s.on(SOCKET_EVENTS.rankingUpdate, onRanking)
    s.on(SOCKET_EVENTS.alertEvent, onAlert)

    return () => {
      s.off('connect', onConnect)
      s.off('disconnect', onDisconnect)
      s.off(SOCKET_EVENTS.sessionUpdate, onSession)
      s.off(SOCKET_EVENTS.athleteUpdate, onAthlete)
      s.off(SOCKET_EVENTS.deviceStatus, onDevice)
      s.off(SOCKET_EVENTS.rankingUpdate, onRanking)
      s.off(SOCKET_EVENTS.alertEvent, onAlert)
      s.disconnect()
      queueMicrotask(() => {
        setSocket(null)
        setConnected(false)
      })
    }
  }, [demoMode, dispatch])

  const value = useMemo<DnxSocketContextValue>(
    () => ({
      socket,
      connected,
      demoMode,
    }),
    [socket, connected, demoMode],
  )

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
}
