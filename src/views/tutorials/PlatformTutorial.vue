<template>
  <div class="platform-tutorial-container">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/tutorial' }">使用教程</el-breadcrumb-item>
      <el-breadcrumb-item>{{ platform.name }}</el-breadcrumb-item>
    </el-breadcrumb>
    
    <div class="platform-header">
      <div class="platform-icon">{{ platform.icon }}</div>
      <h1 class="platform-name">{{ platform.name }}</h1>
      <p class="platform-description">{{ platform.description }}</p>
    </div>
    
    <el-tabs type="border-card" class="tutorial-tabs">
      <el-tab-pane label="账号连接">
        <div class="tutorial-content">
          <h3>如何连接{{ platform.name }}账号</h3>
          <ol>
            <li>进入"账号管理"页面</li>
            <li>点击"添加账号"按钮</li>
            <li>在平台列表中选择"{{ platform.name }}"</li>
            <li>按照提示完成{{ platform.name }}的授权流程</li>
            <li>授权成功后，账号会显示在账号列表中</li>
          </ol>
          <div class="tips">
            <h4>注意事项：</h4>
            <ul>
              <li>确保您拥有{{ platform.name }}账号的管理权限</li>
              <li>授权过程中请不要关闭浏览器窗口</li>
              <li>如果授权失败，请检查网络连接并重试</li>
            </ul>
          </div>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="内容规范">
        <div class="tutorial-content">
          <h3>{{ platform.name }}内容规范</h3>
          <p>在{{ platform.name }}平台发布内容时，需要遵守以下规范：</p>
          <ul>
            <li v-for="rule in platform.rules" :key="rule.id">
              {{ rule.content }}
            </li>
          </ul>
          <div class="tips">
            <h4>违规内容：</h4>
            <ul>
              <li>违法违规信息</li>
              <li>侵权内容</li>
              <li>垃圾广告</li>
              <li>虚假信息</li>
            </ul>
          </div>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="防封号措施">
        <div class="tutorial-content">
          <h3>{{ platform.name }}防封号措施</h3>
          <p>为了避免{{ platform.name }}账号被封禁，建议采取以下措施：</p>
          <ol>
            <li>设置合理的请求间隔（建议5-10秒）</li>
            <li>控制每日操作频率，避免短时间内大量操作</li>
            <li>模拟人工操作，避免机械性的重复动作</li>
            <li>定期更换IP地址（如果可能）</li>
            <li>遵守{{ platform.name }}的社区规范</li>
            <li>避免发布敏感内容</li>
          </ol>
          <div class="tips">
            <h4>系统防封号功能：</h4>
            <p>本系统已内置防封号功能，您可以在账号管理中为每个账号单独设置防封号参数。</p>
          </div>
        </div>
      </el-tab-pane>
      
      <el-tab-pane label="最佳实践">
        <div class="tutorial-content">
          <h3>{{ platform.name }}运营最佳实践</h3>
          <ul>
            <li v-for="practice in platform.practices" :key="practice.id">
              {{ practice.content }}
            </li>
          </ul>
          <div class="tips">
            <h4>发布时间建议：</h4>
            <p>根据{{ platform.name }}平台的用户活跃时间，建议在以下时间段发布内容：</p>
            <ul>
              <li>工作日：晚上 7:00 - 9:00</li>
              <li>周末：上午 10:00 - 12:00，晚上 8:00 - 10:00</li>
            </ul>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
