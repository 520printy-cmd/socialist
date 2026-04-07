// Twitter API服务
import { API_CONFIGS, apiRequest } from './index'

const twitterService = {
  // 生成授权URL
  getAuthUrl: (clientId, redirectUri, codeChallenge) => {
    const { authUrl } = API_CONFIGS.twitter
    const scope = 'tweet.read tweet.write users.read offline.access'
    return `${authUrl}?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${scope}&response_type=code&code_challenge=${codeChallenge}&code_challenge_method=S256`
  },

  // 获取访问令牌
  getAccessToken: async (clientId, clientSecret, code, redirectUri, codeVerifier) => {
    const { tokenUrl } = API_CONFIGS.twitter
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
        redirect_uri: redirectUri,
        code_verifier: codeVerifier
      })
    })
  },

  // 发布推文
  publishTweet: async (accessToken, content) => {
    const { apiUrl } = API_CONFIGS.twitter
    const url = `${apiUrl}/tweets`
    return await apiRequest(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: content.text
      })
    })
  },

  // 获取用户推文
  getTweets: async (accessToken, userId) => {
    const { apiUrl } = API_CONFIGS.twitter
    const url = `${apiUrl}/users/${userId}/tweets`
    return await apiRequest(url, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    })
  }
}

export default twitterService