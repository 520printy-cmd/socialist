<template>
  <div class="home">
    <div class="page-header">
      <h1>欢迎使用海外社媒一键分发系统</h1>
      <p>高效管理多平台账号，一键分发内容，实时统计数据</p>
    </div>
    
    <div class="main-content">
      <div class="column column-left">
        <h3>数据统计</h3>
        <div class="dashboard">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="el-icon-s-grid"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">12</div>
              <div class="stat-label">已绑定账号</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <i class="el-icon-document"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">89</div>
              <div class="stat-label">分发记录</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <i class="el-icon-success"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">98%</div>
              <div class="stat-label">分发成功率</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">
              <i class="el-icon-view"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">12.5k</div>
              <div class="stat-label">总曝光量</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="column column-right">
        <div class="right-section">
          <h3>快速操作</h3>
          <div class="action-grid">
            <router-link to="/account" class="action-card">
              <div class="action-icon">
                <i class="el-icon-user-solid"></i>
              </div>
              <div class="action-label">账号管理</div>
            </router-link>
            <router-link to="/content" class="action-card">
              <div class="action-icon">
                <i class="el-icon-edit"></i>
              </div>
              <div class="action-label">内容编辑</div>
            </router-link>
            <router-link to="/distribution" class="action-card">
              <div class="action-icon">
                <i class="el-icon-send"></i>
              </div>
              <div class="action-label">分发记录</div>
            </router-link>
            <router-link to="/statistics" class="action-card">
              <div class="action-icon">
                <i class="el-icon-data-analysis"></i>
              </div>
              <div class="action-label">数据统计</div>
            </router-link>
          </div>
        </div>
        
        <div class="right-section">
          <h3>最近分发记录</h3>
          <div class="recent-distributions">
            <el-table :data="recentRecords" style="width: 100%" class="recent-table">
              <el-table-column prop="content" label="内容" min-width="180">
                <template #default="scope">
                  {{ scope.row.content.substring(0, 25) }}...
                </template>
              </el-table-column>
              <el-table-column prop="platform" label="平台" width="90"></el-table-column>
              <el-table-column prop="status" label="状态" width="70">
                <template #default="scope">
                  <el-tag :type="scope.row.status === '成功' ? 'success' : 'danger'" size="small">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="time" label="时间" width="140"></el-table-column>
            </el-table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      recentRecords: [
        {
          content: '新产品发布：2024年夏季新品系列正式上市',
          platform: 'Facebook',
          status: '成功',
          time: '2024-04-08 10:30'
        },
        {
          content: '限时优惠：全场商品8折起，截止到本周末',
          platform: 'Instagram',
          status: '成功',
          time: '2024-04-08 09:15'
        },
        {
          content: '公司新闻：我们获得了年度最佳创新奖',
          platform: 'Twitter',
          status: '失败',
          time: '2024-04-07 16:45'
        }
      ]
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100%;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px;
  border-radius: 12px;
  margin-bottom: 32px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.page-header h1 {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 8px;
}

.page-header p {
  font-size: 16px;
  opacity: 0.9;
  margin: 0;
}

.main-content {
  width: 100%;
  display: flex;
  gap: 24px;
}

.column {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.column h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 20px;
  font-weight: 600;
  padding-bottom: 12px;
  border-bottom: 2px solid #667eea;
}

.column-left {
  flex: 1;
}

.column-right {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: transparent;
  padding: 0;
  box-shadow: none;
  border: none;
}

.right-section {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.dashboard {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stat-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
  border: 1px solid #e9ecef;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #fff;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  flex-shrink: 0;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 2px;
  font-family: 'Arial', sans-serif;
}

.stat-label {
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.action-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  text-decoration: none;
  color: #333;
  transition: all 0.3s ease;
  border: 1px solid #e9ecef;
  position: relative;
  overflow: hidden;
}

.action-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.action-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background: #fff;
}

.action-card:hover::before {
  transform: scaleX(1);
}

.action-icon {
  font-size: 36px;
  color: #667eea;
  margin-bottom: 10px;
  transition: all 0.3s ease;
}

.action-card:hover .action-icon {
  color: #764ba2;
  transform: scale(1.1);
}

.action-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.recent-table {
  background: transparent;
  border-radius: 8px;
  overflow: hidden;
}

.recent-table .el-table__header-wrapper {
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  border-radius: 8px 8px 0 0;
}

.recent-table .el-table__header th {
  font-weight: 600;
  color: #333;
  background: #f8f9fa;
  padding: 10px 0;
}

.recent-table .el-table__body tr {
  transition: all 0.3s ease;
}

.recent-table .el-table__body tr:hover {
  background: #f8f9fa;
}

.recent-table .el-table__body td {
  padding: 10px 0;
}

/* 响应式设计 */
@media screen and (max-width: 1200px) {
  .main-content {
    flex-direction: column;
  }
  
  .column-left {
    flex: 0 0 100%;
  }
  
  .column-right {
    flex: 0 0 100%;
  }
  
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .page-header {
    padding: 24px;
  }
  
  .page-header h1 {
    font-size: 24px;
  }
  
  .dashboard {
    grid-template-columns: 1fr;
  }
  
  .action-grid {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    padding: 16px;
  }
  
  .action-card {
    padding: 16px;
  }
}
</style>