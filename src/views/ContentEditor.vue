<template>
  <div class="content-editor">
    <div class="header">
      <h1>内容编辑</h1>
      <div class="header-actions">
        <el-button @click="saveDraft">保存草稿</el-button>
        <el-button type="primary" @click="previewContent">预览</el-button>
      </div>
    </div>
    
    <div class="editor-container">
      <div class="content-type-selector">
        <el-radio-group v-model="contentType">
          <el-radio-button label="text">文案</el-radio-button>
          <el-radio-button label="image">图片</el-radio-button>
          <el-radio-button label="video">视频</el-radio-button>
          <el-radio-button label="mixed">混合内容</el-radio-button>
        </el-radio-group>
      </div>
      
      <div class="editor-form">
        <el-form :model="contentForm" :rules="contentRules" ref="contentFormRef">
          <el-form-item label="标题" prop="title">
            <el-input v-model="contentForm.title" placeholder="请输入内容标题"></el-input>
          </el-form-item>
          
          <el-form-item label="文案" prop="text" v-if="contentType === 'text' || contentType === 'mixed'">
            <el-input
              v-model="contentForm.text"
              type="textarea"
              :rows="6"
              placeholder="请输入文案内容，支持#话题和@提及"
            ></el-input>
            <div class="text-count">
              <span :class="{ 'warning': contentForm.text.length > 280 }">
                {{ contentForm.text.length }}/280
              </span>
            </div>
          </el-form-item>
          
          <el-form-item label="图片" prop="image" v-if="contentType === 'image' || contentType === 'mixed'">
            <el-upload
              class="upload-demo"
              action="#"
              :auto-upload="false"
              :on-change="handleImageChange"
              :file-list="imageList"
            >
              <el-button size="small" type="primary">点击上传</el-button>
              <template #tip>
                <div class="el-upload__tip">
                  支持 JPG、PNG 格式，最大尺寸 1080px
                </div>
              </template>
            </el-upload>
          </el-form-item>
          
          <el-form-item label="视频" prop="video" v-if="contentType === 'video' || contentType === 'mixed'">
            <el-upload
              class="upload-demo"
              action="#"
              :auto-upload="false"
              :on-change="handleVideoChange"
              :file-list="videoList"
            >
              <el-button size="small" type="primary">点击上传</el-button>
              <template #tip>
                <div class="el-upload__tip">
                  支持 MP4、MOV 格式
                </div>
              </template>
            </el-upload>
          </el-form-item>
          
          <el-form-item label="链接" prop="link">
            <el-input v-model="contentForm.link" placeholder="请输入相关链接"></el-input>
          </el-form-item>
          
          <el-form-item label="标签">
            <el-tag
              v-for="tag in contentForm.tags"
              :key="tag"
              closable
              @close="removeTag(tag)"
              style="margin-right: 8px;"
            >
              {{ tag }}
            </el-tag>
            <el-input
              v-model="newTag"
              placeholder="输入标签后按回车"
              @keyup.enter="addTag"
              style="width: 120px;"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="distribution-settings">
        <h3>分发设置</h3>
        
        <div class="accounts-selection">
          <h4>选择账号</h4>
          <el-checkbox-group v-model="selectedAccounts">
            <el-checkbox
              v-for="account in availableAccounts"
              :key="account.id"
              :label="account.id"
            >
              {{ account.platform }} - {{ account.name }}
            </el-checkbox>
          </el-checkbox-group>
        </div>
        
        <div class="distribution-mode">
          <h4>分发方式</h4>
          <el-radio-group v-model="distributionMode">
            <el-radio-button label="immediate">即时分发</el-radio-button>
            <el-radio-button label="scheduled">定时分发</el-radio-button>
          </el-radio-group>
          
          <el-form-item v-if="distributionMode === 'scheduled'" label="分发时间">
            <el-date-picker
              v-model="scheduledTime"
              type="datetime"
              placeholder="选择分发时间"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
        </div>
        
        <!-- YouTube特定设置 -->
        <div class="youtube-settings" v-if="showYoutubeSettings">
          <h4>YouTube设置</h4>
          <el-alert
            title="儿童受众设置"
            type="info"
            :closable="false"
            class="youtube-alert"
          >
            <p style="margin: 8px 0 0 0; font-size: 13px; color: #666;">
              根据COPPA要求，您需要指定视频是否针对儿童受众。
            </p>
          </el-alert>
          
          <div class="made-for-kids-section">
            <el-radio-group v-model="youtubeSettings.madeForKids">
              <el-radio :label="false">
                <span style="font-weight: 500;">不是针对儿童的</span>
                <p style="font-size: 12px; color: #999; margin: 4px 0 0 0;">
                  视频主要面向13岁以上观众
                </p>
              </el-radio>
              <el-radio :label="true">
                <span style="font-weight: 500;">是针对儿童的</span>
                <p style="font-size: 12px; color: #999; margin: 4px 0 0 0;">
                  视频主要面向13岁以下儿童（COPPA要求）
                </p>
              </el-radio>
            </el-radio-group>
          </div>
        </div>
        
        <div class="distribution-actions">
          <el-button type="primary" @click="distributeContent" :disabled="selectedAccounts.length === 0">
            一键分发
          </el-button>
        </div>
      </div>
    </div>
    
    <!-- 预览对话框 -->
    <el-dialog
      v-model="previewVisible"
      title="内容预览"
      width="800px"
    >
      <div class="preview-content">
        <h2>{{ contentForm.title }}</h2>
        <p v-if="contentForm.text">{{ contentForm.text }}</p>
        <img v-if="imageList.length > 0" :src="imageList[0].url" alt="预览图片" class="preview-image">
        <video v-if="videoList.length > 0" :src="videoList[0].url" controls class="preview-video"></video>
        <a v-if="contentForm.link" :href="contentForm.link" target="_blank">{{ contentForm.link }}</a>
        <div class="preview-tags" v-if="contentForm.tags.length > 0">
          <el-tag v-for="tag in contentForm.tags" :key="tag">{{ tag }}</el-tag>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="previewVisible = false">关闭</el-button>
          <el-button type="primary" @click="confirmDistribution">确认分发</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'ContentEditor',
  data() {
    return {
      contentType: 'text',
      contentForm: {
        title: '',
        text: '',
        link: '',
        tags: []
      },
      contentRules: {
        title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
        text: [{ required: true, message: '请输入文案', trigger: 'blur' }]
      },
      imageList: [],
      videoList: [],
      newTag: '',
      availableAccounts: [
        { 
          id: 1, 
          platform: 'Facebook', 
          name: '海外运营主账号',
          antiBan: {
            enabled: true,
            distributionLimit: 10,
            lastDistribution: '2024-04-08 10:00',
            distributionCount: 5
          }
        },
        { 
          id: 2, 
          platform: 'Instagram', 
          name: '品牌官方账号',
          antiBan: {
            enabled: true,
            distributionLimit: 8,
            lastDistribution: '2024-04-08 09:30',
            distributionCount: 3
          }
        },
        { 
          id: 3, 
          platform: 'Twitter', 
          name: '技术分享账号',
          antiBan: {
            enabled: true,
            distributionLimit: 15,
            lastDistribution: '2024-04-07 16:00',
            distributionCount: 12
          }
        },
        { 
          id: 4, 
          platform: 'Pinterest', 
          name: '产品图片账号',
          antiBan: {
            enabled: true,
            distributionLimit: 20,
            lastDistribution: '2024-04-08 08:00',
            distributionCount: 2
          }
        },
        { 
          id: 5, 
          platform: 'YouTube', 
          name: 'YouTube官方频道',
          antiBan: {
            enabled: true,
            distributionLimit: 4,
            lastDistribution: '2024-04-08 08:30',
            distributionCount: 2
          }
        },
        { 
          id: 6, 
          platform: 'TikTok', 
          name: '短视频账号',
          antiBan: {
            enabled: true,
            distributionLimit: 12,
            lastDistribution: '2024-04-08 11:00',
            distributionCount: 6
          }
        },
        { 
          id: 7, 
          platform: 'LinkedIn', 
          name: '商务合作账号',
          antiBan: {
            enabled: true,
            distributionLimit: 5,
            lastDistribution: '2024-04-08 09:00',
            distributionCount: 1
          }
        },
        { 
          id: 8, 
          platform: 'WordPress', 
          name: '官方博客',
          antiBan: {
            enabled: true,
            distributionLimit: 3,
            lastDistribution: '2024-04-07 10:00',
            distributionCount: 1
          }
        }
      ],
      selectedAccounts: [],
      distributionMode: 'immediate',
      scheduledTime: new Date(),
      previewVisible: false,
      youtubeSettings: {
        madeForKids: false
      }
    }
  },
  computed: {
    hasYoutubeAccount() {
      return this.selectedAccounts.some(accountId => {
        const account = this.availableAccounts.find(a => a.id === accountId)
        return account && account.platform === 'YouTube'
      })
    },
    isVideoContent() {
      return this.contentType === 'video' || this.contentType === 'mixed'
    },
    showYoutubeSettings() {
      return this.hasYoutubeAccount && this.isVideoContent
    }
  },
  methods: {
    saveDraft() {
      this.$message.success('草稿保存成功')
    },
    previewContent() {
      this.$refs.contentFormRef.validate((valid) => {
        if (valid) {
          this.previewVisible = true
        }
      })
    },
    confirmDistribution() {
      this.distributeContent()
      this.previewVisible = false
    },
    distributeContent() {
      if (this.selectedAccounts.length === 0) {
        this.$message.warning('请选择至少一个账号')
        return
      }
      
      // 防封号检查
      const blockedAccounts = []
      this.selectedAccounts.forEach(accountId => {
        const account = this.availableAccounts.find(a => a.id === accountId)
        if (account && account.antiBan) {
          if (account.antiBan.distributionCount >= account.antiBan.distributionLimit) {
            blockedAccounts.push(`${account.platform} - ${account.name}`)
          }
        }
      })
      
      if (blockedAccounts.length > 0) {
        this.$message.warning(`以下账号今日分发已达到上限，避免封号：\n${blockedAccounts.join('\n')}`)
        return
      }
      
      // 模拟分发
      this.$message.success('分发任务已提交')
      // 跳转到分发记录页面
      this.$router.push('/distribution')
    },
    handleImageChange(file, fileList) {
      this.imageList = fileList
    },
    handleVideoChange(file, fileList) {
      this.videoList = fileList
    },
    addTag() {
      if (this.newTag && !this.contentForm.tags.includes(this.newTag)) {
        this.contentForm.tags.push(this.newTag)
        this.newTag = ''
      }
    },
    removeTag(tag) {
      const index = this.contentForm.tags.indexOf(tag)
      if (index !== -1) {
        this.contentForm.tags.splice(index, 1)
      }
    }
  }
}
</script>

