// API服务基础配置

// 平台API配置
const API_CONFIGS = {
  facebook: {
    apiUrl: 'https://graph.facebook.com/v18.0',
    authUrl: 'https://www.facebook.com/v18.0/dialog/oauth',
    tokenUrl: 'https://graph.facebook.com/v18.0/oauth/access_token'
  },
  instagram: {
    apiUrl: 'https://graph.facebook.com/v18.0',
    authUrl: 'https://www.facebook.com/v18.0/dialog/oauth',
    tokenUrl: 'https://graph.facebook.com/v18.0/oauth/access_token'
  },
  twitter: {
    apiUrl: 'https://api.twitter.com/2',
    authUrl: 'https://twitter.com/i/oauth2/authorize',
    tokenUrl: 'https://api.twitter.com/2/oauth2/token'
  },
  tiktok: {
    apiUrl: 'https://open.tiktokapis.com/v2',
    authUrl: 'https://www.tiktok.com/v2/auth/authorize/',
    tokenUrl: 'https://open.tiktokapis.com/v2/oauth/token/'
  },
  linkedin: {
    apiUrl: 'https://api.linkedin.com/v2',
    authUrl: 'https://www.linkedin.com/oauth/v2/authorization',
    tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken'
  },
  wordpress: {
    apiUrl: '/wp-json/wp/v2'
  },
  pinterest: {
    apiUrl: 'https://api.pinterest.com/v5',
    authUrl: 'https://www.pinterest.com/oauth/',
    tokenUrl: 'https://api.pinterest.com/v5/oauth/token'
  },
  youtube: {
    apiUrl: 'https://www.googleapis.com/youtube/v3',
    authUrl: 'https://accounts.google.com/o/oauth2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token'
  }
}

// API请求基础方法
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    })
    
    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('API请求错误:', error)
    throw error
  }
}

export { API_CONFIGS, apiRequest }
export default {
  API_CONFIGS,
  apiRequest
}