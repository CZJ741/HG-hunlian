import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/utils/request'

export const useNoticeStore = defineStore('notice', () => {
  const list = ref([])
  const current = ref(null)
  const page = ref(1)
  const hasMore = ref(true)

  async function fetchList(reset = false) {
    if (reset) {
      page.value = 1
      hasMore.value = true
    }
    if (!hasMore.value) return
    try {
      const res = await api.get('/notices', { page: page.value, size: 10 })
      if (reset) {
        list.value = res.data.list
      } else {
        list.value.push(...res.data.list)
      }
      hasMore.value = res.data.list.length === 10
      page.value++
    } catch {
      // ignore
    }
  }

  async function fetchDetail(id) {
    const res = await api.get(`/notices/${id}`)
    current.value = res.data
  }

  async function publish(data) {
    return api.post('/notices', data)
  }

  async function updateStatus(id, status) {
    return api.put(`/notices/${id}/status`, { status })
  }

  async function proxyPublish(data) {
    return api.post('/notices/proxy', data)
  }

  return { list, current, page, hasMore, fetchList, fetchDetail, publish, updateStatus, proxyPublish }
})
