// Opens the résumé viewer from anywhere on the page.
export const openResume = () => window.dispatchEvent(new Event('resume:open'))
