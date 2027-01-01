import { buildPages, renderPage, ensureFont, pageSize, renderScale } from './engine/index.js'
import { createT, getLang } from '../../shared/i18n.js'

/**
 * 打印预览窗口：
 * 接收主进程转发的工程数据 -> 按 A4 2 倍分辨率渲染所有页 -> 通知主进程显示窗口
 * 支持缩放（适应页宽 / 40%~200%）、页码跟随滚动，可直接弹出系统打印对话框
 */

let lang = 'zh'
let t = (key) => key

// 渲染分辨率与打印/导出一致（2x = 192DPI）
const PRINT_DPR = 2
// A4 宽度在 96DPI 下的像素值（210mm），用于"适应页宽"计算
const A4_W_PX = 794
const ZOOM_MIN = 0.4
const ZOOM_MAX = 2
const ZOOM_STEP = 0.1

const scroll = document.getElementById('scroll')
const pagesEl = document.getElementById('pages')
const btnPrint = document.getElementById('btn-print')
const zoomLabel = document.getElementById('zoom-label')
const pageIndicator = document.getElementById('page-indicator')
const progressEl = document.getElementById('progress')
const progressText = document.getElementById('progress-text')
const progressBar = document.getElementById('progress-bar')

let totalPages = 0
let zoom = 1
let fitWidth = true // 默认适应页宽
// 渲染批次令牌：新数据到达时递增，旧批次在下一个让出点直接退出
let renderToken = 0

function applyZoom() {
  if (fitWidth) {
    zoom = Math.min(2, Math.max(ZOOM_MIN, (scroll.clientWidth - 48) / A4_W_PX))
  }
  pagesEl.style.zoom = zoom
  zoomLabel.textContent = `${Math.round(zoom * 100)}%`
  updateIndicator()
}

function updateIndicator() {
  if (!totalPages) return
  const center = scroll.scrollTop + scroll.clientHeight * 0.35
  const scrollTop = scroll.getBoundingClientRect().top
  let current = 1
  Array.prototype.forEach.call(pagesEl.children, (page, i) => {
    const top = page.getBoundingClientRect().top - scrollTop + scroll.scrollTop
    if (top <= center) current = i + 1
  })
  pageIndicator.textContent = t('preview.page', { current, total: totalPages })
}

function showProgress(text, percent) {
  progressEl.hidden = false
  progressText.textContent = text
  progressBar.value = percent
}

function hideProgress() {
  progressEl.hidden = true
}

/** 让出一帧，给浏览器绘制进度遮罩与滚动留出时间 */
function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()))
}

function applyStaticI18n() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n)
  })
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle)
  })
  document.title = t('preview.title')
}

// 先拿到系统语言再渲染，保证页码等动态文案首帧即正确
const localeReady = window.api.getLocale().then((locale) => {
  lang = getLang(locale)
  t = createT(locale)
  applyStaticI18n()
})

// 当前文档的渲染上下文与已渲染页（虚拟滚动：只保留可视区附近的画布）
let renderCtx = null
const renderedPages = new Map()
let observer = null
// 打印期间禁止回收画布：打印对话框读的是当前 DOM，缺页会打成空白
let printing = false

/** 为指定页创建并绘制画布（已渲染则跳过） */
function renderPageAt(index) {
  if (!renderCtx || renderedPages.has(index)) return
  const holder = pagesEl.children[index]
  if (!holder) return
  const { pages, settings, lang, scale, width, height } = renderCtx
  holder.textContent = ''
  const canvas = document.createElement('canvas')
  canvas.width = width * scale
  canvas.height = height * scale
  const ctx = canvas.getContext('2d')
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  renderPage(lang, ctx, pages[index], settings, index, pages.length, lang)
  holder.appendChild(canvas)
  renderedPages.set(index, canvas)
}

/** 回收离屏页的画布，避免长文档把每页约 14MB 的像素缓冲全部留在内存里 */
function dropPageAt(index) {
  const canvas = renderedPages.get(index)
  if (!canvas) return
  canvas.remove()
  renderedPages.delete(index)
}

function setupObserver() {
  if (observer) observer.disconnect()
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const index = Number(entry.target.dataset.index)
        if (entry.isIntersecting) renderPageAt(index)
        else if (!printing) dropPageAt(index)
      }
    },
    // 上下各预渲染约 1.2 屏，滚动时不出现空白
    { root: scroll, rootMargin: '120% 0px' }
  )
  Array.prototype.forEach.call(pagesEl.children, (el) => observer.observe(el))
}

