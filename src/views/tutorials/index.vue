<template>
  <div class="tutorial-container">
    <h1 class="primary-text">平台使用教程</h1>
    <p class="text-light">选择平台查看详细使用教程</p>
    
    <div class="platforms-grid">
      <el-card v-for="platform in platforms" :key="platform.id" class="platform-card" @click="goToPlatformTutorial(platform.id)">
        <div class="platform-icon">{{ platform.icon }}</div>
        <h3 class="platform-name">{{ platform.name }}</h3>
        <p class="platform-description">{{ platform.description }}</p>
        <el-button type="primary" size="small" class="platform-button">查看教程</el-button>
      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PlatformTutorials',
  data() {
    return {
      platforms: [
        {
          id: 'facebook',
          name: 'Facebook',
          icon: '📘',
          description: '全球最大的社交平台，适合品牌推广和用户互动'
        },
        {
          id: 'instagram',
          name: 'Instagram',
          icon: '📷',
          description: '图片和视频分享平台，适合视觉内容营销'
        },
        {
          id: 'twitter',
          name: 'Twitter',
          icon: '🐦',
          description: '实时信息分享平台，适合新闻和快速更新'
        },
        {
          id: 'linkedin',
          name: 'LinkedIn',
          icon: '💼',
          description: '专业社交平台，适合B2B营销和职业网络'
        },
        {
          id: 'github',
          name: 'GitHub',
          icon: '💻',
          description: '代码托管平台，适合技术项目和开源社区'
        },
        {
          id: 'bilibili',
          name: 'B站',
          icon: '📺',
          description: '年轻人喜爱的视频分享平台，适合二次元和游戏内容'
        },
        {
          id: 'xiaohongshu',
          name: '小红书',
          icon: '📖',
          description: '生活方式分享平台，适合美妆、时尚和生活内容'
        },
        {
          id: 'kuaishou',
          name: '快手',
          icon: '🎵',
          description: '短视频平台，适合娱乐和生活内容'
        },
        {
          id: 'douyin',
          name: '抖音',
          icon: '🎬',
          description: '流行的短视频平台，适合创意内容和挑战'
        },
        {
          id: 'xigua',
          name: '西瓜视频',
          icon: '🍉',
          description: '长视频平台，适合影视和资讯内容'
        },
        {
          id: 'wechat',
          name: '视频号',
          icon: '💬',
          description: '微信生态内的视频平台，适合私域流量运营'
        }
      ]
    }
  },
  methods: {
    goToPlatformTutorial(platformId) {
      this.$router.push(`/tutorial/${platformId}`)
    }
  }
}
</script>

<style scoped>
.tutorial-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.platforms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 32px;
}

.platform-card {
  transition: all 0.3s ease;
  cursor: pointer;
  text-align: center;
  padding: 24px;
}

.platform-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(129, 197, 112, 0.2);
}

.platform-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.platform-name {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 8px;
}

.platform-description {
  color: var(--text-light);
  margin-bottom: 20px;
  font-size: 14px;
  line-height: 1.5;
}

.platform-button {
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.platform-button:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}
</style>