<template>
  <article class="kpi-card" :class="`tone-${item.tone}`">
    <div class="kpi-card__head">
      <span>{{ item.label }}</span>
      <span class="icon-box" aria-hidden="true"><i :data-lucide="item.icon"></i></span>
    </div>
    <div class="kpi-card__value">{{ item.value }}<small>{{ item.unit }}</small></div>
    <div v-if="item.note" class="kpi-card__note">{{ item.note }}</div>
    <div class="kpi-card__month"><span>本月新增</span><strong>{{ item.month }}</strong></div>
    <div class="kpi-card__delta">
      <span>同比 <b>{{ item.yoy }}</b></span>
      <span>环比 <b>{{ item.mom }}</b></span>
    </div>
  </article>
</template>

<script>
export default {
  name: 'KpiCard',
  props: {
    item: { type: Object, required: true }
  }
}
</script>
