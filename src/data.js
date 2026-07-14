export const kpis = [
  { key: 'projects', label: '签约项目数', value: '1,248', unit: '个', month: '+86个', yoy: '+12.6%', mom: '+8.9%', icon: 'briefcase-business', tone: 'blue' },
  { key: 'contract', label: '签约金额', value: '58.6', unit: '亿元', month: '+4.2亿元', yoy: '+9.8%', mom: '-3.1%', icon: 'file-signature', tone: 'indigo' },
  { key: 'revenue', label: '收入确认', value: '49.2', unit: '亿元', month: '+3.6亿元', yoy: '+14.2%', mom: '+5.7%', icon: 'badge-japanese-yen', tone: 'cyan', note: '今年可列 32.8亿元' },
  { key: 'cost', label: '成本列支', value: '25.88', unit: '亿元', month: '+2.89亿元', yoy: '+12.3%', mom: '+4.1%', icon: 'receipt-text', tone: 'orange' },
  { key: 'profit', label: '项目毛利额', value: '6.92', unit: '亿元', month: '+0.71亿元', yoy: '+11.5%', mom: '+2.4%', icon: 'chart-no-axes-combined', tone: 'green' },
  { key: 'arrears', label: '欠费余额', value: '2.38', unit: '亿元', month: '-0.12亿元', yoy: '-6.4%', mom: '-4.8%', icon: 'triangle-alert', tone: 'red' }
]

export const projects = [
  { name: '越秀区政府政务云项目', contract: 1680, revenue: 1320, cost: 1080, profit: 240, arrears: 220 },
  { name: '深圳南山区智慧园区项目', contract: 1520, revenue: 1180, cost: 930, profit: 250, arrears: 145 },
  { name: '东莞松山湖工业互联网项目', contract: 1460, revenue: 1050, cost: 860, profit: 190, arrears: 138 },
  { name: '佛山市政务数据中台项目', contract: 1380, revenue: 980, cost: 900, profit: 80, arrears: 186 },
  { name: '惠州大亚湾视频安防项目', contract: 1290, revenue: 920, cost: 730, profit: 190, arrears: 126 },
  { name: '中山市智慧教育云项目', contract: 1180, revenue: 860, cost: 670, profit: 190, arrears: 92 },
  { name: '江门市数字乡村平台项目', contract: 1100, revenue: 780, cost: 620, profit: 160, arrears: 118 },
  { name: '茂名市智慧医疗平台项目', contract: 1020, revenue: 720, cost: 560, profit: 160, arrears: 84 },
  { name: '汕头市城市运行中心项目', contract: 980, revenue: 690, cost: 540, profit: 150, arrears: 104 },
  { name: '湛江港口5G专网项目', contract: 940, revenue: 640, cost: 490, profit: 150, arrears: 70 },
  { name: '珠海横琴政企云项目', contract: 900, revenue: 610, cost: 470, profit: 140, arrears: 62 },
  { name: '清远市应急指挥平台项目', contract: 860, revenue: 590, cost: 510, profit: 80, arrears: 96 },
  { name: '肇庆市智慧交通项目', contract: 820, revenue: 560, cost: 430, profit: 130, arrears: 80 },
  { name: '揭阳市政务外网升级项目', contract: 780, revenue: 520, cost: 420, profit: 100, arrears: 74 },
  { name: '梅州市农业大数据项目', contract: 720, revenue: 480, cost: 390, profit: 90, arrears: 66 }
]

export const projectMetrics = [
  { key: 'contract', title: '签约额 Top 10', subtitle: '按项目签约金额排名', icon: 'file-signature', color: '#0f62fe' },
  { key: 'revenue', title: '收入确认 Top 10', subtitle: '按项目收入确认金额排名', icon: 'badge-japanese-yen', color: '#0072c3' },
  { key: 'cost', title: '成本列支 Top 10', subtitle: '按项目累计列支金额排名', icon: 'receipt-text', color: '#ff832b' },
  { key: 'profit', title: '项目毛利额 Top 10', subtitle: '按项目毛利额排名', icon: 'chart-no-axes-combined', color: '#24a148' },
  { key: 'arrears', title: '欠费余额 Top 10', subtitle: '高风险项目优先展示', icon: 'triangle-alert', color: '#da1e28' }
]

export const cityNames = ['深圳', '广州', '东莞', '佛山', '惠州', '中山', '江门', '茂名', '汕头', '湛江', '珠海', '清远', '肇庆', '揭阳', '梅州', '韶关', '阳江', '潮州', '汕尾', '河源', '云浮', '省中心']

const currentRevenue = [4.2, 3.9, 2.5, 2.3, 1.8, 1.6, 1.5, 1.4, 1.3, 1.2, 1.15, 1.08, 1.02, 0.96, 0.91, 0.86, 0.8, 0.74, 0.68, 0.61, 0.54, 1.75]
const profit = [0.96, 0.88, 0.55, 0.49, 0.4, 0.34, 0.32, 0.3, 0.27, 0.25, 0.23, 0.22, 0.2, 0.19, 0.18, 0.17, 0.15, 0.14, 0.12, 0.11, 0.09, 0.36]

const buildPrevious = (values, offset) => values.map((value, index) => Number((value / (1.06 + ((index + offset) % 5) * 0.015)).toFixed(3)))

export const cityMetrics = [
  { key: 'projects', title: '签约项目数', unit: '个', icon: 'briefcase-business', current: [132, 126, 91, 87, 70, 62, 56, 54, 51, 49, 46, 44, 43, 41, 40, 39, 36, 34, 31, 29, 26, 58] },
  { key: 'contract', title: '签约金额', unit: '亿元', icon: 'file-signature', current: [7.5, 7.1, 4.8, 4.4, 3.5, 2.9, 2.7, 2.6, 2.4, 2.3, 2.2, 2, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4, 1.2, 1.1, 0.9, 3.1] },
  { key: 'revenue', title: '收入确认', unit: '亿元', icon: 'badge-japanese-yen', current: currentRevenue.map(value => Number((value * 1.5).toFixed(2))) },
  { key: 'cost', title: '成本列支', unit: '亿元', icon: 'receipt-text', current: currentRevenue.map((value, index) => Number((value - profit[index]).toFixed(2))) },
  { key: 'profit', title: '项目毛利额', unit: '亿元', icon: 'chart-no-axes-combined', current: profit },
  { key: 'arrears', title: '欠费余额', unit: '亿元', icon: 'triangle-alert', current: [0.31, 0.28, 0.18, 0.16, 0.14, 0.13, 0.12, 0.11, 0.1, 0.095, 0.09, 0.085, 0.08, 0.075, 0.07, 0.065, 0.06, 0.055, 0.05, 0.045, 0.04, 0.135] }
].map((metric, index) => ({ ...metric, previous: buildPrevious(metric.current, index) }))
