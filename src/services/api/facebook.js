// Facebook API服务
import { API_CONFIGS, apiRequest } from './index'

const facebookService = {
  // 生成授权URL
  getAuthUrl: (clientId, redirectUri) => {
    const { authUrl } = API_CONFIGS.facebook
    const scope = 'pages_manage_posts,pages_read_engagement'
    return `${authUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code`
  },

  // 获取访问令牌
  getAccessToken: async (clientId, clientSecret, code, redirectUri) => {
    const { tokenUrl } = API_CONFIGS.facebook
    const url = `${tokenUrl}?client_id=${clientId}&client_secret=${clientSecret}&code=${code}&redirect_uri=${encodeURIComponent(redirectUri)}`
    return await apiRequest(url, {
      method: 'GET'
    })
  },

  // 获取用户管理的页面
  getPages: async (accessToken) => {
    const { apiUrl } = API_CONFIGS.facebook
    const url = `${apiUrl}/me/accounts?access_token=${accessToken}`
    return await apiRequest(url)
  },

  // 发布内容到页面
  publishPost: async (pageId, pageAccessToken, content) => {
    const { apiUrl } = API_CONFIGS.facebook
    const url = `${apiUrl}/${pageId}/feed`
    return await apiRequest(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${pageAccessToken}`
      },
      body: JSON.stringify({
        message: content.text,
        link: content.link
      })
    })
  },

  // 获取页面发布的内容
  getPosts: async (pageId, pageAccessToken) => {
    const { apiUrl } = API_CONFIGS.facebook
    const url = `${apiUrl}/${pageId}/feed?access_token=${pageAccessToken}`
    return await apiRequest(url)
  }
}

export default facebookService