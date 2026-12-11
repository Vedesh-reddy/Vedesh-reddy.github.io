import { track } from './analytics.js'

// Opens the résumé viewer from anywhere on the page.
export const openResume = () => {
  track('resume_open')
  window.dispatchEvent(new Event('resume:open'))
}
