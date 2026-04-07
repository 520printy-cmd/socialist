<template>
  <div class="system-settings">
    <div class="header">
      <h1>系统管理</h1>
    </div>
    
    <el-tabs v-model="activeTab">
      <el-tab-pane label="用户管理" name="users">
        <div class="users-management">
          <el-button type="primary" @click="openAddUserDialog">
            <i class="el-icon-plus"></i> 新增用户
          </el-button>
          
          <el-table :data="users" style="width: 100%" class="users-table">
            <el-table-column prop="id" label="ID" width="80"></el-table-column>
            <el-table-column prop="username" label="用户名" width="150"></el-table-column>
            <el-table-column prop="name" label="姓名" width="150"></el-table-column>
            <el-table-column prop="role" label="角色" width="120">
              <template #default="scope">
                <el-tag :type="getRoleType(scope.row.role)">{{ getRoleText(scope.row.role) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
                  {{ scope.row.status === 'active' ? '启用' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="创建时间" width="180"></el-table-column>
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="editUser(scope.row)">编辑</el-button>
                <el-button size="small" @click="resetPassword(scope.row)">重置密码</el-button>
                <el-button 
                  size="small" 
                  :type="scope.row.status === 'active' ? 'danger' : 'success'"
                  @click="toggleStatus(scope.row)"
                >
                  {{ scope.row.status === 'active' ? '禁用' : '启用' }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="系统设置" name="settings">
        <div class="system-config">
          <el-form :model="systemForm" :rules="systemRules" ref="systemFormRef">
            <el-form-item label="时区设置" prop="timezone">
              <el-select v-model="systemForm.timezone" placeholder="选择时区">
                <el-option label="UTC+8 (北京)":value="'UTC+8'">UTC+8 (北京)</el-option>
                <el-option label="UTC+0 (伦敦)":value="'UTC+0'">UTC+0 (伦敦)</el-option>
                <el-option label="UTC-5 (纽约)":value="'UTC-5'">UTC-5 (纽约)</el-option>
                <el-option label="UTC+9 (东京)":value="'UTC+9'">UTC+9 (东京)</el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item label="系统名称" prop="systemName">
              <el-input v-model="systemForm.systemName" placeholder="输入系统名称"></el-input>
            </el-form-item>
            
            <el-form-item label="数据备份频率" prop="backupFrequency">
              <el-select v-model="systemForm.backupFrequency" placeholder="选择备份频率">
                <el-option label="每天" value="daily">每天</el-option>
                <el-option label="每周" value="weekly">每周</el-option>
                <el-option label="每月" value="monthly">每月</el-option>
              </el-select>
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" @click="saveSystemSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="API配置" name="api">
        <div class="api-config">
          <el-button type="primary" @click="openAddApiDialog">
            <i class="el-icon-plus"></i> 新增API配置
          </el-button>
          
          <el-table :data="apiConfigs" style="width: 100%" class="api-table">
            <el-table-column prop="platform" label="平台" width="120"></el-table-column>
            <el-table-column prop="apiKey" label="API Key" width="200">
              <template #default="scope">
                {{ scope.row.apiKey.substring(0, 10) }}...
              </template>
            </el-table-column>
            <el-table-column prop="secretKey" label="Secret Key" width="200">
              <template #default="scope">
                {{ scope.row.secretKey.substring(0, 10) }}...
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
                  {{ scope.row.status === 'active' ? '启用' : '禁用' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="updatedAt" label="更新时间" width="180"></el-table-column>
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="editApi(scope.row)">编辑</el-button>
                <el-button size="small" @click="testApi(scope.row)">测试</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="日志管理" name="logs">
        <div class="logs-management">
          <div class="log-filters">
            <el-select v-model="logType" placeholder="选择日志类型" style="width: 150px; margin-right: 10px">
              <el-option label="全部类型" value=""></el-option>
              <el-option label="登录日志" value="login"></el-option>
              <el-option label="操作日志" value="operation"></el-option>
              <el-option label="系统日志" value="system"></el-option>
            </el-select>
            <el-date-picker
              v-model="logDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 300px; margin-right: 10px"
            ></el-date-picker>
            <el-input v-model="logKeyword" placeholder="搜索日志" style="width: 300px">
              <template #append>
                <el-button @click="searchLogs"><i class="el-icon-search"></i></el-button>
              </template>
            </el-input>
          </div>
          
          <el-table :data="logs" style="width: 100%" class="logs-table">
            <el-table-column prop="id" label="ID" width="80"></el-table-column>
            <el-table-column prop="type" label="类型" width="120">
              <template #default="scope">
                <el-tag :type="getLogType(scope.row.type)">{{ getLogTypeText(scope.row.type) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="content" label="内容"></el-table-column>
            <el-table-column prop="operator" label="操作人" width="120"></el-table-column>
            <el-table-column prop="ip" label="IP地址" width="150"></el-table-column>
            <el-table-column prop="time" label="时间" width="180"></el-table-column>
          </el-table>
          
          <div class="log-actions">
            <el-button @click="exportLogs">导出日志</el-button>
            <el-button type="danger" @click="clearLogs">清空日志</el-button>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
    
    <!-- 新增用户对话框 -->
    <el-dialog
      v-model="addUserVisible"
      title="新增用户"
      width="500px"
    >
      <el-form :model="newUser" :rules="userRules" ref="userFormRef">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="newUser.username" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="newUser.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="newUser.role" placeholder="选择角色">
            <el-option label="超级管理员" value="super_admin">超级管理员</el-option>
            <el-option label="管理员" value="admin">管理员</el-option>
            <el-option label="运营人员" value="operator">运营人员</el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="newUser.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="addUserVisible = false">取消</el-button>
          <el-button type="primary" @click="saveUser">保存</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 新增API配置对话框 -->
    <el-dialog
      v-model="addApiVisible"
      title="新增API配置"
      width="600px"
    >
      <el-form :model="newApi" :rules="apiRules" ref="apiFormRef">
        <el-form-item label="平台" prop="platform">
          <el-select v-model="newApi.platform" placeholder="选择平台">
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
        <el-form-item label="API Key" prop="apiKey">
          <el-input v-model="newApi.apiKey" placeholder="请输入API Key"></el-input>
        </el-form-item>
        <el-form-item label="Secret Key" prop="secretKey">
          <el-input v-model="newApi.secretKey" placeholder="请输入Secret Key"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="addApiVisible = false">取消</el-button>
          <el-button type="primary" @click="saveApi">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'SystemSettings',
  data() {
    return {
      activeTab: 'users',
      users: [
        {
          id: 1,
          username: 'admin',
          name: '超级管理员',
          role: 'super_admin',
          status: 'active',
          createdAt: '2024-04-01 10:00'
        },
        {
          id: 2,
          username: 'manager',
          name: '管理员',
          role: 'admin',
          status: 'active',
          createdAt: '2024-04-02 14:30'
        },
        {
          id: 3,
          username: 'operator',
          name: '运营人员',
          role: 'operator',
          status: 'active',
          createdAt: '2024-04-03 09:15'
        }
      ],
      systemForm: {
        timezone: 'UTC+8',
        systemName: '海外社媒一键分发系统',
        backupFrequency: 'daily'
      },
      systemRules: {
        timezone: [{ required: true, message: '请选择时区', trigger: 'blur' }],
        systemName: [{ required: true, message: '请输入系统名称', trigger: 'blur' }],
        backupFrequency: [{ required: true, message: '请选择备份频率', trigger: 'blur' }]
      },
      apiConfigs: [
        {
          id: 1,
          platform: 'Facebook',
          apiKey: 'fb_api_key_123456',
          secretKey: 'fb_secret_key_123456',
          status: 'active',
          updatedAt: '2024-04-01 10:30'
        },
        {
          id: 2,
          platform: 'Instagram',
          apiKey: 'ig_api_key_123456',
          secretKey: 'ig_secret_key_123456',
          status: 'active',
          updatedAt: '2024-04-02 14:45'
        }
      ],
      logs: [
        {
          id: 1,
          type: 'login',
          content: '用户admin登录系统',
          operator: 'admin',
          ip: '192.168.1.100',
          time: '2024-04-08 10:00'
        },
        {
          id: 2,
          type: 'operation',
          content: '用户admin新增了一个Facebook账号',
          operator: 'admin',
          ip: '192.168.1.100',
          time: '2024-04-08 10:15'
        },
        {
          id: 3,
          type: 'system',
          content: '系统自动备份数据',
          operator: 'system',
          ip: '127.0.0.1',
          time: '2024-04-08 00:00'
        }
      ],
      logType: '',
      logDateRange: [],
      logKeyword: '',
      addUserVisible: false,
      newUser: {
        username: '',
        name: '',
        role: '',
        password: ''
      },
      userRules: {
        username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        role: [{ required: true, message: '请选择角色', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码长度至少为6位', trigger: 'blur' }]
      },
      addApiVisible: false,
      newApi: {
        platform: '',
        apiKey: '',
        secretKey: ''
      },
      apiRules: {
        platform: [{ required: true, message: '请选择平台', trigger: 'blur' }],
        apiKey: [{ required: true, message: '请输入API Key', trigger: 'blur' }],
        secretKey: [{ required: true, message: '请输入Secret Key', trigger: 'blur' }]
      }
    }
  },
  methods: {
    openAddUserDialog() {
      this.newUser = {
        username: '',
        name: '',
        role: '',
        password: ''
      }
      this.addUserVisible = true
    },
    saveUser() {
      this.$refs.userFormRef.validate((valid) => {
        if (valid) {
          const newId = this.users.length + 1
          this.users.unshift({
            id: newId,
            ...this.newUser,
            status: 'active',
            createdAt: new Date().toLocaleString()
          })
          this.addUserVisible = false
          this.$message.success('用户添加成功')
        }
      })
    },
    editUser(user) {
      this.$message.info('编辑功能开发中')
    },
    resetPassword(user) {
      this.$message.success('密码重置成功，新密码：123456')
    },
    toggleStatus(user) {
      user.status = user.status === 'active' ? 'inactive' : 'active'
      this.$message.success(`用户${user.status === 'active' ? '启用' : '禁用'}成功`)
    },
    saveSystemSettings() {
      this.$refs.systemFormRef.validate((valid) => {
        if (valid) {
          this.$message.success('系统设置保存成功')
        }
      })
    },
    openAddApiDialog() {
      this.newApi = {
        platform: '',
        apiKey: '',
        secretKey: ''
      }
      this.addApiVisible = true
    },
    saveApi() {
      this.$refs.apiFormRef.validate((valid) => {
        if (valid) {
          const newId = this.apiConfigs.length + 1
          this.apiConfigs.unshift({
            id: newId,
            ...this.newApi,
            status: 'active',
            updatedAt: new Date().toLocaleString()
          })
          this.addApiVisible = false
          this.$message.success('API配置添加成功')
        }
      })
    },
    editApi(api) {
      this.$message.info('编辑功能开发中')
    },
    testApi(api) {
      this.$message.success('API测试成功')
    },
    searchLogs() {
      this.$message.info('搜索功能开发中')
    },
    exportLogs() {
      this.$message.success('日志导出功能开发中')
    },
    clearLogs() {
      this.$confirm('确定要清空所有日志吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.logs = []
        this.$message.success('日志清空成功')
      })
    },
    getRoleType(role) {
      const typeMap = {
        'super_admin': 'danger',
        'admin': 'warning',
        'operator': 'success'
      }
      return typeMap[role] || 'default'
    },
    getRoleText(role) {
      const textMap = {
        'super_admin': '超级管理员',
        'admin': '管理员',
        'operator': '运营人员'
      }
      return textMap[role] || role
    },
    getLogType(type) {
      const typeMap = {
        'login': 'info',
        'operation': 'warning',
        'system': 'success'
      }
      return typeMap[type] || 'default'
    },
    getLogTypeText(type) {
      const textMap = {
        'login': '登录日志',
        'operation': '操作日志',
        'system': '系统日志'
      }
      return textMap[type] || type
    }
  }
}
</script>

<style scoped>
.system-settings {
  padding: 24px;
  background: #f5f7fa;
  min-height: 100vh;
}

.header {
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 24px;
}

.header h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
}

.users-management,
.system-config,
.api-config,
.logs-management {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.users-table,
.api-table,
.logs-table {
  margin-top: 16px;
}

.log-filters {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  gap: 10px;
}

.log-actions {
  margin-top: 16px;
  display: flex;
  gap: 10px;
}

.el-tabs {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  overflow: hidden;
}

.el-tab-pane {
  padding: 24px;
}
</style>