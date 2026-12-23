import { createApp } from 'vue'
import { applyThemeToDocument, getTheme, syncScoreboardBottomChrome } from './themes/config'
import { DEFAULT_THEME_ID } from './types/game'
import './style.css'
import App from './App.vue'

function readPersistedState(): { themeId: string; bottomPlayer: 'A' | 'B' } {
  try {
    const raw = localStorage.getItem('ping-pang-state')
    if (raw) {
      const parsed = JSON.parse(raw) as { themeId?: string; sidesSwapped?: boolean }
      const themeId = parsed.themeId ?? DEFAULT_THEME_ID
      const bottomPlayer: 'A' | 'B' = parsed.sidesSwapped ? 'A' : 'B'
      return { themeId, bottomPlayer }
    }
  } catch {
    /* ignore */
  }
  return { themeId: DEFAULT_THEME_ID, bottomPlayer: 'B' }
}

const boot = readPersistedState()
const swapped = boot.bottomPlayer === 'A'
const bootTheme = getTheme(boot.themeId)
applyThemeToDocument(bootTheme, {
  headerPlayer: swapped ? 'B' : 'A',
  bottomPlayer: boot.bottomPlayer,
})
syncScoreboardBottomChrome(bootTheme, boot.bottomPlayer)

createApp(App).mount('#app')
