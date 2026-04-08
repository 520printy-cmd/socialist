<template>
  <div class="content-container">
    <h1 class="primary-text">内容编辑</h1>
    <p class="text-light">创建和编辑您的社交媒体内容</p>
    
    <el-button type="primary" @click="createContent" class="create-content-btn">
      <i class="el-icon-plus"></i> 创建内容
    </el-button>
    
    <el-table :data="contents" style="width: 100%" class="content-table">
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="type" label="类型" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="scope">
          <el-tag :type="getTagType(scope.row.status)">
            {{ scope.row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="editContent(scope.row)">
            编辑
          </el-button>
          <el-button size="small" type="primary" @click="distributeContent(scope.row)">
            分发
          </el-button>
          <el-button size="small" type="danger" @click="deleteContent(scope.row.id)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分发内容对话框 -->
    <el-dialog
      title="分发内容"
      v-model="distributeDialogVisible"
      width="600px"
    >
      <el-form :model="distributeForm" label-width="100px">
        <el-form-item label="内容标题">
          <el-input v-model="distributeForm.title" disabled />
        </el-form-item>
        <el-form-item label="目标平台">
          <el-checkbox-group v-model="distributeForm.platforms">
            <el-checkbox label="Facebook">Facebook</el-checkbox>
            <el-checkbox label="Instagram">Instagram</el-checkbox>
            <el-checkbox label="Twitter">Twitter</el-checkbox>
            <el-checkbox label="LinkedIn">LinkedIn</el-checkbox>
            <el-checkbox label="GitHub">GitHub</el-checkbox>
            <el-checkbox label="B站">B站</el-checkbox>
            <el-checkbox label="小红书">小红书</el-checkbox>
            <el-checkbox label="快手">快手</el-checkbox>
            <el-checkbox label="抖音">抖音</el-checkbox>
            <el-checkbox label="西瓜视频">西瓜视频</el-checkbox>
            <el-checkbox label="视频号">视频号</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="分发时间">
          <el-radio-group v-model="distributeForm.timeType">
            <el-radio label="immediate">立即分发</el-radio>
            <el-radio label="scheduled">定时分发</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="定时时间" v-if="distributeForm.timeType === 'scheduled'">
          <el-date-picker
            v-model="distributeForm.scheduleTime"
            type="datetime"
            placeholder="选择定时时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="防封号设置">
          <el-switch v-model="distributeForm.antiBanEnabled" />
        </el-form-item>
        <el-form-item label="请求间隔(秒)" v-if="distributeForm.antiBanEnabled">
          <el-input-number v-model="distributeForm.requestInterval" :min="1" :max="60" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="distributeDialogVisible = false">取消</el-button>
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
      distributeDialogVisible: false,
      distributeForm: {
        title: '',
        platforms: [],
        timeType: 'immediate',
        scheduleTime: new Date(),
        antiBanEnabled: true,
        requestInterval: 5
      },
      contents: [
        {
          id: 1,
          title: '新产品发布宣传',
          type: '视频',
          status: '已发布',
          createdAt: '2026-04-08 14:30'
        },
        {
          id: 2,
          title: '公司活动回顾',
          type: '图片',
          status: '草稿',
          createdAt: '2026-04-08 13:15'
        },
        {
          id: 3,
          title: '行业趋势分析',
          type: '文章',
          status: '已发布',
          createdAt: '2026-04-08 10:45'
        },
        {
          id: 4,
          title: '客户 testimonials',
          type: '图文',
          status: '待审核',
          createdAt: '2026-04-07 16:20'
        }
      ]
    }
  },
  methods: {
    createContent() {
      this.$message.info('打开创建内容对话框')
    },
    editContent(content) {
      this.$message.info(`编辑内容: ${content.title}`)
    },
    deleteContent(id) {
      this.$confirm('确定要删除这个内容吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('内容已删除')
      }).catch(() => {
      })
    },
    getTagType(status) {
      switch (status) {
        case '已发布':
          return 'success'
        case '草稿':
          return 'info'
        case '待审核':
          return 'warning'
        default:
          return 'default'
      }
    },
    distributeContent(content) {
      this.distributeForm = {
        title: content.title,
        platforms: [],
        timeType: 'immediate',
        scheduleTime: new Date(),
        antiBanEnabled: true,
        requestInterval: 5
      }
      this.distributeDialogVisible = true
    },
    confirmDistribution() {
      if (this.distributeForm.platforms.length === 0) {
        this.$message.error('请选择至少一个目标平台')
        return
      }
      
      this.distributeDialogVisible = false
      this.$message.success(`内容已成功分发到 ${this.distributeForm.platforms.length} 个平台`)
    }
  }
}
</script>

<style scoped>
.content-container {
  padding: 24px;
  background-color: var(--white-color);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.create-content-btn {
  margin-bottom: 20px;
  background-color: var(--primary-color);
  border-color: var(--primary-color);
}

.create-content-btn:hover {
  background-color: var(--secondary-color);
  border-color: var(--secondary-color);
}

.content-table {
  border-radius: 8px;
  overflow: hidden;
}

.content-table th {
  background-color: var(--light-color) !important;
  color: var(--primary-color) !important;
  font-weight: 600;
}

.content-table tr:hover {
  background-color: rgba(129, 197, 112, 0.05) !important;
}
</style>