<template>
  <div class="app-container">
    <!-- 登录和注册页面不需要侧边栏和导航栏 -->
    <template v-if="isLoggedIn">
      <!-- 侧边栏 -->
      <div class="app-sidebar">
        <div class="logo">
          <h1>Socialist</h1>
          <p>海外社媒一键分发系统</p>
        </div>
        <el-menu
          :default-active="activeMenu"
          class="app-menu"
          @select="handleMenuSelect"
          background-color="var(--primary-color)"
          text-color="#ffffff"
          active-text-color="#ffffff"
        >
          <el-menu-item index="/">
            <template #icon>
              <i class="el-icon-s-home"></i>
            </template>
            首页
          </el-menu-item>
          <el-menu-item index="/account">
            <template #icon>
              <i class="el-icon-user-solid"></i>
            </template>
            账号管理
          </el-menu-item>
          <el-menu-item index="/content">
            <template #icon>
              <i class="el-icon-edit"></i>
            </template>
            内容编辑
          </el-menu-item>
          <el-menu-item index="/distribution">
            <template #icon>
              <i class="el-icon-send"></i>
            </template>
            分发记录
          </el-menu-item>
          <el-menu-item index="/statistics">
            <template #icon>
              <i class="el-icon-data-analysis"></i>
            </template>
            数据统计
          </el-menu-item>
          <el-menu-item index="/system">
            <template #icon>
              <i class="el-icon-setting"></i>
            </template>
            系统管理
          </el-menu-item>
          <el-menu-item index="/tutorial">
            <template #icon>
              <i class="el-icon-document"></i>
            </template>
            使用教程
          </el-menu-item>
        </el-menu>
      </div>
      
      <!-- 主内容区 -->
      <div class="app-main-container">
        <!-- 顶部导航栏 -->
        <div class="app-header">
          <div class="header-left">
            <el-breadcrumb separator="/">
              <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
              <el-breadcrumb-item v-if="currentPath !== '/'">
                {{ currentPathName }}
              </el-breadcrumb-item>
            </el-breadcrumb>
          </div>
          <div class="header-right">
            <el-dropdown>
              <span class="user-info">
                <i class="el-icon-user"></i>
                <span>{{ userName }}</span>
                <i class="el-icon-arrow-down"></i>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="goToProfile">个人中心</el-dropdown-item>
                  <el-dropdown-item @click="changePassword">修改密码</el-dropdown-item>
                  <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
        
        <!-- 内容区域 -->
        <div class="app-content">
          <router-view />
        </div>
      </div>
    </template>
    <template v-else>
      <!-- 未登录时直接显示路由组件（登录/注册页面） -->
      <router-view />
    </template>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      activeMenu: '/',
      currentPath: '/',
      currentPathName: '首页',
      isLoggedIn: false,
      userName: '管理员'
    }
  },
  created() {
    this.checkLoginStatus()
  },
  watch: {
    $route: {
      handler(to) {
        this.checkLoginStatus()
        if (this.isLoggedIn) {
          this.activeMenu = to.path
          this.currentPath = to.path
          this.updatePathName(to.path)
        }
      },
      immediate: true
    }
  },
  methods: {
    checkLoginStatus() {
      this.isLoggedIn = !!localStorage.getItem('token')
      const userInfo = localStorage.getItem('user')
      if (userInfo) {
        try {
          const user = JSON.parse(userInfo)
          this.userName = user.name || '管理员'
        } catch (e) {
          console.error('解析用户信息失败', e)
        }
      }
    },
    handleMenuSelect(key) {
      this.$router.push(key)
    },
    updatePathName(path) {
      const pathMap = {
        '/': '首页',
        '/account': '账号管理',
        '/content': '内容编辑',
        '/distribution': '分发记录',
        '/statistics': '数据统计',
        '/system': '系统管理',
        '/tutorial': '使用教程'
      }
      this.currentPathName = pathMap[path] || path
    },
    goToProfile() {
      this.$message.info('跳转到个人中心')
    },
    changePassword() {
      this.$message.info('打开修改密码对话框')
    },
    logout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 清除登录信息
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        localStorage.removeItem('remember')
        this.isLoggedIn = false
        this.$message.success('已退出登录')
        this.$router.push('/login')
      }).catch(() => {
      })
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-color);
  background-color: var(--white-color);
}

.app-container {
  width: 100%;
  min-height: 100vh;
  position: relative;
}

/* 侧边栏样式 */
.app-sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: 240px;
  background: var(--primary-color);
  box-shadow: 2px 0 6px rgba(129, 197, 112, 0.35);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 100;
  display: flex;
  flex-direction: column;
}

/* Logo区域 */
.logo {
  padding: 24px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 16px;
  background: rgba(255, 255, 255, 0.1);
}

.logo h1 {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 4px;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.logo p {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
  font-weight: 500;
}

/* 菜单样式 */
.app-menu {
  border-right: none;
  flex: 1;
  overflow-y: auto;
}

.app-menu .el-menu-item {
  height: 56px;
  line-height: 56px;
  margin: 0 12px;
  border-radius: 8px;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.3s ease;
}

.app-menu .el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.app-menu .el-menu-item.is-active {
  background-color: var(--secondary-color) !important;
  box-shadow: 0 4px 12px rgba(168, 213, 153, 0.4);
}

/* 主内容区域 */
.app-main-container {
  margin-left: 240px;
  width: calc(100% - 240px);
  min-height: 100vh;
  background-color: var(--white-color);
}

/* 顶部导航栏 */
.app-header {
  position: fixed;
  left: 240px;
  right: 0;
  top: 0;
  height: 64px;
  background: var(--white-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  z-index: 99;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s;
}

.user-info:hover {
  background-color: var(--light-color);
}

/* 内容区域 */
.app-content {
  padding: 88px 24px 24px;
  background-color: var(--white-color);
  min-height: 100vh;
}

/* 确保主内容区域文字清晰可见 */
.app-content {
  color: var(--text-color);
}

.app-content h1,
.app-content h2,
.app-content h3,
.app-content h4,
.app-content h5,
.app-content h6 {
  color: var(--primary-color);
  font-weight: 600;
}

.app-content p,
.app-content span,
.app-content div {
  color: var(--text-color);
}

/* 响应式设计 */
@media screen and (max-width: 768px) {
  .app-sidebar {
    width: 200px;
  }
  
  .app-main-container {
    margin-left: 200px;
    width: calc(100% - 200px);
  }
  
  .app-header {
    left: 200px;
  }
  
  .logo h1 {
    font-size: 16px;
  }
  
  .app-content {
    padding: 88px 16px 16px;
  }
}
</style>