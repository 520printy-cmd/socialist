<template>
  <div class="login-container">
    <div class="login-form">
      <h1 class="primary-text">Socialist</h1>
      <p class="text-light">海外社媒一键分发系统</p>
      
      <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" label-width="80px">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="loginForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
          <el-button type="text" @click="goToRegister" class="register-link">立即注册</el-button>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" class="login-button">登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        email: '',
        password: '',
        remember: false
      },
      loginRules: {
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度至少为6位', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginFormRef.validate((valid) => {
        if (valid) {
          // 模拟登录成功
          const userInfo = {
            id: 1,
            email: this.loginForm.email,
            name: '管理员'
          }
          
          // 存储用户信息
          localStorage.setItem('user', JSON.stringify(userInfo))
          localStorage.setItem('token', 'mock-token-' + Date.now())
          
          if (this.loginForm.remember) {
            localStorage.setItem('remember', 'true')
          } else {
            localStorage.removeItem('remember')
          }
          
          this.$message.success('登录成功')
          this.$router.push('/')
        }
      })
    },
    goToRegister() {
      this.$router.push('/register')
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: var(--white-color);
}

.login-form {
  width: 400px;
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.login-form h1 {
  margin-bottom: 8px;
}

.login-form p {
  margin-bottom: 32px;
  color: var(--text-light);
}

.login-button {
  width: 100%;
  background-color: var(--primary-color);
  border-color: var(--primary-color);
  margin-top: 16px;
}

.login-button:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}

.register-link {
  float: right;
  color: var(--primary-color);
}

.register-link:hover {
  color: var(--secondary-color);
}

.el-form {
  margin-top: 24px;
}
</style>