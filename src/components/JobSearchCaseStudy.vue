<script setup>
// 案例：把每天在 104／1111 找職缺、整理到 Google Sheet 的流程寫成 Claude Code Skill
const SKILL_NAME = 'frontend-job-search-tw'

const TRIGGER = '幫我查今天的職缺'

const PROBLEM =
  '找工作時，每天要在 104、1111 用好幾個關鍵字、好幾個地區各搜一輪。' +
  '同一個職缺常在兩個平台重複出現，標題也看不出真正的年資和技術要求，' +
  '得一篇篇點開 JD 才知道，最後還要自己整理進表格。' +
  '這些步驟每天都一樣，判斷標準也固定，所以我把它寫成 Claude Code 的 Skill。'

const PIPELINE_STEPS = [
  {
    cmd: 'search',
    desc: '用 Claude in Chrome 打開 104、1111，依地區與期間（今天／三天／一週）搜尋 Vue、React、前端等關鍵字',
  },
  {
    cmd: 'filter',
    desc: '先用標題排除全端、資深、後端職缺，再打開完整 JD；欄位和內文寫的年資不一致時，採用比較嚴格的那個',
  },
  {
    cmd: 'evaluate',
    desc: '依我訂的標準分成四個等級，並寫下適合的原因與風險',
  },
  {
    cmd: 'dedupe',
    desc: '用職缺 ID 去重；104 和 1111 刊登的同一個職缺，用公司加職稱比對，只留一筆',
  },
  {
    cmd: 'sheet',
    desc: '依地區分頁寫進 Google Sheet，評估等級用條件式格式自動上色',
  },
]

// tint：在淺色、深色主題下都看得出來的半透明底色
const EVALUATION_LEVELS = [
  {
    label: '優先投遞',
    rule: 'Vue 為主或框架不限、1–2 年、沒有明顯風險',
    tint: 'rgba(34, 197, 94, 0.14)',
    dot: '#22c55e',
  },
  {
    label: '最值得一試',
    rule: '和設計／UI 背景很合，但有一個風險（如要 3 年、TypeScript 必備）',
    tint: 'rgba(249, 115, 22, 0.14)',
    dot: '#f97316',
  },
  {
    label: '可以試',
    rule: '有風險但可以投，如只用 React、派遣、偏 jQuery',
    tint: 'transparent',
    dot: 'var(--color-muted)',
  },
  {
    label: '已排除',
    rule: '偏全端、要求 3–5 年以上、技術方向不符',
    tint: 'transparent',
    dot: 'var(--color-border)',
  },
]

const GUARDRAILS = [
  '只查詢與整理，不在網站上收藏、應徵或投遞任何職缺',
  '每次請求間隔 2.5–4 秒，遇到錯誤回應就停下來回報',
  '投遞狀態、面試狀態欄留給我自己填，AI 不能改',
]

const TAKEAWAY =
  'AI 負責重複的搜尋和整理；「這個職缺適不適合我」的判斷標準是我寫的，投不投也是我決定。' +
  '寫這個 Skill 最花心思的不是讓 AI 去開網頁，而是把平常憑感覺做的判斷，' +
  '拆成 AI 能照著執行、我也能回頭檢查的規則。'
</script>

<template>
  <article
    class="overflow-hidden rounded-xl"
    :style="{
      border: '1px solid var(--color-border)',
      backgroundColor: 'var(--color-surface)',
    }"
  >
    <!-- 標題列 -->
    <header
      class="px-5 py-4"
      :style="{ borderBottom: '1px solid var(--color-border)' }"
    >
      <p class="font-mono text-sm">
        <span :style="{ color: 'var(--color-accent)' }">~/.claude/skills/</span
        >{{ SKILL_NAME }}
      </p>
      <p class="mt-2 text-base">
        一句話，從 104／1111 搜尋到整理進 Google Sheet
      </p>
      <p
        class="mt-3 text-sm leading-relaxed"
        :style="{ color: 'var(--color-muted)' }"
      >
        {{ PROBLEM }}
      </p>
    </header>

    <div class="space-y-8 px-5 py-6">
      <!-- 流程 -->
      <section>
        <p class="font-mono text-sm">
          <span :style="{ color: 'var(--color-accent)' }">&gt;</span>
          {{ TRIGGER }}
        </p>
        <ol class="mt-4 space-y-3">
          <li
            v-for="(step, index) in PIPELINE_STEPS"
            :key="step.cmd"
            class="grid gap-1 sm:grid-cols-[120px_1fr] sm:gap-4"
          >
            <p
              class="font-mono text-sm"
              :style="{ color: 'var(--color-accent)' }"
            >
              <span :style="{ color: 'var(--color-muted)' }"
                >{{ String(index + 1).padStart(2, '0') }}
              </span>
              {{ step.cmd }}
            </p>
            <p
              class="text-sm leading-relaxed"
              :style="{ color: 'var(--color-muted)' }"
            >
              {{ step.desc }}
            </p>
          </li>
        </ol>
      </section>

      <!-- 評估等級 -->
      <section>
        <p
          class="font-mono text-xs"
          :style="{ color: 'var(--color-muted)' }"
        >
          // 評估標準（寫進試算表的 H 欄）
        </p>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
          <li
            v-for="level in EVALUATION_LEVELS"
            :key="level.label"
            class="rounded-lg px-4 py-3"
            :style="{
              border: '1px solid var(--color-border)',
              backgroundColor: level.tint,
            }"
          >
            <p class="flex items-center gap-2 text-sm">
              <span
                aria-hidden="true"
                class="inline-block h-2 w-2 rounded-full"
                :style="{ backgroundColor: level.dot }"
              />
              {{ level.label }}
            </p>
            <p
              class="mt-1 text-xs leading-relaxed"
              :style="{ color: 'var(--color-muted)' }"
            >
              {{ level.rule }}
            </p>
          </li>
        </ul>
      </section>

      <!-- 界線 -->
      <section>
        <p
          class="font-mono text-xs"
          :style="{ color: 'var(--color-muted)' }"
        >
          // 我給 AI 的界線
        </p>
        <ul
          class="mt-3 space-y-1 text-sm leading-relaxed"
          :style="{ color: 'var(--color-muted)' }"
        >
          <li v-for="rule in GUARDRAILS" :key="rule">· {{ rule }}</li>
        </ul>
      </section>

      <!-- 心得 -->
      <p
        class="pl-4 text-sm leading-relaxed"
        :style="{ borderLeft: '2px solid var(--color-accent)' }"
      >
        {{ TAKEAWAY }}
      </p>
    </div>
  </article>
</template>
