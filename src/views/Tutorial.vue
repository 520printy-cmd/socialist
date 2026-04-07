<template>
  <div class="tutorial">
    <div class="page-header">
      <h1>使用教程</h1>
      <p>海外社媒一键分发系统完整使用指南</p>
    </div>
    
    <div class="tutorial-content">
      <div class="tutorial-nav">
        <div class="nav-item" :class="{ active: activeSection === 'quick-start' }" @click="scrollToSection('quick-start')">
          <div class="nav-icon">🚀</div>
          <div class="nav-text">快速开始</div>
        </div>
        <div class="nav-item" :class="{ active: activeSection === 'account' }" @click="scrollToSection('account')">
          <div class="nav-icon">👤</div>
          <div class="nav-text">账号管理</div>
        </div>
        <div class="nav-item" :class="{ active: activeSection === 'api' }" @click="scrollToSection('api')">
          <div class="nav-icon">🔑</div>
          <div class="nav-text">API申请</div>
        </div>
        <div class="nav-item" :class="{ active: activeSection === 'content' }" @click="scrollToSection('content')">
          <div class="nav-icon">✏️</div>
          <div class="nav-text">内容编辑</div>
        </div>
        <div class="nav-item" :class="{ active: activeSection === 'distribution' }" @click="scrollToSection('distribution')">
          <div class="nav-icon">📤</div>
          <div class="nav-text">内容分发</div>
        </div>
        <div class="nav-item" :class="{ active: activeSection === 'statistics' }" @click="scrollToSection('statistics')">
          <div class="nav-icon">📊</div>
          <div class="nav-text">数据统计</div>
        </div>
      </div>
      
      <div class="tutorial-main">
        <section id="quick-start" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">🚀</span>
            快速开始
          </h2>
          <div class="section-content">
            <div class="step-card">
              <div class="step-number">1</div>
              <div class="step-content">
                <h3>注册登录</h3>
                <p>访问系统，使用您的账号登录。如果是首次使用，请联系管理员创建账号。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-number">2</div>
              <div class="step-content">
                <h3>申请平台API</h3>
                <p>按照下方API申请指南，获取各社交平台的API密钥。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-number">3</div>
              <div class="step-content">
                <h3>绑定账号</h3>
                <p>在账号管理页面，添加并绑定您的社交平台账号。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-number">4</div>
              <div class="step-content">
                <h3>创建内容</h3>
                <p>在内容编辑页面，创作您要分发的内容。</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-number">5</div>
              <div class="step-content">
                <h3>一键分发</h3>
                <p>选择目标平台，点击一键分发，内容将同时发布到多个平台。</p>
              </div>
            </div>
          </div>
        </section>
        
        <section id="api" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">🔑</span>
            API申请指南
          </h2>
          <div class="section-content">
            <el-tabs v-model="activePlatform" class="api-tabs">
              <el-tab-pane label="Facebook" name="facebook">
                <div class="platform-guide">
                  <h3>Facebook API 申请步骤</h3>
                  <div class="guide-steps">
                    <div class="guide-step">
                      <h4>1. 访问 Facebook for Developers</h4>
                      <p>打开 <a href="https://developers.facebook.com/" target="_blank">https://developers.facebook.com/</a></p>
                    </div>
                    <div class="guide-step">
                      <h4>2. 创建应用</h4>
                      <p>点击"我的应用" → "创建应用"，选择"商业"类型应用。</p>
                    </div>
                    <div class="guide-step">
                      <h4>3. 配置应用</h4>
                      <p>填写应用名称、联系邮箱，完成安全验证。</p>
                    </div>
                    <div class="guide-step">
                      <h4>4. 添加产品</h4>
                      <p>在产品面板中，添加"Facebook Login"和"Marketing API"。</p>
                    </div>
                    <div class="guide-step">
                      <h4>5. 获取访问令牌</h4>
                      <p>在"工具" → "Graph API Explorer"中生成访问令牌。</p>
                    </div>
                    <div class="guide-step">
                      <h4>6. 申请权限</h4>
                      <p>确保申请以下权限：pages_manage_posts、pages_read_engagement、pages_show_list</p>
                    </div>
                  </div>
                  <el-alert
                    title="注意事项"
                    type="warning"
                    :closable="false"
                    class="api-alert"
                  >
                    <ul>
                      <li>应用需要经过 Facebook 审核才能获得高级权限</li>
                      <li>开发模式下，只有测试用户可以使用</li>
                      <li>请妥善保管您的 App ID 和 App Secret</li>
                    </ul>
                  </el-alert>
                </div>
              </el-tab-pane>
              
              <el-tab-pane label="Instagram" name="instagram">
                <div class="platform-guide">
                  <h3>Instagram API 申请步骤</h3>
                  <div class="guide-steps">
                    <div class="guide-step">
                      <h4>1. 准备工作</h4>
                      <p>确保您有一个 Instagram 商业账号或创作者账号，并关联到 Facebook 公共主页。</p>
                    </div>
                    <div class="guide-step">
                      <h4>2. 创建 Facebook 应用</h4>
                      <p>访问 <a href="https://developers.facebook.com/" target="_blank">https://developers.facebook.com/</a>，创建一个商业类型应用。</p>
                    </div>
                    <div class="guide-step">
                      <h4>3. 添加 Instagram Graph API</h4>
                      <p>在产品面板中添加"Instagram Graph API"产品。</p>
                    </div>
                    <div class="guide-step">
                      <h4>4. 配置应用</h4>
                      <p>在应用设置中配置"有效的 OAuth 跳转 URI"。</p>
                    </div>
                    <div class="guide-step">
                      <h4>5. 获取访问令牌</h4>
                      <p>通过 Facebook Login 获取长期访问令牌。</p>
                    </div>
                    <div class="guide-step">
                      <h4>6. 获取 Instagram 业务账号 ID</h4>
                      <p>通过 Graph API 查询您的 Instagram 业务账号 ID。</p>
                    </div>
                  </div>
                  <el-alert
                    title="注意事项"
                    type="warning"
                    :closable="false"
                    class="api-alert"
                  >
                    <ul>
                      <li>Instagram API 只能通过 Facebook 应用申请</li>
                      <li>必须使用 Instagram 商业账号或创作者账号</li>
                      <li>需要关联 Facebook 公共主页</li>
                    </ul>
                  </el-alert>
                </div>
              </el-tab-pane>
              
              <el-tab-pane label="Twitter/X" name="twitter">
                <div class="platform-guide">
                  <h3>Twitter/X API 申请步骤</h3>
                  <div class="guide-steps">
                    <div class="guide-step">
                      <h4>1. 访问 Twitter Developer Portal</h4>
                      <p>打开 <a href="https://developer.twitter.com/" target="_blank">https://developer.twitter.com/</a></p>
                    </div>
                    <div class="guide-step">
                      <h4>2. 注册开发者账号</h4>
                      <p>使用您的 Twitter 账号登录，并注册成为开发者。</p>
                    </div>
                    <div class="guide-step">
                      <h4>3. 创建项目和应用</h4>
                      <p>创建一个新项目，然后在项目中创建应用。</p>
                    </div>
                    <div class="guide-step">
                      <h4>4. 选择 API 套餐</h4>
                      <p>根据需求选择 Free、Basic 或 Pro 套餐。</p>
                    </div>
                    <div class="guide-step">
                      <h4>5. 配置应用权限</h4>
                      <p>在用户认证设置中，设置应用权限为"Read and Write"。</p>
                    </div>
                    <div class="guide-step">
                      <h4>6. 获取 API 密钥</h4>
                      <p>在"Keys and tokens"页面，生成并复制 API Key、API Secret、Access Token 和 Access Token Secret。</p>
                    </div>
                  </div>
                  <el-alert
                    title="注意事项"
                    type="warning"
                    :closable="false"
                    class="api-alert"
                  >
                    <ul>
                      <li>Free 套餐有请求次数限制</li>
                      <li>保存好您的 API 密钥，只显示一次</li>
                      <li>根据需要申请合适的权限级别</li>
                    </ul>
                  </el-alert>
                </div>
              </el-tab-pane>
              
              <el-tab-pane label="Pinterest" name="pinterest">
                <div class="platform-guide">
                  <h3>Pinterest API 申请步骤</h3>
                  <div class="guide-steps">
                    <div class="guide-step">
                      <h4>1. 访问 Pinterest Developers</h4>
                      <p>打开 <a href="https://developers.pinterest.com/" target="_blank">https://developers.pinterest.com/</a></p>
                    </div>
                    <div class="guide-step">
                      <h4>2. 创建应用</h4>
                      <p>点击"Create app"，填写应用名称和描述。</p>
                    </div>
                    <div class="guide-step">
                      <h4>3. 配置应用</h4>
                      <p>在应用设置中，添加"Redirect URIs"。</p>
                    </div>
                    <div class="guide-step">
                      <h4>4. 申请权限</h4>
                      <p>选择需要的权限范围：boards:read、boards:write、pins:read、pins:write</p>
                    </div>
                    <div class="guide-step">
                      <h4>5. 获取 API 密钥</h4>
                      <p>复制 App ID 和 App Secret。</p>
                    </div>
                    <div class="guide-step">
                      <h4>6. 生成访问令牌</h4>
                      <p>使用 OAuth 2.0 流程获取访问令牌。</p>
                    </div>
                  </div>
                  <el-alert
                    title="注意事项"
                    type="warning"
                    :closable="false"
                    class="api-alert"
                  >
                    <ul>
                      <li>Pinterest API 有速率限制</li>
                      <li>开发模式下有使用限制</li>
                      <li>需要申请生产访问权限才能正式使用</li>
                    </ul>
                  </el-alert>
                </div>
              </el-tab-pane>
              
              <el-tab-pane label="WordPress" name="wordpress">
                <div class="platform-guide">
                  <h3>WordPress API 配置步骤</h3>
                  <div class="guide-steps">
                    <div class="guide-step">
                      <h4>1. 确认 WordPress 版本</h4>
                      <p>确保您的 WordPress 版本在 4.7 或以上，REST API 已内置。</p>
                    </div>
                    <div class="guide-step">
                      <h4>2. 启用 REST API</h4>
                      <p>WordPress REST API 默认已启用，访问 <code>https://your-site.com/wp-json/</code> 验证。</p>
                    </div>
                    <div class="guide-step">
                      <h4>3. 创建应用密码</h4>
                      <p>在 WordPress 后台 → 用户 → 个人资料页面，创建应用密码。</p>
                    </div>
                    <div class="guide-step">
                      <h4>4. 或安装 JWT 认证插件</h4>
                      <p>安装"JWT Authentication for WP REST API"插件，配置密钥。</p>
                    </div>
                    <div class="guide-step">
                      <h4>5. 获取认证信息</h4>
                      <p>记录您的 WordPress 站点地址、用户名和应用密码（或 JWT 令牌）。</p>
                    </div>
                    <div class="guide-step">
                      <h4>6. 测试连接</h4>
                      <p>使用 API 工具测试能否成功创建文章。</p>
                    </div>
                  </div>
                  <el-alert
                    title="注意事项"
                    type="warning"
                    :closable="false"
                    class="api-alert"
                  >
                    <ul>
                      <li>建议使用 HTTPS 保护 API 通信</li>
                      <li>应用密码比普通密码更安全</li>
                      <li>定期更换应用密码</li>
                    </ul>
                  </el-alert>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </section>
        
        <section id="account" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">👤</span>
            账号管理
          </h2>
          <div class="section-content">
            <div class="feature-card">
              <h3>添加新账号</h3>
              <ol>
                <li>进入"账号管理"页面</li>
                <li>点击"新增账号"按钮</li>
                <li>选择要绑定的平台</li>
                <li>填写 API 密钥和相关信息</li>
                <li>点击"授权"完成绑定</li>
              </ol>
            </div>
            <div class="feature-card">
              <h3>账号状态管理</h3>
              <ul>
                <li><strong>正常</strong>：账号已授权，可以正常使用</li>
                <li><strong>授权过期</strong>：需要重新授权</li>
                <li><strong>异常</strong>：账号出现问题，请检查</li>
              </ul>
            </div>
            <div class="feature-card">
              <h3>编辑和删除账号</h3>
              <p>您可以随时编辑账号信息或删除不再使用的账号。删除账号不会影响已分发的内容。</p>
            </div>
          </div>
        </section>
        
        <section id="content" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">✏️</span>
            内容编辑
          </h2>
          <div class="section-content">
            <div class="content-types">
              <div class="content-type-card">
                <h4>📝 文案</h4>
                <p>纯文字内容，支持表情符号、话题标签、@提及等。</p>
              </div>
              <div class="content-type-card">
                <h4>🖼️ 图片</h4>
                <p>上传单张或多张图片，支持 JPG、PNG、GIF 格式。</p>
              </div>
              <div class="content-type-card">
                <h4>🎬 视频</h4>
                <p>上传视频文件，支持 MP4、MOV 等常见格式。</p>
              </div>
              <div class="content-type-card">
                <h4>📰 混合内容</h4>
                <p>图文或视频组合，丰富内容形式。</p>
              </div>
            </div>
            <div class="feature-card">
              <h3>内容预览</h3>
              <p>编辑完成后，点击"预览"按钮，可以查看内容在不同平台的显示效果。</p>
            </div>
            <div class="feature-card">
              <h3>保存草稿</h3>
              <p>如果您还没有准备好分发，可以先保存为草稿，稍后继续编辑。</p>
            </div>
          </div>
        </section>
        
        <section id="distribution" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">📤</span>
            内容分发
          </h2>
          <div class="section-content">
            <div class="feature-card">
              <h3>选择分发账号</h3>
              <p>在内容编辑完成后，选择要分发到的账号。您可以同时选择多个平台的多个账号。</p>
            </div>
            <div class="feature-card">
              <h3>即时分发</h3>
              <p>选择"即时分发"，点击"一键分发"，内容将立即发布到所有选择的平台。</p>
            </div>
            <div class="feature-card">
              <h3>定时分发</h3>
              <p>选择"定时分发"，设置发布时间，系统将在指定时间自动发布内容。支持跨时区设置。</p>
            </div>
            <div class="feature-card">
              <h3>分发记录</h3>
              <p>在"分发记录"页面，您可以查看所有分发任务的状态，包括成功、失败、待分发等。</p>
            </div>
          </div>
        </section>
        
        <section id="statistics" class="tutorial-section">
          <h2 class="section-title">
            <span class="title-icon">📊</span>
            数据统计
          </h2>
          <div class="section-content">
            <div class="stats-grid">
              <div class="stat-item">
                <h4>核心数据</h4>
                <p>总曝光量、总点赞数、总评论数、总转发数、总粉丝增长等核心指标一目了然。</p>
              </div>
              <div class="stat-item">
                <h4>平台对比</h4>
                <p>对比不同平台的数据表现，了解哪个平台效果最好。</p>
              </div>
              <div class="stat-item">
                <h4>趋势分析</h4>
                <p>查看数据随时间的变化趋势，发现最佳发布时间。</p>
              </div>
              <div class="stat-item">
                <h4>内容效果</h4>
                <p>分析不同内容类型的表现，优化内容策略。</p>
              </div>
            </div>
            <div class="feature-card">
              <h3>数据导出</h3>
              <p>您可以将统计数据导出为 Excel 或 CSV 格式，方便进行更深入的分析。</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Tutorial',
  data() {
    return {
      activeSection: 'quick-start',
      activePlatform: 'facebook'
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    scrollToSection(sectionId) {
      this.activeSection = sectionId
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    handleScroll() {
      const sections = ['quick-start', 'api', 'account', 'content', 'distribution', 'statistics']
      const scrollPosition = window.scrollY + 200
      
      for (const sectionId of sections.reverse()) {
        const element = document.getElementById(sectionId)
        if (element && element.offsetTop <= scrollPosition) {
          this.activeSection = sectionId
          break
        }
      }
    }
  }
}
</script>

<style scoped>
.tutorial {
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

.tutorial-content {
  display: flex;
  gap: 24px;
}

.tutorial-nav {
  width: 240px;
  flex-shrink: 0;
  position: sticky;
  top: 100px;
  align-self: flex-start;
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 8px;
}

.nav-item:hover {
  background-color: #f5f7fa;
}

.nav-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav-icon {
  font-size: 20px;
}

.nav-text {
  font-weight: 500;
  font-size: 14px;
}

.tutorial-main {
  flex: 1;
}

.tutorial-section {
  background: white;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  border: 1px solid #f0f0f0;
}

.section-title {
  font-size: 24px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 2px solid #667eea;
}

.title-icon {
  font-size: 28px;
}

.section-content {
  color: #333;
}

.step-card {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 16px;
  border-left: 4px solid #667eea;
}

.step-number {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  flex-shrink: 0;
}

.step-content h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
}

.step-content p {
  color: #666;
  line-height: 1.6;
}

.feature-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 12px;
}

