// WordPress API服务
import { API_CONFIGS, apiRequest } from './index'

const wordpressService = {
  // 发布文章
  publishPost: async (siteUrl, username, password, content) => {
    const apiUrl = `${siteUrl}${API_CONFIGS.wordpress.apiUrl}/posts`
    const credentials = btoa(`${username}:${password}`)
    
    return await apiRequest(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: content.title,
        content: `<p>${content.text}</p>${content.link ? `<p><a href="${content.link}">${content.link}</a></p>` : ''}`,
        status: 'publish'
      })
    })
  },

  // 获取文章列表
  getPosts: async (siteUrl, username, password) => {
    const apiUrl = `${siteUrl}${API_CONFIGS.wordpress.apiUrl}/posts`
    const credentials = btoa(`${username}:${password}`)
    
    return await apiRequest(apiUrl, {
      headers: {
        'Authorization': `Basic ${credentials}`
      }
    })
  },

  // 更新文章
  updatePost: async (siteUrl, username, password, postId, content) => {
    const apiUrl = `${siteUrl}${API_CONFIGS.wordpress.apiUrl}/posts/${postId}`
    const credentials = btoa(`${username}:${password}`)
    
    return await apiRequest(apiUrl, {
      method: 'PUT',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: content.title,
        content: `<p>${content.text}</p>${content.link ? `<p><a href="${content.link}">${content.link}</a></p>` : ''}
      })
    })
  }
}

export default wordpressService