/**
 * 汇总生产依赖的许可声明，生成 resources/THIRD_PARTY_NOTICES.txt
 *
 * 依据 package-lock.json 里非 dev 的包，逐个读取 node_modules 下的 package.json
 * 与许可文件（LICENSE / LICENSE.txt / COPYING 等），拼成随包分发的声明文件。
 * 由 `npm run licenses` 触发，产物随 electron-builder extraResources 一起打包。
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf-8'))
const LICENSE_FILES = [
  'LICENSE',
  'LICENSE.md',
  'LICENSE.txt',
  'LICENCE',
  'LICENCE.md',
  'COPYING',
  'COPYING.md',
  'COPYING.txt'
]

function readLicense(dir) {
  for (const name of LICENSE_FILES) {
    const file = path.join(dir, name)
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf-8').trim()
  }
  return ''
}

const entries = []
for (const [key, meta] of Object.entries(lock.packages || {})) {
  if (!key || meta.dev || meta.link) continue
  const dir = path.join(root, key)
  const pkgFile = path.join(dir, 'package.json')
  const pkg = fs.existsSync(pkgFile) ? JSON.parse(fs.readFileSync(pkgFile, 'utf-8')) : {}
  const name = pkg.name || key.replace(/^.*node_modules\//, '')
  const version = pkg.version || meta.version || ''
  const license = pkg.license || meta.license || '未声明'
  entries.push({ name, version, license, text: readLicense(dir) })
}

entries.sort((a, b) => a.name.localeCompare(b.name))

const lines = [
  '钟毓字帖生成器 - 第三方组件许可声明',
  '',
  '本文件由 scripts/collect-licenses.mjs 依据 package-lock.json 自动生成，',
  '列出随应用分发的第三方运行依赖及其许可。',
  ''
]

for (const item of entries) {
  lines.push('='.repeat(78))
  lines.push(`${item.name} ${item.version} — ${item.license}`)
  lines.push('='.repeat(78))
  lines.push(item.text || `（该软件包未随附许可文件，许可类型见其 package.json：${item.license}）`)
  lines.push('')
}

const out = path.join(root, 'resources', 'THIRD_PARTY_NOTICES.txt')
fs.writeFileSync(out, lines.join('\n'), 'utf-8')
console.log(`已生成 ${path.relative(root, out)}：${entries.length} 个第三方组件`)
for (const item of entries) console.log(`  - ${item.name} ${item.version} (${item.license})`)