export default {
  name: 'PlatformTutorial',
  data() {
    return {
      platform: {
        id: '',
        name: '',
        icon: '',
        description: '',
        rules: [],
        practices: []
      }
    }
  },
  created() {
    this.loadPlatformData()
  },
  watch: {
    $route: {
      handler() {
        this.loadPlatformData()
      },
      immediate: true
    }
  },
  methods: {
    loadPlatformData() {
      const platformId = this.$route.params.id
      const platforms = {
        facebook: {
          id: 'facebook',
          name: 'Facebook',
          icon: '📘',
          description: '全球最大的社交平台，适合品牌推广和用户互动',
          rules: [
            { id: 1, content: '内容长度控制在2000字符以内' },
            { id: 2, content: '图片尺寸建议1200x630像素' },
            { id: 3, content: '视频长度不超过120分钟' },
            { id: 4, content: '避免使用过度营销的语言' }
          ],
          practices: [
            { id: 1, content: '定期发布高质量内容，保持活跃度' },
            { id: 2, content: '积极回复用户评论，增强互动' },
            { id: 3, content: '使用吸引人的标题和图片' },
            { id: 4, content: '利用Facebook Insights分析数据' },
            { id: 5, content: '合理使用Facebook广告提升曝光' }
          ]
        },
        instagram: {
          id: 'instagram',
          name: 'Instagram',
          icon: '📷',
          description: '图片和视频分享平台，适合视觉内容营销',
          rules: [
            { id: 1, content: '图片尺寸建议1080x1080像素' },
            { id: 2, content: '视频长度不超过60秒' },
            { id: 3, content: '故事内容24小时后自动消失' },
            { id: 4, content: '使用相关标签提高曝光' }
          ],
          practices: [
            { id: 1, content: '保持统一的视觉风格' },
            { id: 2, content: '使用高质量的图片和视频' },
            { id: 3, content: '合理使用hashtag，不要过度' },
            { id: 4, content: '与粉丝互动，回复评论' },
            { id: 5, content: '利用Instagram Stories增加互动' }
          ]
        },
        twitter: {
          id: 'twitter',
          name: 'Twitter',
          icon: '🐦',
          description: '实时信息分享平台，适合新闻和快速更新',
          rules: [
            { id: 1, content: '推文长度限制为280字符' },
            { id: 2, content: '可以添加图片、视频和链接' },
            { id: 3, content: '使用@提及其他用户' },
            { id: 4, content: '使用#标签增加曝光' }
          ],
          practices: [
            { id: 1, content: '保持简短有力的内容' },
            { id: 2, content: '及时回复用户提及' },
            { id: 3, content: '使用图片和视频增加吸引力' },
            { id: 4, content: '定期发布，保持活跃度' },
            { id: 5, content: '参与热门话题讨论' }
          ]
        },
        linkedin: {
          id: 'linkedin',
          name: 'LinkedIn',
          icon: '💼',
          description: '专业社交平台，适合B2B营销和职业网络',
          rules: [
            { id: 1, content: '保持专业的内容风格' },
            { id: 2, content: '分享有价值的行业信息' },
            { id: 3, content: '避免过度营销的内容' },
            { id: 4, content: '尊重专业网络的礼仪' }
          ],
          practices: [
            { id: 1, content: '完善个人和公司资料' },
            { id: 2, content: '分享行业见解和专业知识' },
            { id: 3, content: '参与行业群组讨论' },
            { id: 4, content: '建立和维护专业网络' },
            { id: 5, content: '定期发布高质量内容' }
          ]
        },
        github: {
          id: 'github',
          name: 'GitHub',
          icon: '💻',
          description: '代码托管平台，适合技术项目和开源社区',
          rules: [
            { id: 1, content: '遵守开源协议' },
            { id: 2, content: '编写清晰的README文件' },
            { id: 3, content: '使用合理的提交信息' },
            { id: 4, content: '尊重社区贡献规则' }
          ],
          practices: [
            { id: 1, content: '保持代码仓库的整洁' },
            { id: 2, content: '定期更新和维护项目' },
            { id: 3, content: '积极参与开源社区' },
            { id: 4, content: '使用GitHub Actions自动化工作流' },
            { id: 5, content: '建立清晰的分支管理策略' }
          ]
        },
        bilibili: {
          id: 'bilibili',
          name: 'B站',
          icon: '📺',
          description: '年轻人喜爱的视频分享平台，适合二次元和游戏内容',
          rules: [
            { id: 1, content: '视频长度建议5-15分钟' },
            { id: 2, content: '使用合适的分区和标签' },
            { id: 3, content: '遵守社区规范，避免违规内容' },
            { id: 4, content: '尊重原创，避免抄袭' }
          ],
          practices: [
            { id: 1, content: '制作高质量的视频内容' },
            { id: 2, content: '与观众互动，回复弹幕和评论' },
            { id: 3, content: '参与平台活动和挑战' },
            { id: 4, content: '建立独特的个人风格' },
            { id: 5, content: '定期更新，保持粉丝粘性' }
          ]
        },
        xiaohongshu: {
          id: 'xiaohongshu',
          name: '小红书',
          icon: '📖',
          description: '生活方式分享平台，适合美妆、时尚和生活内容',
          rules: [
            { id: 1, content: '图片尺寸建议3:4或1:1' },
            { id: 2, content: '标题简洁吸引人' },
            { id: 3, content: '内容真实有价值' },
            { id: 4, content: '避免过度营销和广告' }
          ],
          practices: [
            { id: 1, content: '分享真实的使用体验' },
            { id: 2, content: '使用高质量的图片' },
            { id: 3, content: '添加相关标签增加曝光' },
            { id: 4, content: '与粉丝互动，回复评论' },
            { id: 5, content: '定期发布内容，保持活跃度' }
          ]
        },
        kuaishou: {
          id: 'kuaishou',
          name: '快手',
          icon: '🎵',
          description: '短视频平台，适合娱乐和生活内容',
          rules: [
            { id: 1, content: '视频长度建议15-60秒' },
            { id: 2, content: '使用吸引人的封面和标题' },
            { id: 3, content: '遵守社区规范，避免违规内容' },
            { id: 4, content: '尊重原创，避免抄袭' }
          ],
          practices: [
            { id: 1, content: '制作有趣有创意的内容' },
            { id: 2, content: '使用热门音乐增加曝光' },
            { id: 3, content: '与粉丝互动，回复评论' },
            { id: 4, content: '参与平台挑战和活动' },
            { id: 5, content: '定期更新，保持活跃度' }
          ]
        },
        douyin: {
          id: 'douyin',
          name: '抖音',
          icon: '🎬',
          description: '流行的短视频平台，适合创意内容和挑战',
          rules: [
            { id: 1, content: '视频长度建议15-60秒' },
            { id: 2, content: '使用吸引人的封面和标题' },
            { id: 3, content: '遵守社区规范，避免违规内容' },
            { id: 4, content: '尊重原创，避免抄袭' }
          ],
          practices: [
            { id: 1, content: '制作创意有趣的内容' },
            { id: 2, content: '使用热门音乐和特效' },
            { id: 3, content: '参与平台挑战和话题' },
            { id: 4, content: '与粉丝互动，回复评论' },
            { id: 5, content: '定期更新，保持活跃度' }
          ]
        },
        xigua: {
          id: 'xigua',
          name: '西瓜视频',
          icon: '🍉',
          description: '长视频平台，适合影视和资讯内容',
          rules: [
            { id: 1, content: '视频长度建议3-30分钟' },
            { id: 2, content: '使用清晰的标题和封面' },
            { id: 3, content: '遵守版权规定，避免侵权' },
            { id: 4, content: '内容真实有价值' }
          ],
          practices: [
            { id: 1, content: '制作高质量的长视频内容' },
            { id: 2, content: '使用清晰的视频结构' },
            { id: 3, content: '添加准确的标签和分类' },
            { id: 4, content: '与观众互动，回复评论' },
            { id: 5, content: '定期更新，保持粉丝粘性' }
          ]
        },
        wechat: {
          id: 'wechat',
          name: '视频号',
          icon: '💬',
          description: '微信生态内的视频平台，适合私域流量运营',
          rules: [
            { id: 1, content: '视频长度建议15-60秒' },
            { id: 2, content: '使用吸引人的封面和标题' },
            { id: 3, content: '遵守微信平台规范' },
            { id: 4, content: '内容积极健康' }
          ],
          practices: [
            { id: 1, content: '制作适合微信用户的内容' },
            { id: 2, content: '利用微信生态进行传播' },
            { id: 3, content: '与粉丝互动，回复评论' },
            { id: 4, content: '定期更新，保持活跃度' },
            { id: 5, content: '结合公众号和小程序进行运营' }
          ]
        }
      }
      
      this.platform = platforms[platformId] || {
        id: platformId,
        name: '未知平台',
        icon: '❓',
        description: '暂无教程信息',
        rules: [],
        practices: []
      }
    }
  }
}
</script>

