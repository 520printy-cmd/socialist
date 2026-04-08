<template>
  <div class="tutorial-container">
    <h1 class="primary-text">使用教程</h1>
    <p class="text-light">了解如何使用 Socialist 海外社媒一键分发系统</p>
    
    <el-accordion :default-active-key="['1']" class="tutorial-accordion">
      <el-collapse-item title="账号连接" name="1">
        <div class="tutorial-content">
          <h3>如何连接社交媒体账号</h3>
          <ol>
            <li>进入"账号管理"页面</li>
            <li>点击"添加账号"按钮</li>
            <li>选择要连接的平台（Facebook、Instagram、Twitter等）</li>
            <li>按照提示完成授权流程</li>
            <li>授权成功后，账号会显示在列表中</li>
          </ol>
        </div>
      </el-collapse-item>
      <el-collapse-item title="内容创建" name="2">
        <div class="tutorial-content">
          <h3>如何创建社交媒体内容</h3>
          <ol>
            <li>进入"内容编辑"页面</li>
            <li>点击"创建内容"按钮</li>
            <li>填写内容标题、选择内容类型</li>
            <li>上传图片或视频素材</li>
            <li>编辑内容正文</li>
            <li>保存为草稿或直接发布</li>
          </ol>
        </div>
      </el-collapse-item>
      <el-collapse-item title="内容分发" name="3">
        <div class="tutorial-content">
          <h3>如何分发内容到多个平台</h3>
          <ol>
            <li>在"内容编辑"页面选择要分发的内容</li>
            <li>点击"分发"按钮</li>
            <li>选择要分发的目标平台</li>
            <li>设置分发时间（立即或定时）</li>
            <li>点击"确认分发"按钮</li>
            <li>在"分发记录"页面查看分发状态</li>
          </ol>
        </div>
      </el-collapse-item>
      <el-collapse-item title="数据统计" name="4">
        <div class="tutorial-content">
          <h3>如何查看数据统计</h3>
          <ol>
            <li>进入"数据统计"页面</li>
            <li>查看各项统计指标（浏览量、互动数、粉丝增长等）</li>
            <li>查看平台流量分布图表</li>
            <li>查看月度趋势图表</li>
            <li>根据数据调整您的社交媒体策略</li>
          </ol>
        </div>
      </el-collapse-item>
      <el-collapse-item title="系统设置" name="5">
        <div class="tutorial-content">
          <h3>如何配置系统设置</h3>
          <ol>
            <li>进入"系统管理"页面</li>
            <li>在"基本设置"中配置系统名称、管理员邮箱等</li>
            <li>在"API设置"中配置各平台的API密钥</li>
            <li>在"安全设置"中修改密码、设置登录限制等</li>
            <li>保存设置后，系统会立即应用新的配置</li>
          </ol>
        </div>
      </el-collapse-item>
    </el-accordion>
  </div>
</template>

<script>
export default {
  name: 'Tutorial'
}
</script>

<style scoped>
.tutorial-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tutorial-accordion {
  margin-top: 24px;
}

.tutorial-content {
  padding: 20px;
  background-color: var(--light-color);
  border-radius: 4px;
  margin-top: 10px;
}

.tutorial-content h3 {
  color: var(--primary-color);
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
}

.tutorial-content ol {
  margin-left: 20px;
}

.tutorial-content li {
  margin-bottom: 8px;
  color: var(--text-color);
}

.el-collapse-item__header {
  font-weight: 500;
  color: var(--primary-color);
}

.el-collapse-item__header:hover {
  background-color: rgba(129, 197, 112, 0.1);
}
</style>