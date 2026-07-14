<template>
  <article class="chart-card">
    <header class="chart-card__header">
      <div class="chart-card__title">
        <span class="panel-icon" aria-hidden="true"><i :data-lucide="icon"></i></span>
        <div>
          <h2>{{ title }}</h2>
          <p>{{ subtitle }}</p>
        </div>
      </div>
      <span class="data-tag">示例数据</span>
    </header>
    <div ref="chart" class="chart-canvas" :aria-label="`${title}图表`"></div>
  </article>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'EChartPanel',
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: 'chart-column' },
    option: { type: Object, required: true }
  },
  data () {
    return { chart: null, observer: null }
  },
  mounted () {
    this.chart = echarts.init(this.$refs.chart)
    this.chart.setOption(this.option)
    this.observer = new ResizeObserver(() => this.chart && this.chart.resize())
    this.observer.observe(this.$refs.chart)
  },
  watch: {
    option: {
      deep: true,
      handler (value) {
        if (this.chart) this.chart.setOption(value, true)
      }
    }
  },
  beforeDestroy () {
    if (this.observer) this.observer.disconnect()
    if (this.chart) this.chart.dispose()
  }
}
</script>
