import { useCallback, useState } from 'react'
import { monthRangeKeys } from '@/lib/dates'
import { friendlyError } from '@/lib/errorMessages'
import { reportError } from '@/lib/security'
import { EMPTY_DAY_STATUS, getDayStatusData, type DayStatusData } from '@/services/dayStatusService'
import { getNotifications } from '@/services/notificationService'
import {
  getAttendanceRange, getEntryLimit, getPresentationRange, getStudents, getToleranceSettings, type ToleranceSettings,
} from '@/services/schoolService'
import type { AttendanceRecord, NotificationRecord, PresentationRecord, Student } from '@/types'

export function useAttendanceWorkspace() {
  const [students, setStudents] = useState<Student[]>([])
  const [records, setRecords] = useState<AttendanceRecord[]>([])
  const [presentationRecords, setPresentationRecords] = useState<PresentationRecord[]>([])
  const [notifications, setNotifications] = useState<NotificationRecord[]>([])
  const [entryLimit, setEntryLimit] = useState('07:45')
  const [toleranceSettings, setToleranceSettings] = useState<ToleranceSettings>({ enabled: false, minutes: 5 })
  const [loadingData, setLoadingData] = useState(true)
  const [dataError, setDataError] = useState('')
  const [dayStatus, setDayStatus] = useState<DayStatusData>(EMPTY_DAY_STATUS)

  const reloadData = useCallback(async (showLoading = true) => {
    if (showLoading) setLoadingData(true)
    setDataError('')
    try {
      const range = monthRangeKeys()
      const [studentData, attendanceData, presentationData, notificationData, limit, tolerance] = await Promise.all([
        getStudents(),
        getAttendanceRange(range.from, range.to),
        getPresentationRange(range.from, range.to),
        getNotifications(),
        getEntryLimit(),
        getToleranceSettings(),
      ])
      setStudents(studentData)
      setRecords(attendanceData)
      setPresentationRecords(presentationData)
      setNotifications(notificationData)
      setEntryLimit(limit)
      setToleranceSettings(tolerance)
      setDayStatus(await getDayStatusData(range.from, range.to).catch((error) => {
        reportError('Attendance', error)
        return EMPTY_DAY_STATUS
      }))
    } catch (error) {
      reportError('Attendance', error)
      setDataError(friendlyError(error, 'No se pudieron cargar los datos locales/remotos.'))
    } finally {
      if (showLoading) setLoadingData(false)
    }
  }, [])

  return {
    students, setStudents, records, setRecords, presentationRecords, setPresentationRecords,
    notifications, setNotifications, entryLimit, setEntryLimit, toleranceSettings, setToleranceSettings,
    loadingData, dataError, setDataError, dayStatus, setDayStatus, reloadData,
  }
}
