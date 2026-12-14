import { createContext, useContext } from 'react'
export const English = createContext(false)
export const useCopy = () => {
  const en = useContext(English)
  return (zh: string, english: string) => (en ? english : zh)
}
export const pages = ['home', 'about', 'experience', 'projects', 'contact'] as const
export type Page = (typeof pages)[number]
export const sections = pages.slice(1)
export type Navigate = (page: Page) => void
export function useTitles() {
  const t = useCopy()
  return [
    t('个人介绍', 'ABOUT'),
    t('项目经历', 'EXPERIENCE'),
    t('个人项目', 'PROJECTS'),
    t('联系方式', 'CONTACT'),
  ]
}
export const pic = (id: string) => './assets/collage/' + id + '.png'
export function Cut({ id, kind = '' }: { id: string; kind?: string }) {
  return <img className={'cut ' + kind} src={pic(id)} alt="" draggable={false} />
}
export function noise(n: number) {
  const value = Math.sin(n * 123.456 + 19.25) * 43758.545
  return (value - Math.floor(value)) * 2 - 1
}
// Keep four irregular edges independent, including at tiny label sizes.
export function paper(seed: number) {
  const edge = (i: number) =>
    (1.9 + noise(i + seed) * 0.53 + Math.sin(i * 0.24) * 0.48 + Math.sin(i * 0.055) * 0.74).toFixed(2)
  const pts = []
  for (let j = 0; j < 4; j++) {
    const count = j % 2 ? 60 : 240
    for (let i = 0; i < count; i++) {
      const along = ((i / count) * 100).toFixed(2) + '%'
      const inward = edge(i + j * 321) + '%'
      const far = 'calc(100% - ' + inward + ')'
      pts.push(
        [
          along + ' ' + inward,
          far + ' ' + along,
          'calc(100% - ' + along + ') ' + far,
          inward + ' calc(100% - ' + along + ')',
        ][j],
      )
    }
  }
  return 'polygon(' + pts.join(',') + ')'
}
