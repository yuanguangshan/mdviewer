/**
 * 只做「静态找错」，不做风格检查。
 *
 * 目的是拦住在运行时才会暴露的低级错误 —— 例如给 streamAiApi 加参数时用字符串
 * 替换误伤到另一个没有该参数的函数，直到用户点那个按钮才 ReferenceError。
 * node --check 只查语法，node --test 只覆盖 lib/ 里的纯函数，这类 bug 两处都漏。
 *
 * 刻意只开 4 条零误报、高信号的规则：
 *   no-undef       未声明变量（本文件的首要目标）
 *   no-redeclare   大文件里重名的顶层变量/函数
 *   no-dupe-keys   对象字面量重复键（SHORTCUTS / TEXT_ACTIONS 这类表最容易手滑）
 *   no-unreachable return/throw 后面的死代码
 *
 * 不开 no-use-before-define：本项目大量「函数在前、let/const 状态在后」，
 * 开了会瞬间刷出上百条误报（连函数体内的前向引用也算）。等以后按 SECTION
 * 拆成多个原生脚本时再考虑。
 */
export default [
  {
    files: ['**/*.js'],
    ignores: ['vendor/**', 'node_modules/**', 'workers/**', 'tests/**'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: {
        // 浏览器
        window: 'readonly', document: 'readonly', navigator: 'readonly',
        location: 'readonly', history: 'readonly', localStorage: 'readonly',
        sessionStorage: 'readonly', indexedDB: 'readonly', caches: 'readonly',
        console: 'readonly', setTimeout: 'readonly', clearTimeout: 'readonly',
        setInterval: 'readonly', clearInterval: 'readonly', requestAnimationFrame: 'readonly',
        cancelAnimationFrame: 'readonly', fetch: 'readonly', Response: 'readonly',
        Request: 'readonly', Headers: 'readonly', URL: 'readonly', URLSearchParams: 'readonly',
        Blob: 'readonly', File: 'readonly', FileReader: 'readonly', FormData: 'readonly',
        AbortController: 'readonly', AbortSignal: 'readonly', TextEncoder: 'readonly',
        TextDecoder: 'readonly', Worker: 'readonly', Event: 'readonly', CustomEvent: 'readonly',
        MutationObserver: 'readonly', IntersectionObserver: 'readonly', ResizeObserver: 'readonly',
        getComputedStyle: 'readonly', matchMedia: 'readonly', alert: 'readonly',
        confirm: 'readonly', prompt: 'readonly', Image: 'readonly', Audio: 'readonly',
        AudioContext: 'readonly', webkitAudioContext: 'readonly', btoa: 'readonly',
        atob: 'readonly', crypto: 'readonly', performance: 'readonly', queueMicrotask: 'readonly',
        DOMParser: 'readonly', XMLSerializer: 'readonly', Notification: 'readonly',
        CompressionStream: 'readonly', DecompressionStream: 'readonly', structuredClone: 'readonly',
        CSS: 'readonly', HTMLElement: 'readonly', Node: 'readonly', Range: 'readonly',
        Selection: 'readonly', ClipboardEvent: 'readonly', DragEvent: 'readonly',
        // 第三方（按需懒加载或 vendor 里预打包的全局）
        marked: 'readonly', hljs: 'readonly', DOMPurify: 'readonly', mermaid: 'readonly',
        katex: 'readonly', html2pdf: 'readonly', jsQR: 'readonly', Cube: 'readonly',
        min2phase: 'readonly', JSZip: 'readonly',
        // 少数只在浏览器里存在、但不算「标准全局对象」的 API
        innerWidth: 'readonly', innerHeight: 'readonly', NodeFilter: 'readonly',
        requestIdleCallback: 'readonly', cancelIdleCallback: 'readonly',
        createImageBitmap: 'readonly', IDBKeyRange: 'readonly', IDBTransaction: 'readonly',
        // Node 侧（ops/、scripts/ 下的脚本）
        process: 'readonly', require: 'readonly', module: 'writable', exports: 'writable',
        __dirname: 'readonly', __filename: 'readonly', Buffer: 'readonly',
        // Service Worker 侧（sw.js）
        self: 'readonly', clients: 'readonly', skipWaiting: 'readonly',
        registration: 'readonly', importScripts: 'readonly',
      },
    },
    rules: {
      'no-undef': 'error',
      'no-redeclare': 'error',
      'no-dupe-keys': 'error',
      'no-unreachable': 'error',
    },
  },
  // .mjs 走 ESM：脚本类（check-version / sync-version 等）是 import/export 风格，
  // 用 script 模式解析会直接报 Parsing error。
  {
    files: ['**/*.mjs'],
    ignores: ['vendor/**', 'node_modules/**'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { process: 'readonly', console: 'readonly', Buffer: 'readonly' },
    },
    rules: {
      'no-undef': 'error',
      'no-redeclare': 'error',
      'no-dupe-keys': 'error',
      'no-unreachable': 'error',
    },
  },
];
