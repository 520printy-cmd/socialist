<template>
  <div class="statistics-container">
    <h1 class="primary-text">数据统计</h1>
    <p class="text-light">查看您的社交媒体数据统计</p>
    
    <div class="stats-cards">
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>总浏览量</span>
          </div>
        </template>
        <div class="stat-value">12,568</div>
        <div class="stat-change positive">+15.3% 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>总互动数</span>
          </div>
        </template>
        <div class="stat-value">2,845</div>
        <div class="stat-change positive">+8.7% 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>粉丝增长</span>
          </div>
        </template>
        <div class="stat-value">1,245</div>
        <div class="stat-change positive">+22.1% 较上月</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>转化率</span>
          </div>
        </template>
        <div class="stat-value">3.2%</div>
        <div class="stat-change negative">-0.5% 较上月</div>
      </el-card>
    </div>
    
    <div class="chart-container">
      <el-card class="chart-card">
        <template #header>
          <div class="card-header">
            <span>平台流量分布</span>
          </div>
        </template>
        <div class="chart" id="platformChart">
          <div class="chart-content">
            <h4>平台流量占比</h4>
            <div class="platform-stats">
              <div class="platform-stat">
                <span class="platform-name">抖音</span>
                <div class="platform-bar" style="width: 35%"></div>
                <span class="platform-percent">35%</span>
              </div>
              <div class="platform-stat">
                <span class="platform-name">小红书</span>
                <div class="platform-bar" style="width: 25%"></div>
                <span class="platform-percent">25%</span>
              </div>
              <div class="platform-stat">
                <span class="platform-name">B站</span>
                <div class="platform-bar" style="width: 15%"></div>
                <span class="platform-percent">15%</span>
              </div>
              <div class="platform-stat">
                <span class="platform-name">快手</span>
                <div class="platform-bar" style="width: 10%"></div>
                <span class="platform-percent">10%</span>
              </div>
              <div class="platform-stat">
                <span class="platform-name">视频号</span>
                <div class="platform-bar" style="width: 8%"></div>
                <span class="platform-percent">8%</span>
              </div>
              <div class="platform-stat">
                <span class="platform-name">西瓜视频</span>
                <div class="platform-bar" style="width: 7%"></div>
                <span class="platform-percent">7%</span>
              </div>
            </div>
          </div>
        </div>
      </el-card>
      
      <el-card class="chart-card">
        <template #header>
          <div class="card-header">
            <span>月度趋势</span>
          </div>
        </template>
        <div class="chart" id="trendChart">
          <div class="chart-content">
            <h4>近6个月流量趋势</h4>
            <div class="trend-chart">
              <div class="trend-item">
                <span class="trend-month">10月</span>
                <div class="trend-bar" style="height: 40%"></div>
              </div>
              <div class="trend-item">
                <span class="trend-month">11月</span>
                <div class="trend-bar" style="height: 55%"></div>
              </div>
              <div class="trend-item">
                <span class="trend-month">12月</span>
                <div class="trend-bar" style="height: 70%"></div>
              </div>
              <div class="trend-item">
                <span class="trend-month">1月</span>
                <div class="trend-bar" style="height: 60%"></div>
              </div>
              <div class="trend-item">
                <span class="trend-month">2月</span>
                <div class="trend-bar" style="height: 85%"></div>
              </div>
              <div class="trend-item">
                <span class="trend-month">3月</span>
                <div class="trend-bar" style="height: 100%"></div>
              </div>
            </div>
          </div>
        </div>
      </el-card>
    </div>
    
    <div class="platform-specific-stats">
      <h2 class="primary-text">平台特定数据</h2>
      <el-tabs type="border-card">
        <el-tab-pane label="国内平台">
          <el-table :data="domesticPlatformStats" style="width: 100%">
            <el-table-column prop="platform" label="平台" width="120" />
            <el-table-column prop="followers" label="粉丝数" width="120" />
            <el-table-column prop="views" label="浏览量" width="120" />
            <el-table-column prop="interactions" label="互动数" width="120" />
            <el-table-column prop="growthRate" label="增长率" width="120">
              <template #default="scope">
                <span :class="scope.row.growthRate.includes('+') ? 'positive' : 'negative'">
                  {{ scope.row.growthRate }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="海外平台">
          <el-table :data="overseasPlatformStats" style="width: 100%">
            <el-table-column prop="platform" label="平台" width="120" />
            <el-table-column prop="followers" label="粉丝数" width="120" />
            <el-table-column prop="views" label="浏览量" width="120" />
            <el-table-column prop="interactions" label="互动数" width="120" />
            <el-table-column prop="growthRate" label="增长率" width="120">
              <template #default="scope">
                <span :class="scope.row.growthRate.includes('+') ? 'positive' : 'negative'">
                  {{ scope.row.growthRate }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DataStatistics',
  data() {
    return {
      domesticPlatformStats: [
        {
          platform: '抖音',
          followers: '125,000',
          views: '1,250,000',
          interactions: '125,000',
          growthRate: '+15.3%'
        },
        {
          platform: '小红书',
          followers: '85,000',
          views: '850,000',
          interactions: '85,000',
          growthRate: '+12.7%'
        },
        {
          platform: 'B站',
          followers: '65,000',
          views: '650,000',
          interactions: '65,000',
          growthRate: '+18.2%'
        },
        {
          platform: '快手',
          followers: '45,000',
          views: '450,000',
          interactions: '45,000',
          growthRate: '+9.8%'
        },
        {
          platform: '视频号',
          followers: '35,000',
          views: '350,000',
          interactions: '35,000',
          growthRate: '+22.1%'
        },
        {
          platform: '西瓜视频',
          followers: '25,000',
          views: '250,000',
          interactions: '25,000',
          growthRate: '+7.5%'
        }
      ],
      overseasPlatformStats: [
        {
          platform: 'Facebook',
          followers: '150,000',
          views: '1,500,000',
          interactions: '150,000',
          growthRate: '+8.5%'
        },
        {
          platform: 'Instagram',
          followers: '120,000',
          views: '1,200,000',
          interactions: '120,000',
          growthRate: '+10.2%'
        },
        {
          platform: 'Twitter',
          followers: '95,000',
          views: '950,000',
          interactions: '95,000',
          growthRate: '+5.7%'
        },
        {
          platform: 'LinkedIn',
          followers: '85,000',
          views: '850,000',
          interactions: '85,000',
          growthRate: '+7.3%'
        },
        {
          platform: 'GitHub',
          followers: '65,000',
          views: '650,000',
          interactions: '65,000',
          growthRate: '+12.8%'
        }
      ]
    }
  },
  mounted() {
    // 这里可以添加图表初始化代码
    this.initCharts()
  },
  methods: {
    initCharts() {
      // 模拟图表初始化
      console.log('初始化图表')
    }
  }
}
</script>

<style scoped>
.platform-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.platform-stat {
  display: flex;
  align-items: center;
  gap: 10px;
}

.platform-name {
  width: 80px;
  font-weight: 500;
}

.platform-bar {
  flex: 1;
  height: 12px;
  background-color: var(--primary-color);
  border-radius: 6px;
  transition: width 0.3s ease;
}

.platform-percent {
  width: 50px;
  text-align: right;
  font-weight: 500;
}

.trend-chart {
  display: flex;
  align-items: flex-end;
  gap: 20px;
  height: 200px;
  margin-top: 20px;
}

.trend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.trend-bar {
  width: 40px;
  background-color: var(--primary-color);
  border-radius: 4px 4px 0 0;
  transition: height 0.3s ease;
}

.trend-month {
  font-size: 12px;
  color: var(--text-light);
}

.platform-specific-stats {
  margin-top: 32px;
}

.platform-specific-stats h2 {
  margin-bottom: 16px;
  font-size: 18px;
}

.positive {
  color: #67C23A;
  font-weight: 500;
}

.negative {
  color: #F56C6C;
  font-weight: 500;
}
</style>