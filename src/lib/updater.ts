import { App } from '@capacitor/app'
import { CapacitorHttp, registerPlugin } from '@capacitor/core'
import { isNative } from './native'

const REPO = 'GusHRSGH/organizacao-credito'
const DOWNLOAD_PREFIX = `https://github.com/${REPO}/releases/download/`
const CHECKED_KEY = 'oc:update-checked'
const SKIPPED_KEY = 'oc:update-skipped'
const CHECK_EVERY_MS = 6 * 60 * 60 * 1000

interface ApkInstallerPlugin {
  canInstall(): Promise<{ allowed: boolean }>
  openInstallSettings(): Promise<void>
  installFromUrl(options: { url: string }): Promise<void>
  addListener(event: 'progress', listener: (data: { percent: number }) => void): Promise<{ remove: () => Promise<void> }>
}
const ApkInstaller = registerPlugin<ApkInstallerPlugin>('ApkInstaller')

export interface UpdateInfo { version: string; build: number; url: string; notes: string }

/** Número da versão no formato "v1.N" (N é o número da execução do robô, o mesmo do versionCode do APK). */
export function parseBuild(tag: string) {
  const match = tag.match(/^v?\d+\.(\d+)$/)
  return match ? Number(match[1]) : null
}

/** Escolhe da Release o APK do próprio repositório, ignorando qualquer outro endereço. */
export function pickApk(assets: Array<{ name?: string; browser_download_url?: string }>) {
  return assets.find((asset) => /^(organizacao-credito|cadence)-[\d.]+\.apk$/.test(asset.name ?? '') && (asset.browser_download_url ?? '').startsWith(DOWNLOAD_PREFIX))?.browser_download_url ?? null
}

export async function currentBuild() {
  const info = await App.getInfo()
  return Number(info.build) || 0
}

/** Consulta a última Release; devolve a atualização se for mais nova que a instalada. */
export async function checkForUpdate(force = false): Promise<UpdateInfo | null> {
  if (!isNative) return null
  try {
    const last = Number(localStorage.getItem(CHECKED_KEY) ?? 0)
    if (!force && Date.now() - last < CHECK_EVERY_MS) return null
  } catch { /* segue sem cache */ }
  const release = await latestRelease()
  try { localStorage.setItem(CHECKED_KEY, String(Date.now())) } catch { /* ignora */ }
  const build = parseBuild(release.tag_name ?? '')
  const url = pickApk(release.assets ?? [])
  if (build === null || !url) return null
  if (build <= await currentBuild()) return null
  try { if (!force && localStorage.getItem(SKIPPED_KEY) === String(build)) return null } catch { /* ignora */ }
  return { version: release.tag_name!.replace(/^v/, ''), build, url, notes: release.body ?? '' }
}

export const skipUpdate = (build: number) => { try { localStorage.setItem(SKIPPED_KEY, String(build)) } catch { /* ignora */ } }

export async function installUpdate(info: UpdateInfo, onProgress: (percent: number) => void) {
  const allowed = (await ApkInstaller.canInstall()).allowed
  if (!allowed) { await ApkInstaller.openInstallSettings(); throw new Error('Ative "Permitir desta fonte" para o app, volte e toque em Atualizar de novo.') }
  const listener = await ApkInstaller.addListener('progress', (data) => onProgress(data.percent))
  try { await ApkInstaller.installFromUrl({ url: info.url }) } finally { await listener.remove() }
}

type Release = { tag_name?: string; body?: string; assets?: Array<{ name?: string; browser_download_url?: string }> }

/**
 * Última Release. A API do GitHub libera poucas consultas por hora por IP, e na rede do celular o IP é
 * dividido com muita gente; quando ela recusa, o app segue o redirecionamento da página "releases/latest"
 * (que não tem esse limite) e monta o endereço do APK pelo nome padrão.
 */
async function latestRelease(): Promise<Release> {
  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { accept: 'application/vnd.github+json' } })
    if (response.ok) return await response.json() as Release
  } catch { /* tenta pelo outro caminho */ }
  try {
    const page = await CapacitorHttp.get({ url: `https://github.com/${REPO}/releases/latest` })
    const tag = (page.url ?? '').match(/\/releases\/tag\/(v?\d+\.\d+)$/)?.[1]
    if (page.status >= 200 && page.status < 400 && tag) {
      const name = `organizacao-credito-${tag.replace(/^v/, '')}.apk`
      return { tag_name: tag, body: '', assets: [{ name, browser_download_url: `${DOWNLOAD_PREFIX}${tag}/${name}` }] }
    }
  } catch { /* cai no erro abaixo */ }
  throw new Error('Não consegui consultar as versões no GitHub. Confira a internet e tente de novo daqui a pouco.')
}
