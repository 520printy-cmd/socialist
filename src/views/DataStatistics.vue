<template>
  <div class="data-statistics">
    <div class="header">
      <h1>数据统计与分析</h1>
      <el-button type="primary" @click="exportData">
        <i class="el-icon-download"></i> 导出数据
      </el-button>
    </div>
    
    <div class="filters">
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 300px; margin-right: 10px"
      ></el-date-picker>
      <el-select v-model="platformFilter" placeholder="选择平台" style="width: 150px; margin-right: 10px">
        <el-option label="全部平台" value=""></el-option>
        <el-option label="Facebook" value="facebook"></el-option>
        <el-option label="Instagram" value="instagram"></el-option>
        <el-option label="Twitter" value="twitter"></el-option>
        <el-option label="TikTok" value="tiktok"></el-option>
        <el-option label="LinkedIn" value="linkedin"></el-option>
        <el-option label="WordPress" value="wordpress"></el-option>
        <el-option label="Pinterest" value="pinterest"></el-option>
        <el-option label="YouTube" value="youtube"></el-option>
      </el-select>
      <el-select v-model="timeRange" placeholder="时间范围" style="width: 150px">
        <el-option label="最近7天" value="7"></el-option>
        <el-option label="最近30天" value="30"></el-option>
        <el-option label="最近90天" value="90"></el-option>
      </el-select>
    </div>
    
    <div class="dashboard">
      <div class="stat-card">
        <div class="stat-icon">
          <i class="el-icon-view"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalImpressions }}</div>
          <div class="stat-label">总曝光量</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">
          <i class="el-icon-thumb"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalLikes }}</div>
          <div class="stat-label">总点赞数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">
          <i class="el-icon-chat-line-square"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalComments }}</div>
          <div class="stat-label">总评论数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">
          <i class="el-icon-share"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalShares }}</div>
          <div class="stat-label">总转发数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">
          <i class="el-icon-user-plus"></i>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ totalFollowers }}</div>
          <div class="stat-label">总粉丝增长</div>
        </div>
      </div>
    </div>
    
    <div class="charts-container">
      <div class="chart-card">
        <h3>平台数据对比</h3>
        <div ref="platformChart" class="chart"></div>
      </div>
      <div class="chart-card">
        <h3>时间趋势分析</h3>
        <div ref="trendChart" class="chart"></div>
      </div>
      <div class="chart-card">
        <h3>内容类型效果</h3>
        <div ref="contentChart" class="chart"></div>
      </div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'DataStatistics',
  data() {
    return {
      dateRange: [],
      platformFilter: '',
      timeRange: '30',
      totalImpressions: '125,890',
      totalLikes: '8,756',
      totalComments: '1,245',
      totalShares: '2,341',
      totalFollowers: '567',
      platformChart: null,
      trendChart: null,
      contentChart: null
    }
  },
  mounted() {
    this.initCharts()
  },
  beforeUnmount() {
    if (this.platformChart) {
      this.platformChart.dispose()
    }
    if (this.trendChart) {
      this.trendChart.dispose()
    }
    if (this.contentChart) {
      this.contentChart.dispose()
    }
  },
  methods: {
    exportData() {
      this.$message.success('数据导出功能开发中')
    },
    initCharts() {
      this.initPlatformChart()
      this.initTrendChart()
      this.initContentChart()
    },
    initPlatformChart() {
      this.platformChart = echarts.init(this.$refs.platformChart)
      const option = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: ['曝光量', '点赞数', '评论数']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: ['Facebook', 'Instagram', 'Twitter', 'TikTok', 'LinkedIn', 'Pinterest', 'YouTube']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '曝光量',
            type: 'bar',
            data: [32000, 28000, 15000, 22000, 18000, 12000, 25000]
          },
          {
            name: '点赞数',
            type: 'bar',
            data: [2100, 3200, 800, 1500, 1200, 900, 1800]
          },
          {
            name: '评论数',
            type: 'bar',
            data: [350, 480, 120, 280, 180, 90, 220]
          }
        ]
      }
      this.platformChart.setOption(option)
    },
    initTrendChart() {
      this.trendChart = echarts.init(this.$refs.trendChart)
      const option = {
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['曝光量', '互动量']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['1日', '5日', '10日', '15日', '20日', '25日', '30日']
        },
        yAxis: {
          type: 'value'
        },
        series: [
          {
            name: '曝光量',
            type: 'line',
            stack: 'Total',
            data: [12000, 19000, 30000, 25000, 36000, 42000, 55000]
          },
          {
            name: '互动量',
            type: 'line',
            stack: 'Total',
            data: [1200, 2100, 3200, 2800, 4500, 5200, 6800]
          }
        ]
      }
      this.trendChart.setOption(option)
    },
    initContentChart() {
      this.contentChart = echarts.init(this.$refs.contentChart)
      const option = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          top: '5%',
          left: 'center'
        },
        series: [
          {
            name: '内容类型',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '18',
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              { value: 35, name: '文案' },
              { value: 25, name: '图片' },
              { value: 20, name: '视频' },
              { value: 20, name: '混合内容' }
            ]
          }
        ]
      }
      this.contentChart.setOption(option)
    }
  }
}
</script>

<style scoped>
.data-statistics {
  padding: 24px;
  background: #f5f7fa;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.header h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
}

.filters {
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ecf5ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #409eff;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.chart-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.chart-card h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
}

.chart {
  width: 100%;
  height: 300px;
}

@media screen and (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
  
  .chart {
    height: 250px;
  }
}
</style>