<style scoped>
.platform-tutorial-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.platform-header {
  text-align: center;
  margin: 32px 0;
}

.platform-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.platform-name {
  font-size: 24px;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 8px;
}

.platform-description {
  color: var(--text-light);
  font-size: 16px;
  max-width: 600px;
  margin: 0 auto;
}

.tutorial-tabs {
  margin-top: 32px;
}

.tutorial-content {
  padding: 24px;
  background-color: var(--light-color);
  border-radius: 4px;
  margin-top: 16px;
}

.tutorial-content h3 {
  color: var(--primary-color);
  margin-bottom: 16px;
  font-size: 18px;
  font-weight: 600;
}

.tutorial-content h4 {
  color: var(--text-color);
  margin: 16px 0 8px;
  font-size: 16px;
  font-weight: 600;
}

.tutorial-content ol,
.tutorial-content ul {
  margin-left: 20px;
  margin-bottom: 16px;
}

.tutorial-content li {
  margin-bottom: 8px;
  color: var(--text-color);
  line-height: 1.5;
}

.tips {
  margin-top: 24px;
  padding: 16px;
  background-color: rgba(129, 197, 112, 0.1);
  border-radius: 4px;
  border-left: 4px solid var(--primary-color);
}

.tips h4 {
  color: var(--primary-color);
  margin-top: 0;
}
</style>