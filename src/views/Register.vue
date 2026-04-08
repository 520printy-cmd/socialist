<template>
  <div class="register-container">
    <div class="register-form">
      <h1 class="primary-text">Socialist</h1>
      <p class="text-light">海外社媒一键分发系统</p>
      
      <el-form :model="registerForm" :rules="registerRules" ref="registerFormRef" label-width="80px">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="registerForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="registerForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="registerForm.confirmPassword" type="password" placeholder="请确认密码" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="registerForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="registerForm.agree">我已阅读并同意<a href="#" class="agreement-link">用户协议</a>和<a href="#" class="agreement-link">隐私政策</a></el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleRegister" class="register-button">注册</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="text" @click="goToLogin" class="login-link">已有账号？立即登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      registerForm: {
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        agree: false
      },
      registerRules: {
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度至少为6位', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请确认密码', trigger: 'blur' },
          { validator: this.validatePassword, trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        agree: [
          { required: true, message: '请同意用户协议和隐私政策', trigger: 'change' }
        ]
      }
    }
  },
  methods: {
    validatePassword(rule, value, callback) {
      if (value !== this.registerForm.password) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    },
    handleRegister() {
      this.$refs.registerFormRef.validate((valid) => {
        if (valid) {
          // 模拟注册成功
          this.$message.success('注册成功，请登录')
          this.$router.push('/login')
        }
      })
    },
    goToLogin() {
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--white-color);
}

.register-form {
  width: 400px;
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.register-form h1 {
  margin-bottom: 8px;
}

.register-form p {
  margin-bottom: 32px;
  color: var(--text-light);
}

.register-button {
  width: 100%;
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  margin-top: 16px;
}

.register-button:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}

.login-link {
  width: 100%;
  margin-top: 16px;
  color: var(--primary-color);
}

.login-link:hover {
  color: var(--secondary-color);
}

.agreement-link {
  color: var(--primary-color);
  text-decoration: underline;
}

.agreement-link:hover {
  color: var(--secondary-color);
}

.el-form {
  margin-top: 24px;
}
</style>