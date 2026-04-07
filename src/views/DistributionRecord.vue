<template>
  <div class="distribution-record">
    <div class="header">
      <h1>分发记录</h1>
      <el-button type="primary" @click="exportRecords">
        <i class="el-icon-download"></i> 导出记录
      </el-button>
    </div>
    
    <div class="filters">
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
      <el-select v-model="statusFilter" placeholder="选择状态" style="width: 150px; margin-right: 10px">
        <el-option label="全部状态" value=""></el-option>
        <el-option label="待分发" value="pending"></el-option>
        <el-option label="分发中" value="processing"></el-option>
        <el-option label="分发成功" value="success"></el-option>
        <el-option label="分发失败" value="failed"></el-option>
      </el-select>
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 300px; margin-right: 10px"
      ></el-date-picker>
      <el-input v-model="searchKeyword" placeholder="搜索内容" style="width: 300px">
        <template #append>
          <el-button @click="handleSearch"><i class="el-icon-search"></i></el-button>
        </template>
      </el-input>
    </div>
    
    <el-table :data="filteredRecords" style="width: 100%" class="record-table">
      <el-table-column prop="id" label="ID" width="80"></el-table-column>
      <el-table-column prop="content" label="内容" width="300">
        <template #default="scope">
          {{ scope.row.content.substring(0, 50) }}...
        </template>
      </el-table-column>
      <el-table-column prop="platform" label="平台" width="120"></el-table-column>
      <el-table-column prop="account" label="账号" width="150"></el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ getStatusText(scope.row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="distributeTime" label="分发时间" width="180"></el-table-column>
      <el-table-column prop="operator" label="操作人" width="120"></el-table-column>
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="scope">
          <el-button size="small" @click="viewDetail(scope.row)">查看详情</el-button>
          <el-button size="small" v-if="scope.row.status === 'failed'" type="primary" @click="retryDistribution(scope.row)">重新分发</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <div class="pagination">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="filteredRecords.length"
      ></el-pagination>
    </div>
    
    <!-- 详情对话框 -->
    <el-dialog
      v-model="detailVisible"
      title="分发详情"
      width="800px"
    >
      <div class="detail-content" v-if="selectedRecord">
        <el-descriptions :column="1">
          <el-descriptions-item label="ID">{{ selectedRecord.id }}</el-descriptions-item>
          <el-descriptions-item label="内容">{{ selectedRecord.content }}</el-descriptions-item>
          <el-descriptions-item label="平台">{{ selectedRecord.platform }}</el-descriptions-item>
          <el-descriptions-item label="账号">{{ selectedRecord.account }}</el-descriptions-item>
          <el-descriptions-item label="状态">{{ getStatusText(selectedRecord.status) }}</el-descriptions-item>
          <el-descriptions-item label="分发时间">{{ selectedRecord.distributeTime }}</el-descriptions-item>
          <el-descriptions-item label="操作人">{{ selectedRecord.operator }}</el-descriptions-item>
          <el-descriptions-item label="失败原因" v-if="selectedRecord.status === 'failed'">
            {{ selectedRecord.errorMessage }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="detailVisible = false">关闭</el-button>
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
      records: [
        {
          id: 1,
          content: '新产品发布：2024年夏季新品系列正式上市',
          platform: 'Facebook',
          account: '海外运营主账号',
          status: 'success',
          distributeTime: '2024-04-08 10:30',
          operator: '管理员'
        },
        {
          id: 2,
          content: '限时优惠：全场商品8折起，截止到本周末',
          platform: 'Instagram',
          account: '品牌官方账号',
          status: 'success',
          distributeTime: '2024-04-08 09:15',
          operator: '管理员'
        },
        {
          id: 3,
          content: '公司新闻：我们获得了年度最佳创新奖',
          platform: 'Twitter',
          account: '技术分享账号',
          status: 'failed',
          distributeTime: '2024-04-07 16:45',
          operator: '管理员',
          errorMessage: 'API授权过期，请重新授权账号'
        },
        {
          id: 4,
          content: '产品展示：全新设计的用户界面',
          platform: 'Pinterest',
          account: '产品图片账号',
          status: 'pending',
          distributeTime: '2024-04-08 14:30',
          operator: '管理员'
        },
        {
          id: 5,
          content: '技术分享：如何优化网站性能',
          platform: 'LinkedIn',
          account: '技术分享账号',
          status: 'processing',
          distributeTime: '2024-04-08 11:45',
          operator: '管理员'
        }
      ],
      platformFilter: '',
      statusFilter: '',
      dateRange: [],
      searchKeyword: '',
      currentPage: 1,
      pageSize: 10,
      detailVisible: false,
      selectedRecord: null
    }
  },
  computed: {
    filteredRecords() {
      let result = this.records
      
      if (this.platformFilter) {
        result = result.filter(record => record.platform.toLowerCase() === this.platformFilter)
      }
      
      if (this.statusFilter) {
        result = result.filter(record => record.status === this.statusFilter)
      }
      
      if (this.dateRange && this.dateRange.length === 2) {
        const startDate = new Date(this.dateRange[0])
        const endDate = new Date(this.dateRange[1])
        result = result.filter(record => {
          const recordDate = new Date(record.distributeTime)
          return recordDate >= startDate && recordDate <= endDate
        })
      }
      
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        result = result.filter(record => 
          record.content.toLowerCase().includes(keyword) || 
          record.account.toLowerCase().includes(keyword)
        )
      }
      
      return result
    }
  },
  methods: {
    exportRecords() {
      this.$message.success('导出功能开发中')
    },
    handleSearch() {
      this.currentPage = 1
    },
    handleSizeChange(size) {
      this.pageSize = size
    },
    handleCurrentChange(current) {
      this.currentPage = current
    },
    viewDetail(record) {
      this.selectedRecord = record
      this.detailVisible = true
    },
    retryDistribution(record) {
      this.$message.success('重新分发任务已提交')
    },
    getStatusType(status) {
      const typeMap = {
        'pending': 'info',
        'processing': 'warning',
        'success': 'success',
        'failed': 'danger'
      }
      return typeMap[status] || 'default'
    },
    getStatusText(status) {
      const textMap = {
        'pending': '待分发',
        'processing': '分发中',
        'success': '分发成功',
        'failed': '分发失败'
      }
      return textMap[status] || status
    }
  }
}
</script>

<style scoped>
.distribution-record {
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
  flex-wrap: wrap;
  gap: 10px;
}

.record-table {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 24px;
}

.pagination {
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  display: flex;
  justify-content: flex-end;
}

.detail-content {
  padding: 24px;
}
</style>