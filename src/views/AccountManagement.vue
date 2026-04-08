<template>
  <div class="account-container">
    <h1 class="primary-text">账号管理</h1>
    <p class="text-light">管理您的社交媒体账号连接</p>
    
    <el-button type="primary" @click="addAccount" class="add-account-btn">
      <i class="el-icon-plus"></i> 添加账号
    </el-button>
    
    <el-table :data="accounts" style="width: 100%" class="account-table">
      <el-table-column prop="platform" label="平台" width="120" />
      <el-table-column prop="username" label="账号" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="scope">
          <el-tag :type="scope.row.status === '已连接' ? 'success' : 'danger'">
            {{ scope.row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="antiBanStatus" label="防封号状态" width="120">
        <template #default="scope">
          <el-tag :type="scope.row.antiBanStatus === '已开启' ? 'success' : 'warning'">
            {{ scope.row.antiBanStatus }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="lastSync" label="最后同步" width="180" />
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="editAccount(scope.row)">
            编辑
          </el-button>
          <el-button size="small" @click="configureAntiBan(scope.row)">
            防封号设置
          </el-button>
          <el-button size="small" type="danger" @click="deleteAccount(scope.row.id)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 添加账号对话框 -->
    <el-dialog
      title="添加账号"
      v-model="dialogVisible"
      width="500px"
    >
      <el-form :model="form" label-width="100px">
        <el-form-item label="平台">
          <el-select v-model="form.platform" placeholder="请选择平台">
            <el-option label="Facebook" value="Facebook" />
            <el-option label="Instagram" value="Instagram" />
            <el-option label="Twitter" value="Twitter" />
            <el-option label="LinkedIn" value="LinkedIn" />
            <el-option label="GitHub" value="GitHub" />
            <el-option label="B站" value="Bilibili" />
            <el-option label="小红书" value="Xiaohongshu" />
            <el-option label="快手" value="Kuaishou" />
            <el-option label="抖音" value="Douyin" />
            <el-option label="西瓜视频" value="XiguaVideo" />
            <el-option label="视频号" value="WeChatVideo" />
          </el-select>
        </el-form-item>
        <el-form-item label="账号名称">
          <el-input v-model="form.username" placeholder="请输入账号名称" />
        </el-form-item>
        <el-form-item label="防封号设置">
          <el-switch v-model="form.antiBanEnabled" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveAccount">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 防封号设置对话框 -->
    <el-dialog
      title="防封号设置"
      v-model="antiBanDialogVisible"
      width="600px"
    >
      <el-form :model="antiBanForm" label-width="150px">
        <el-form-item label="平台">
          <el-input v-model="antiBanForm.platform" disabled />
        </el-form-item>
        <el-form-item label="账号">
          <el-input v-model="antiBanForm.username" disabled />
        </el-form-item>
        <el-form-item label="防封号状态">
          <el-switch v-model="antiBanForm.enabled" />
        </el-form-item>
        <el-form-item label="请求间隔(秒)">
          <el-input-number v-model="antiBanForm.requestInterval" :min="1" :max="60" />
        </el-form-item>
        <el-form-item label="每日操作限制">
          <el-input-number v-model="antiBanForm.dailyLimit" :min="1" :max="1000" />
        </el-form-item>
        <el-form-item label="模拟人工操作">
          <el-switch v-model="antiBanForm.simulateHuman" />
        </el-form-item>
        <el-form-item label="IP轮换">
          <el-switch v-model="antiBanForm.ipRotation" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="antiBanDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="saveAntiBanSettings">保存设置</el-button>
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
      dialogVisible: false,
      antiBanDialogVisible: false,
      form: {
        platform: '',
        username: '',
        antiBanEnabled: true
      },
      antiBanForm: {
        platform: '',
        username: '',
        enabled: true,
        requestInterval: 5,
        dailyLimit: 100,
        simulateHuman: true,
        ipRotation: false
      },
      accounts: [
        {
          id: 1,
          platform: 'Facebook',
          username: 'your-facebook-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 14:30'
        },
        {
          id: 2,
          platform: 'Instagram',
          username: 'your-instagram-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 13:15'
        },
        {
          id: 3,
          platform: 'Twitter',
          username: 'your-twitter-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 10:45'
        },
        {
          id: 4,
          platform: 'LinkedIn',
          username: 'your-linkedin-account',
          status: '未连接',
          antiBanStatus: '未开启',
          lastSync: '2026-04-07 16:20'
        },
        {
          id: 5,
          platform: 'B站',
          username: 'your-bilibili-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 15:20'
        },
        {
          id: 6,
          platform: '小红书',
          username: 'your-xiaohongshu-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 16:10'
        },
        {
          id: 7,
          platform: '快手',
          username: 'your-kuaishou-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 17:05'
        },
        {
          id: 8,
          platform: '抖音',
          username: 'your-douyin-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 18:00'
        },
        {
          id: 9,
          platform: '西瓜视频',
          username: 'your-xigua-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 19:30'
        },
        {
          id: 10,
          platform: '视频号',
          username: 'your-wechat-video-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 20:15'
        },
        {
          id: 11,
          platform: 'GitHub',
          username: 'your-github-account',
          status: '已连接',
          antiBanStatus: '已开启',
          lastSync: '2026-04-08 21:00'
        }
      ]
    }
  },
  methods: {
    addAccount() {
      this.form = {
        platform: '',
        username: '',
        antiBanEnabled: true
      }
      this.dialogVisible = true
    },
    saveAccount() {
      const newAccount = {
        id: this.accounts.length + 1,
        platform: this.form.platform,
        username: this.form.username,
        status: '已连接',
        antiBanStatus: this.form.antiBanEnabled ? '已开启' : '未开启',
        lastSync: new Date().toLocaleString('zh-CN')
      }
      this.accounts.push(newAccount)
      this.dialogVisible = false
      this.$message.success('账号添加成功')
    },
    editAccount(account) {
      this.$message.info(`编辑账号: ${account.platform}`)
    },
    deleteAccount(id) {
      this.$confirm('确定要删除这个账号吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.accounts = this.accounts.filter(account => account.id !== id)
        this.$message.success('账号已删除')
      }).catch(() => {
      })
    },
    configureAntiBan(account) {
      this.antiBanForm = {
        platform: account.platform,
        username: account.username,
        enabled: account.antiBanStatus === '已开启',
        requestInterval: 5,
        dailyLimit: 100,
        simulateHuman: true,
        ipRotation: false
      }
      this.antiBanDialogVisible = true
    },
    saveAntiBanSettings() {
      const account = this.accounts.find(acc => acc.platform === this.antiBanForm.platform && acc.username === this.antiBanForm.username)
      if (account) {
        account.antiBanStatus = this.antiBanForm.enabled ? '已开启' : '未开启'
      }
      this.antiBanDialogVisible = false
      this.$message.success('防封号设置已保存')
    }
  }
}
</script>

<style scoped>
.account-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.add-account-btn {
  margin-bottom: 20px;
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.add-account-btn:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}

.account-table {
  border-radius: 8px;
  overflow: hidden;
}

.account-table th {
  background-color: var(--light-color) !important;
  color: var(--primary-color) !important;
  font-weight: 600;
}

.account-table tr:hover {
  background-color: rgba(129, 197, 112, 0.05) !important;
}
</style>