/** 打印前把全部页画出来：系统打印对话框只认当前 DOM 内容 */
async function renderAllPages() {
  const total = totalPages
  const CHUNK = 5
  printing = true
  btnPrint.disabled = true
  showProgress(t('preview.preparing'), 0)
  await nextFrame()
  for (let i = 0; i < total; i++) {
    renderPageAt(i)
    if ((i + 1) % CHUNK === 0 || i === total - 1) {
      showProgress(
        t('preview.rendering', { current: i + 1, total }),
        Math.round(((i + 1) / total) * 100)
      )
      await nextFrame()
    }
  }
  hideProgress()
  btnPrint.disabled = false
}

window.api.onPrintData(async (data) => {
  const token = ++renderToken
  try {
    await localeReady
    if (token !== renderToken) return
    // 主进程转发的是 { lang, settings }，按字帖类型选择引擎
    const lang = data && data.lang === 'cn' ? 'cn' : 'en'
    const settings = (data && data.settings) || {}
    await ensureFont(lang, settings)
    await document.fonts.ready
    if (token !== renderToken) return

    // 大文档排版本身也耗时，先显示遮罩并让出一帧
    btnPrint.disabled = true
    showProgress(t('preview.preparing'), 0)
    await nextFrame()

    const pages = buildPages(lang, settings)
    const { width, height } = pageSize(lang)
    if (token !== renderToken) return

    if (observer) {
      observer.disconnect()
      observer = null
    }
    renderedPages.clear()
    pagesEl.innerHTML = ''
    totalPages = pages.length
    pageIndicator.textContent = ''

    // 先按 A4 尺寸铺好占位，画布按可视区按需创建
    for (let i = 0; i < pages.length; i++) {
      const pageDiv = document.createElement('div')
      pageDiv.className = 'pdf-page'
      pageDiv.dataset.index = String(i)
      pagesEl.appendChild(pageDiv)
    }

    renderCtx = { pages, settings, lang, scale: renderScale(lang, PRINT_DPR), width, height }
    setupObserver()

    // 首次至少画出首页，避免窗口显示瞬间空白
    renderPageAt(0)
    await nextFrame()
    if (token !== renderToken) return

    scroll.scrollTop = 0
    applyZoom()
    hideProgress()
    btnPrint.disabled = false
    window.api.printRendered()
  } catch (err) {
    if (token !== renderToken) return
    hideProgress()
    btnPrint.disabled = false
    console.error('打印预览页面渲染失败', err)
    // 上报主进程，避免其一直等待 print:rendered 直到超时
    window.api.printError(err && err.message ? err.message : String(err))
  }
})

btnPrint.onclick = async () => {
  btnPrint.disabled = true
  try {
    await renderAllPages()
  } catch (err) {
    console.error('打印前渲染失败', err)
    printing = false
    btnPrint.disabled = false
    return
  }
  window.api.previewPrint()
  // 对话框关闭后恢复按钮，并把再次离屏的画布回收
  setTimeout(() => {
    btnPrint.disabled = false
    printing = false
    for (const index of [...renderedPages.keys()]) {
      const el = pagesEl.children[index]
      const top = el ? el.offsetTop : 0
      if (
        top < scroll.scrollTop - scroll.clientHeight ||
        top > scroll.scrollTop + scroll.clientHeight * 2
      ) {
        dropPageAt(index)
      }
    }
  }, 3000)
}

document.getElementById('zoom-in').onclick = () => {
  fitWidth = false
  zoom = Math.min(ZOOM_MAX, Math.round((zoom + ZOOM_STEP) * 10) / 10)
  applyZoom()
}

document.getElementById('zoom-out').onclick = () => {
  fitWidth = false
  zoom = Math.max(ZOOM_MIN, Math.round((zoom - ZOOM_STEP) * 10) / 10)
  applyZoom()
}

document.getElementById('zoom-fit').onclick = () => {
  fitWidth = true
  applyZoom()
}

scroll.addEventListener('scroll', updateIndicator)
window.addEventListener('resize', () => {
  if (fitWidth) applyZoom()
})

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.close()
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
    e.preventDefault()
    btnPrint.click()
  }
})
