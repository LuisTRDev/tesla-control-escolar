import { useEffect, type RefObject } from 'react'
import { hasOpenOverlay, isTypingTarget } from '@/lib/shortcuts'

type Options = {
  searchRef: RefObject<HTMLInputElement>
  openHelp: () => void
  openQuickMode: () => void
  openSyncPanel: () => void
}

export function useAttendanceShortcuts({ searchRef, openHelp, openQuickMode, openSyncPanel }: Options) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target) || hasOpenOverlay()) return
      if (event.key === '/') {
        event.preventDefault()
        searchRef.current?.focus()
      } else if (event.key === '?') {
        event.preventDefault()
        openHelp()
      } else if (event.key === 'q' || event.key === 'Q') {
        event.preventDefault()
        openQuickMode()
      } else if (event.key === 's' || event.key === 'S') {
        event.preventDefault()
        openSyncPanel()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchRef, openHelp, openQuickMode, openSyncPanel])
}
