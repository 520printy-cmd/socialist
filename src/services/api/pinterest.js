// Pinterest API服务
import { API_CONFIGS, apiRequest } from './index'

const pinterestService = {
  // 生成授权URL
  getAuthUrl: (clientId, redirectUri) => {
    const { authUrl } = API_CONFIGS.pinterest
    const scope = 'read_write'
    return `${authUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code`
  },

  // 获取访问令牌
  getAccessToken: async (clientId, clientSecret, code, redirectUri) => {
    const { tokenUrl } = API_CONFIGS.pinterest
    return await apiRequest(tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        code: code,
        grant_type: 'authorization_code',
        redirect_uri: redirectUri
      })
    })
  },

  // 创建Pinterest Pin
  createPin: async (accessToken, content) => {
    const { apiUrl } = API_CONFIGS.pinterest
    const url = `${apiUrl}/pins`
    return await apiRequest(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: content.title,
        description: content.text,
        link: content.link,
        media_source: {
          source_type: 'image_url',
          url: content.image
        }
      })
    })
  },

  // 获取用户Pins
  getPins: async (accessToken) => {
    const { apiUrl } = API_CONFIGS.pinterest
    const url = `${apiUrl}/me/pins`
    return await apiRequest(url, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    })
  }
}

export default pinterestService