<template>
  <div class="distribution-container">
    <h1 class="primary-text">分发记录</h1>
    <p class="text-light">查看您的内容分发历史记录</p>
    
    <el-table :data="distributionRecords" style="width: 100%" class="distribution-table">
      <el-table-column prop="contentTitle" label="内容标题" />
      <el-table-column prop="platforms" label="分发平台" width="300">
        <template #default="scope">
          <el-tag v-for="platform in scope.row.platforms" :key="platform" size="small" class="platform-tag">
            {{ platform }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="antiBanEnabled" label="防封号" width="80">
        <template #default="scope">
          <el-tag :type="scope.row.antiBanEnabled ? 'success' : 'warning'">
            {{ scope.row.antiBanEnabled ? '已开启' : '未开启' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="scope">
          <el-tag :type="scope.row.status === '成功' ? 'success' : 'danger'">
            {{ scope.row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="distributionTime" label="分发时间" width="180" />
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <el-button size="small" @click="viewDetails(scope.row)">
            详情
          </el-button>
          <el-button size="small" @click="viewAntiBanLogs(scope.row)">
            防封号日志
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 防封号日志对话框 -->
    <el-dialog
      title="防封号日志"
      v-model="antiBanLogDialogVisible"
      width="800px"
    >
      <el-table :data="antiBanLogs" style="width: 100%">
        <el-table-column prop="time" label="时间" width="180" />
        <el-table-column prop="action" label="操作" />
        <el-table-column prop="platform" label="平台" width="100" />
        <el-table-column prop="details" label="详情" />
      </el-table>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="antiBanLogDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'DistributionRecord',
  data() {
    return {
      antiBanLogDialogVisible: false,
      antiBanLogs: [],
      distributionRecords: [
        {
          id: 1,
          contentTitle: '新产品发布宣传',
          platforms: ['Facebook', 'Instagram', 'Twitter'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-08 14:30'
        },
        {
          id: 2,
          contentTitle: '公司活动回顾',
          platforms: ['Facebook', 'LinkedIn'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-08 13:15'
        },
        {
          id: 3,
          contentTitle: '行业趋势分析',
          platforms: ['Twitter', 'LinkedIn'],
          antiBanEnabled: true,
          status: '失败',
          distributionTime: '2026-04-08 10:45'
        },
        {
          id: 4,
          contentTitle: '客户 testimonials',
          platforms: ['Instagram'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-07 16:20'
        },
        {
          id: 5,
          contentTitle: '国内市场推广',
          platforms: ['B站', '小红书', '抖音'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-08 19:30'
        },
        {
          id: 6,
          contentTitle: '产品使用教程',
          platforms: ['快手', '西瓜视频', '视频号'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-08 20:15'
        },
        {
          id: 7,
          contentTitle: '开源项目发布',
          platforms: ['GitHub', 'LinkedIn', 'Twitter'],
          antiBanEnabled: true,
          status: '成功',
          distributionTime: '2026-04-08 21:30'
        }
      ]
    }
  },
  methods: {
    viewDetails(record) {
      this.$message.info(`查看分发详情: ${record.contentTitle}`)
    },
    viewAntiBanLogs(record) {
      // 模拟防封号日志数据
      this.antiBanLogs = [
        {
          time: '2026-04-08 19:30:01',
          action: '开始分发',
          platform: record.platforms[0],
          details: '开始向B站分发内容，启用防封号措施'
        },
        {
          time: '2026-04-08 19:30:06',
          action: '请求间隔',
          platform: record.platforms[0],
          details: '执行5秒请求间隔，模拟人工操作'
        },
        {
          time: '2026-04-08 19:30:12',
          action: '分发成功',
          platform: record.platforms[0],
          details: '成功向B站分发内容'
        },
        {
          time: '2026-04-08 19:30:17',
          action: '请求间隔',
          platform: record.platforms[1],
          details: '执行5秒请求间隔，模拟人工操作'
        },
        {
          time: '2026-04-08 19:30:23',
          action: '分发成功',
          platform: record.platforms[1],
          details: '成功向小红书分发内容'
        }
      ]
      this.antiBanLogDialogVisible = true
    }
  }
}
</script>

<style scoped>
.platform-tag {
  margin-right: 4px;
  margin-bottom: 4px;
  background-color: var(--light-color);
  color: var(--primary-color);
  border-color: var(--primary-color);
}
</style>

<style scoped>
.distribution-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.distribution-table {
  border-radius: 8px;
  overflow: hidden;
}

.distribution-table th {
  background-color: var(--light-color) !important;
  color: var(--primary-color) !important;
  font-weight: 600;
}

.distribution-table tr:hover {
  background-color: rgba(129, 197, 112, 0.05) !important;
}

.platform-tag {
  margin-right: 4px;
  background-color: var(--light-color);
  color: var(--primary-color);
  border-color: var(--primary-color);
}
</style>