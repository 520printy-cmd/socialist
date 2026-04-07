<template>
  <div class="account-management">
    <div class="page-header">
      <h1>账号管理</h1>
      <p>管理和授权各平台社媒账号</p>
    </div>
    
    <div class="card-container">
      <el-card class="filters-card">
        <div class="filters">
          <el-select v-model="platformFilter" placeholder="选择平台" style="width: 180px; margin-right: 16px">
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
          <el-select v-model="statusFilter" placeholder="选择状态" style="width: 180px; margin-right: 16px">
            <el-option label="全部状态" value=""></el-option>
            <el-option label="正常" value="normal"></el-option>
            <el-option label="授权过期" value="expired"></el-option>
            <el-option label="异常" value="error"></el-option>
          </el-select>
          <el-input v-model="searchKeyword" placeholder="搜索账号" style="width: 320px; flex: 1">
            <template #append>
              <el-button @click="handleSearch"><i class="el-icon-search"></i></el-button>
            </template>
          </el-input>
          <el-button type="primary" @click="openAddAccountDialog" style="margin-left: 16px">
            <i class="el-icon-plus"></i> 新增账号
          </el-button>
        </div>
      </el-card>
      <el-card class="table-card">
        <el-table :data="filteredAccounts" style="width: 100%" class="account-table">
          <el-table-column prop="platform" label="平台" width="120">
            <template #default="scope">
              <el-tag :type="getPlatformType(scope.row.platform)">{{ scope.row.platform }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="账号名称" width="180"></el-table-column>
          <el-table-column prop="remark" label="备注"></el-table-column>
          <el-table-column prop="status" label="状态" width="120">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)">{{ getStatusText(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="followers" label="粉丝数" width="100"></el-table-column>
          <el-table-column prop="bindTime" label="绑定时间" width="180"></el-table-column>
          <el-table-column label="防封号" width="120">
            <template #default="scope">
              <el-tag :type="scope.row.antiBan.enabled ? 'success' : 'danger'">
                {{ scope.row.antiBan.enabled ? '已启用' : '已禁用' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="今日分发" width="120">
            <template #default="scope">
              <div class="distribution-info">
                <span>{{ scope.row.antiBan.distributionCount }}/{{ scope.row.antiBan.distributionLimit }}</span>
                <el-progress 
                  :percentage="(scope.row.antiBan.distributionCount / scope.row.antiBan.distributionLimit) * 100" 
                  :color="getProgressColor(scope.row)" 
                  :stroke-width="6" 
                  :show-text="false"
                ></el-progress>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="240" fixed="right">
            <template #default="scope">
              <el-button size="small" type="primary" @click="editAccount(scope.row)">编辑</el-button>
              <el-button size="small" type="danger" @click="unbindAccount(scope.row)">解绑</el-button>
              <el-button size="small" v-if="scope.row.status !== 'normal'" type="success" @click="reauthorizeAccount(scope.row)">重新授权</el-button>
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
            :total="filteredAccounts.length"
            class="pagination-container"
          ></el-pagination>
        </div>
      </el-card>
    </div>
    
    <!-- 新增账号对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="新增账号"
      width="600px"
    >
      <el-form :model="newAccount" :rules="accountRules" ref="accountFormRef">
        <el-form-item label="平台" prop="platform">
          <el-select v-model="newAccount.platform" placeholder="选择平台">
            <el-option label="Facebook" value="facebook"></el-option>
            <el-option label="Instagram" value="instagram"></el-option>
            <el-option label="Twitter" value="twitter"></el-option>
            <el-option label="TikTok" value="tiktok"></el-option>
            <el-option label="LinkedIn" value="linkedin"></el-option>
            <el-option label="WordPress" value="wordpress"></el-option>
            <el-option label="Pinterest" value="pinterest"></el-option>
            <el-option label="YouTube" value="youtube"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="账号名称" prop="name">
          <el-input v-model="newAccount.name" placeholder="请输入账号名称"></el-input>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="newAccount.remark" placeholder="请输入备注信息"></el-input>
        </el-form-item>
        <el-form-item label="API Key" prop="apiKey">
          <el-input v-model="newAccount.apiKey" placeholder="请输入API Key"></el-input>
        </el-form-item>
        <el-form-item label="Secret Key" prop="secretKey">
          <el-input v-model="newAccount.secretKey" placeholder="请输入Secret Key"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveAccount">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'AccountManagement',
  data() {
    return {
      accounts: [
        {
          id: 1,
          platform: 'Facebook',
          name: '海外运营主账号',
          remark: '主要用于产品推广',
          status: 'normal',
          followers: 12500,
          bindTime: '2024-04-01 10:30',
          antiBan: {
            enabled: true,
            distributionLimit: 10, // 每日分发限制
            lastDistribution: '2024-04-08 10:00',
            distributionCount: 5 // 今日已分发数量
          }
        },
        {
          id: 2,
          platform: 'Instagram',
          name: '品牌官方账号',
          remark: '品牌形象维护',
          status: 'normal',
          followers: 8900,
          bindTime: '2024-04-02 14:20',
          antiBan: {
            enabled: true,
            distributionLimit: 8,
            lastDistribution: '2024-04-08 09:30',
            distributionCount: 3
          }
        },
        {
          id: 3,
          platform: 'Twitter',
          name: '技术分享账号',
          remark: '分享技术内容',
          status: 'expired',
          followers: 5600,
          bindTime: '2024-03-15 09:15',
          antiBan: {
            enabled: true,
            distributionLimit: 15,
            lastDistribution: '2024-04-07 16:00',
            distributionCount: 12
          }
        },
        {
          id: 4,
          platform: 'Pinterest',
          name: '产品图片账号',
          remark: '产品展示',
          status: 'error',
          followers: 3200,
          bindTime: '2024-03-20 16:45',
          antiBan: {
            enabled: true,
            distributionLimit: 20,
            lastDistribution: '2024-04-08 08:00',
            distributionCount: 2
          }
        },
        {
          id: 5,
          platform: 'TikTok',
          name: '短视频账号',
          remark: '短视频内容创作',
          status: 'normal',
          followers: 15800,
          bindTime: '2024-03-25 11:20',
          antiBan: {
            enabled: true,
            distributionLimit: 12,
            lastDistribution: '2024-04-08 11:00',
            distributionCount: 6
          }
        },
        {
          id: 6,
          platform: 'LinkedIn',
          name: '商务合作账号',
          remark: '企业商务合作',
          status: 'normal',
          followers: 4200,
          bindTime: '2024-04-01 15:45',
          antiBan: {
            enabled: true,
            distributionLimit: 5,
            lastDistribution: '2024-04-08 09:00',
            distributionCount: 1
          }
        },
        {
          id: 7,
          platform: 'WordPress',
          name: '官方博客',
          remark: '企业博客文章',
          status: 'normal',
          followers: 2800,
          bindTime: '2024-03-10 14:15',
          antiBan: {
            enabled: true,
            distributionLimit: 3,
            lastDistribution: '2024-04-07 10:00',
            distributionCount: 1
          }
        },
        {
          id: 8,
          platform: 'YouTube',
          name: '官方频道',
          remark: '视频内容频道',
          status: 'normal',
          followers: 25600,
          bindTime: '2024-03-05 16:30',
          antiBan: {
            enabled: true,
            distributionLimit: 4,
            lastDistribution: '2024-04-08 08:30',
            distributionCount: 2
          }
        }
      ],
      platformFilter: '',
      statusFilter: '',
      searchKeyword: '',
      currentPage: 1,
      pageSize: 10,
      dialogVisible: false,
      newAccount: {
        platform: '',
        name: '',
        remark: '',
        apiKey: '',
        secretKey: ''
      },
      accountRules: {
        platform: [{ required: true, message: '请选择平台', trigger: 'blur' }],
        name: [{ required: true, message: '请输入账号名称', trigger: 'blur' }],
        apiKey: [{ required: true, message: '请输入API Key', trigger: 'blur' }],
        secretKey: [{ required: true, message: '请输入Secret Key', trigger: 'blur' }]
      }
    }
  },
  computed: {
    filteredAccounts() {
      let result = this.accounts
      
      if (this.platformFilter) {
        result = result.filter(account => account.platform.toLowerCase() === this.platformFilter)
      }
      
      if (this.statusFilter) {
        result = result.filter(account => account.status === this.statusFilter)
      }
      
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        result = result.filter(account => 
          account.name.toLowerCase().includes(keyword) || 
          account.remark.toLowerCase().includes(keyword)
        )
      }
      
      return result
    }
  },
  methods: {
    openAddAccountDialog() {
      this.newAccount = {
        platform: '',
        name: '',
        remark: '',
        apiKey: '',
        secretKey: ''
      }
      this.dialogVisible = true
    },
    saveAccount() {
      this.$refs.accountFormRef.validate((valid) => {
        if (valid) {
          // 模拟保存
          const newId = this.accounts.length + 1
          this.accounts.unshift({
            id: newId,
            ...this.newAccount,
            status: 'normal',
            followers: 0,
            bindTime: new Date().toLocaleString()
          })
          this.dialogVisible = false
          this.$message.success('账号添加成功')
        }
      })
    },
    editAccount(account) {
      this.$message.info('编辑功能开发中')
    },
    unbindAccount(account) {
      this.$confirm('确定要解绑该账号吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const index = this.accounts.findIndex(item => item.id === account.id)
        if (index !== -1) {
          this.accounts.splice(index, 1)
          this.$message.success('账号解绑成功')
        }
      })
    },
    reauthorizeAccount(account) {
      this.$message.info('重新授权功能开发中')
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
    getPlatformType(platform) {
      const typeMap = {
        'Facebook': 'primary',
        'Instagram': 'success',
        'Twitter': 'info',
        'TikTok': 'warning',
        'LinkedIn': 'danger',
        'WordPress': 'info',
        'Pinterest': 'success',
        'YouTube': 'danger'
      }
      return typeMap[platform] || 'default'
    },
    getStatusType(status) {
      const typeMap = {
        'normal': 'success',
        'expired': 'warning',
        'error': 'danger'
      }
      return typeMap[status] || 'default'
    },
    getStatusText(status) {
      const textMap = {
        'normal': '正常',
        'expired': '授权过期',
        'error': '异常'
      }
      return textMap[status] || status
    },
    getProgressColor(account) {
      const usage = (account.antiBan.distributionCount / account.antiBan.distributionLimit) * 100
      if (usage < 70) return '#67c23a'
      if (usage < 90) return '#e6a23c'
      return '#f56c6c'
    }
  }
}
</script>

<style scoped>
.account-management {
  min-height: 100%;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.page-header h1 {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 8px;
}

.page-header p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.card-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.filters-card {
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
  overflow: hidden;
}

.filters {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.table-card {
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
  overflow: hidden;
}

.account-table {
  border-radius: 12px;
  overflow: hidden;
}

.account-table .el-table__header-wrapper {
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
}

.account-table .el-table__header th {
  font-weight: 600;
  color: #333;
  background: #f8f9fa;
}

.account-table .el-table__body tr:hover {
  background: #f8f9fa;
}

.distribution-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.distribution-info span {
  font-size: 12px;
  color: #666;
  text-align: center;
}

.pagination {
  padding: 20px 0 0 0;
  border-top: 1px solid #e9ecef;
  margin-top: 16px;
}

.pagination-container {
  display: flex;
  justify-content: flex-end;
}

/* 响应式设计 */
@media screen and (max-width: 768px) {
  .page-header {
    padding: 24px;
  }
  
  .page-header h1 {
    font-size: 20px;
  }
  
  .filters {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filters select,
  .filters input {
    width: 100% !important;
    margin-right: 0 !important;
    margin-left: 0 !important;
  }
  
  .filters button {
    width: 100%;
    margin-left: 0 !important;
  }
}
</style>