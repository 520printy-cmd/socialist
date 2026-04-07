// Instagram API服务
import { API_CONFIGS, apiRequest } from './index'

const instagramService = {
  // 生成授权URL
  getAuthUrl: (clientId, redirectUri) => {
    const { authUrl } = API_CONFIGS.instagram
    const scope = 'instagram_basic,pages_manage_posts'
    return `${authUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code`
  },

  // 获取访问令牌
  getAccessToken: async (clientId, clientSecret, code, redirectUri) => {
    const { tokenUrl } = API_CONFIGS.instagram
    const url = `${tokenUrl}?client_id=${clientId}&client_secret=${clientSecret}&code=${code}&redirect_uri=${encodeURIComponent(redirectUri)}`
    return await apiRequest(url, {
      method: 'GET'
    })
  },

  // 获取Instagram业务账号
  getInstagramAccounts: async (pageId, accessToken) => {
    const { apiUrl } = API_CONFIGS.instagram
    const url = `${apiUrl}/${pageId}?fields=instagram_business_account&access_token=${accessToken}`
    return await apiRequest(url)
  },

  // 发布内容到Instagram
  publishMedia: async (instagramAccountId, accessToken, content) => {
    const { apiUrl } = API_CONFIGS.instagram
    const url = `${apiUrl}/${instagramAccountId}/media`
    return await apiRequest(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        media_type: content.image ? 'IMAGE' : 'CAROUSEL_ALBUM',
        caption: content.text,
        image_url: content.image
      })
    })
  },

  // 发布媒体到Feed
  publishToFeed: async (instagramAccountId, accessToken, mediaId) => {
    const { apiUrl } = API_CONFIGS.instagram
    const url = `${apiUrl}/${instagramAccountId}/media_publish`
    return await apiRequest(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        creation_id: mediaId
      })
    })
  }
}

export default instagramService