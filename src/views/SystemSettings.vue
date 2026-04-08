<template>
  <div class="settings-container">
    <h1 class="primary-text">系统设置</h1>
    <p class="text-light">配置系统参数和个人设置</p>
    
    <el-tabs type="border-card">
      <el-tab-pane label="基本设置">
        <el-form :model="settings" label-width="120px">
          <el-form-item label="系统名称">
            <el-input v-model="settings.systemName" placeholder="请输入系统名称" />
          </el-form-item>
          <el-form-item label="管理员邮箱">
            <el-input v-model="settings.adminEmail" placeholder="请输入管理员邮箱" />
          </el-form-item>
          <el-form-item label="系统语言">
            <el-select v-model="settings.language" placeholder="请选择系统语言">
              <el-option label="中文" value="zh-CN" />
              <el-option label="English" value="en-US" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <el-tab-pane label="API设置">
        <el-form :model="apiSettings" label-width="120px">
          <el-form-item label="Facebook API Key">
            <el-input v-model="apiSettings.facebookKey" placeholder="请输入Facebook API Key" />
          </el-form-item>
          <el-form-item label="Instagram API Key">
            <el-input v-model="apiSettings.instagramKey" placeholder="请输入Instagram API Key" />
          </el-form-item>
          <el-form-item label="Twitter API Key">
            <el-input v-model="apiSettings.twitterKey" placeholder="请输入Twitter API Key" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveApiSettings">保存API设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      
      <el-tab-pane label="安全设置">
        <el-form :model="securitySettings" label-width="120px">
          <el-form-item label="修改密码">
            <el-button type="primary" @click="changePassword">修改密码</el-button>
          </el-form-item>
          <el-form-item label="登录尝试限制">
            <el-input-number v-model="securitySettings.loginAttempts" :min="1" :max="10" />
          </el-form-item>
          <el-form-item label="会话超时">
            <el-select v-model="securitySettings.sessionTimeout" placeholder="请选择会话超时时间">
              <el-option label="30分钟" value="30" />
              <el-option label="1小时" value="60" />
              <el-option label="2小时" value="120" />
              <el-option label="4小时" value="240" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveSecuritySettings">保存安全设置</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
export default {
  name: 'SystemSettings',
  data() {
    return {
      settings: {
        systemName: 'Socialist 海外社媒一键分发系统',
        adminEmail: 'admin@example.com',
        language: 'zh-CN'
      },
      apiSettings: {
        facebookKey: '',
        instagramKey: '',
        twitterKey: ''
      },
      securitySettings: {
        loginAttempts: 5,
        sessionTimeout: 60
      }
    }
  },
  methods: {
    saveSettings() {
      this.$message.success('基本设置已保存')
    },
    saveApiSettings() {
      this.$message.success('API设置已保存')
    },
    saveSecuritySettings() {
      this.$message.success('安全设置已保存')
    },
    changePassword() {
      this.$message.info('打开修改密码对话框')
    }
  }
}
</script>

<style scoped>
.settings-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.el-tabs {
  margin-top: 24px;
}

.el-form {
  padding: 20px;
}

.el-button {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.el-button:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}
</style>