<template>
  <div class="home-container">
    <h1 class="primary-text">欢迎使用 Socialist 海外社媒一键分发系统</h1>
    <p class="text-light">高效管理您的海外社交媒体账号，一键分发内容，提升营销效果</p>
    
    <div class="stats-container">
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>已连接账号</span>
          </div>
        </template>
        <div class="stat-value">12</div>
        <div class="stat-label">个平台账号</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>今日分发</span>
          </div>
        </template>
        <div class="stat-value">28</div>
        <div class="stat-label">条内容</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>总浏览量</span>
          </div>
        </template>
        <div class="stat-value">1,256</div>
        <div class="stat-label">次</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header>
          <div class="card-header">
            <span>互动率</span>
          </div>
        </template>
        <div class="stat-value">15.3%</div>
        <div class="stat-label">较昨日</div>
      </el-card>
    </div>
    
    <div class="recent-activities">
      <h2 class="primary-text">最近活动</h2>
      <el-table :data="recentActivities" style="width: 100%">
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column prop="type" label="类型" width="120" />
        <el-table-column prop="content" label="内容" />
        <el-table-column prop="status" label="状态" width="100" />
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      recentActivities: [
        {
          time: '2026-04-08 14:30',
          type: '内容分发',
          content: '发布了新的产品宣传视频到Facebook和Instagram',
          status: '成功'
        },
        {
          time: '2026-04-08 13:15',
          type: '账号连接',
          content: '成功连接了Twitter账号',
          status: '成功'
        },
        {
          time: '2026-04-08 10:45',
          type: '内容编辑',
          content: '创建了新的博客文章草稿',
          status: '完成'
        },
        {
          time: '2026-04-08 09:20',
          type: '系统更新',
          content: '系统自动更新到最新版本',
          status: '成功'
        }
      ]
    }
  }
}
</script>

<style scoped>
.home-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin: 32px 0;
}

.stat-card {
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(129, 197, 112, 0.2);
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: var(--primary-color);
  margin: 16px 0 8px;
}

.stat-label {
  color: var(--text-light);
  font-size: 14px;
}

.recent-activities {
  margin-top: 32px;
}

.recent-activities h2 {
  margin-bottom: 16px;
  font-size: 18px;
}

.el-table {
  border-radius: 8px;
  overflow: hidden;
}

.el-table th {
  background-color: var(--light-color) !important;
  color: var(--primary-color) !important;
  font-weight: 600;
}

.el-table tr:hover {
  background-color: rgba(129, 197, 112, 0.05) !important;
}
</style>