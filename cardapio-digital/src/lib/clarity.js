import Clarity from '@microsoft/clarity'

export const initClarity = (projectId) => {
  if (import.meta.env.VITE_CLARITY_ENABLED === 'false') {
    console.info('[Clarity] desligado.')
    return
  }

  if (!projectId) {
    console.warn('[Clarity] VITE_CLARITY_PROJECT_ID não encontrada.')
    return
  }

  Clarity.init(projectId)

  if (import.meta.env.DEV) {
    window.clarity = Clarity
  }
}
