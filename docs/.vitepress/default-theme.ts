export function setDefaultTheme() {
  const key = 'vitepress-theme-appearance'
  if (localStorage.getItem(key) === null) localStorage.setItem(key, 'light')
}
