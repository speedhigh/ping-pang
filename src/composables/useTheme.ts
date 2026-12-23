import { THEMES, applyThemeToDocument, getTheme } from '../themes/config'

export function useTheme(options: {
  themeId: ComputedRef<string>
  setThemeId: (id: string) => void
  sidesSwapped?: ComputedRef<boolean>
}) {
  watchEffect(() => {
    const theme = getTheme(options.themeId.value)
    const swapped = options.sidesSwapped?.value ?? false
    const headerPlayer = swapped ? 'B' : 'A'
    const bottomPlayer = swapped ? 'A' : 'B'
    applyThemeToDocument(theme, { headerPlayer, bottomPlayer })
  })

  return {
    themes: THEMES,
    themeId: options.themeId,
    setThemeId: options.setThemeId,
  }
}
