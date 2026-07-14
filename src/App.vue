<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="brand-block">
        <span class="brand-mark" aria-hidden="true"><i data-lucide="chart-spline"></i></span>
        <div>
          <strong>广东电信项目经营看数</strong>
          <span>产数运营BU · 业财驾驶舱</span>
        </div>
      </div>
      <div class="topbar-meta">
        <span><i data-lucide="calendar-days" aria-hidden="true"></i>2026年1-6月</span>
        <span><i data-lucide="building-2" aria-hidden="true"></i>21个地市及省中心</span>
      </div>
      <button class="icon-button" type="button" aria-label="刷新数据" title="刷新数据"><i data-lucide="refresh-cw"></i></button>
    </header>

    <main class="dashboard">
      <section class="kpi-grid" aria-label="核心经营指标">
        <KpiCard v-for="item in kpis" :key="item.key" :item="item" />
      </section>

      <nav class="view-tabs" aria-label="看数维度">
        <button type="button" :class="{ active: activeTab === 'project' }" @click="setTab('project')">
          <i data-lucide="folder-kanban" aria-hidden="true"></i>项目维度
        </button>
        <button type="button" :class="{ active: activeTab === 'city' }" @click="setTab('city')">
          <i data-lucide="map" aria-hidden="true"></i>地市维度
        </button>
      </nav>

      <section v-if="activeTab === 'project'" class="project-grid" aria-label="项目Top 10排名">
        <EChartPanel
          v-for="metric in projectMetrics"
          :key="metric.key"
          class="project-chart"
          :title="metric.title"
          :subtitle="metric.subtitle"
          :icon="metric.icon"
          :option="projectOption(metric)"
        />
      </section>

      <section v-else class="city-grid" aria-label="地市经营对比">
        <EChartPanel
          v-for="metric in cityMetrics"
          :key="metric.key"
          :title="metric.title"
          subtitle="上年同期、本期与本期趋势"
          :icon="metric.icon"
          :option="cityOption(metric)"
        />
      </section>
    </main>
  </div>
</template>

<script>
import { createIcons, icons } from 'lucide'
import KpiCard from './components/KpiCard.vue'
import EChartPanel from './components/EChartPanel.vue'
import { kpis, projects, projectMetrics, cityNames, cityMetrics } from './data'

export default {
  name: 'App',
  components: { KpiCard, EChartPanel },
  data () {
    return {
      activeTab: 'project',
      kpis,
      projectMetrics,
      cityMetrics
    }
  },
  mounted () {
    this.refreshIcons()
  },
  updated () {
    this.refreshIcons()
  },
  methods: {
    refreshIcons () {
      this.$nextTick(() => createIcons({ icons, attrs: { width: 17, height: 17, 'stroke-width': 1.8 } }))
    },
    setTab (tab) {
      this.activeTab = tab
    },
    projectOption (metric) {
      const rows = [...projects].sort((a, b) => b[metric.key] - a[metric.key]).slice(0, 10)
      return {
        animationDuration: 420,
        color: [metric.color],
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: '#161616',
          borderWidth: 0,
          textStyle: { color: '#ffffff', fontSize: 12 },
          formatter: params => `${params[0].name}<br/>${metric.title.replace(' Top 10', '')}：${Number(params[0].value).toLocaleString('zh-CN')}万元`
        },
        grid: { top: 8, right: 56, bottom: 8, left: 138, containLabel: false },
        xAxis: {
          type: 'value',
          axisLabel: { color: '#6f6f6f', fontSize: 11 },
          splitLine: { lineStyle: { color: '#e8edf5' } },
          axisLine: { show: false },
          axisTick: { show: false }
        },
        yAxis: {
          type: 'category',
          inverse: true,
          data: rows.map(row => row.name),
          axisLabel: { color: '#393939', fontSize: 11, width: 124, overflow: 'truncate' },
          axisLine: { show: false },
          axisTick: { show: false }
        },
        series: [{
          type: 'bar',
          barWidth: 10,
          data: rows.map((row, index) => ({
            value: row[metric.key],
            itemStyle: { color: index < 3 ? metric.color : '#78a9ff' }
          })),
          label: {
            show: true,
            position: 'right',
            color: '#393939',
            fontSize: 11,
            formatter: params => `${Number(params.value).toLocaleString('zh-CN')}万`
          }
        }]
      }
    },
    cityOption (metric) {
      return {
        animationDuration: 420,
        color: ['#a6c8ff', '#4f72e6', '#0f62fe'],
        tooltip: {
          trigger: 'axis',
          backgroundColor: '#161616',
          borderWidth: 0,
          textStyle: { color: '#ffffff', fontSize: 12 },
          valueFormatter: value => `${value}${metric.unit}`
        },
        legend: {
          top: 2,
          right: 8,
          itemWidth: 12,
          itemHeight: 8,
          textStyle: { color: '#525252', fontSize: 11 },
          data: ['上年同期', '本期', '本期趋势']
        },
        grid: { top: 38, right: 20, bottom: 76, left: 52 },
        xAxis: {
          type: 'category',
          data: cityNames,
          axisLabel: { interval: 0, rotate: 48, color: '#525252', fontSize: 10, margin: 14 },
          axisLine: { lineStyle: { color: '#c6c6c6' } },
          axisTick: { alignWithLabel: true, lineStyle: { color: '#c6c6c6' } }
        },
        yAxis: {
          type: 'value',
          name: metric.unit,
          nameTextStyle: { color: '#6f6f6f', fontSize: 11 },
          axisLabel: { color: '#6f6f6f', fontSize: 10 },
          splitLine: { lineStyle: { color: '#e8edf5' } },
          axisLine: { show: false },
          axisTick: { show: false }
        },
        series: [
          { name: '上年同期', type: 'bar', data: metric.previous, barWidth: 8, itemStyle: { color: '#a6c8ff' } },
          { name: '本期', type: 'bar', data: metric.current, barWidth: 8, itemStyle: { color: '#4f72e6' } },
          { name: '本期趋势', type: 'line', data: metric.current, smooth: 0.2, symbol: 'circle', symbolSize: 5, lineStyle: { width: 2, color: '#0f62fe' }, itemStyle: { color: '#0f62fe', borderColor: '#ffffff', borderWidth: 1 } }
        ]
      }
    }
  }
}
</script>