<style scoped>
.content-editor {
  padding: 24px;
  background: #f5f7fa;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.header h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
}

.content-type-selector {
  background: white;
  padding: 16px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  margin-bottom: 24px;
}

.editor-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
}

.editor-form {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.text-count {
  text-align: right;
  margin-top: 8px;
  font-size: 12px;
  color: #666;
}

.text-count .warning {
  color: #f56c6c;
}

.distribution-settings {
  background: white;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.distribution-settings h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
}

.distribution-settings h4 {
  font-size: 14px;
  color: #666;
  margin: 16px 0 8px 0;
}

.accounts-selection {
  margin-bottom: 24px;
}

.distribution-mode {
  margin-bottom: 24px;
}

.youtube-settings {
  margin-bottom: 24px;
  padding: 20px;
  background: #f0f9ff;
  border-radius: 8px;
  border: 1px solid #b3e5fc;
}

.youtube-settings h4 {
  font-size: 14px;
  color: #0277bd;
  margin: 0 0 12px 0;
  font-weight: 600;
}

.youtube-alert {
  margin-bottom: 16px;
}

.made-for-kids-section {
  padding: 8px 0;
}

.made-for-kids-section .el-radio {
  display: block;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
}

.made-for-kids-section .el-radio:hover {
  border-color: #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.15);
}

.made-for-kids-section .el-radio:last-child {
  margin-bottom: 0;
}

.distribution-actions {
  margin-top: 32px;
}

.preview-content {
  padding: 24px;
}

.preview-content h2 {
  font-size: 20px;
  color: #333;
  margin-bottom: 16px;
}

.preview-content p {
  line-height: 1.6;
  margin-bottom: 16px;
}

.preview-image {
  max-width: 100%;
  margin: 16px 0;
  border-radius: 4px;
}

.preview-video {
  width: 100%;
  margin: 16px 0;
  border-radius: 4px;
}

.preview-tags {
  margin-top: 16px;
}

.preview-tags .el-tag {
  margin-right: 8px;
  margin-bottom: 8px;
}
</style>