.feature-card p,
.feature-card ul,
.feature-card ol {
  color: #666;
  line-height: 1.8;
}

.feature-card li {
  margin-bottom: 8px;
}

.content-types {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.content-type-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px;
  border-radius: 8px;
  text-align: center;
}

.content-type-card h4 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.content-type-card p {
  opacity: 0.9;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.stat-item h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
}

.stat-item p {
  color: #666;
  line-height: 1.6;
}

.platform-guide {
  padding: 8px 0;
}

.platform-guide h3 {
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 20px;
}

.guide-steps {
  margin-bottom: 24px;
}

.guide-step {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.guide-step h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
}

.guide-step p {
  color: #666;
  line-height: 1.6;
}

.guide-step code {
  background: #2c3e50;
  color: #667eea;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 13px;
}

.guide-step a {
  color: #667eea;
  text-decoration: none;
}

.guide-step a:hover {
  text-decoration: underline;
}

.api-alert {
  margin-top: 16px;
}

.api-alert ul {
  margin: 8px 0 0 0;
  padding-left: 20px;
}

.api-alert li {
  margin-bottom: 6px;
  color: #666;
}

.api-tabs {
  margin-top: 8px;
}

@media screen and (max-width: 1200px) {
  .tutorial-nav {
    display: none;
  }
}

@media screen and (max-width: 768px) {
  .page-header {
    padding: 24px;
  }
  
  .page-header h1 {
    font-size: 24px;
  }
  
  .tutorial-section {
    padding: 20px;
  }
  
  .content-types,
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .step-card {
    flex-direction: column;
    text-align: center;
  }
}
</style>