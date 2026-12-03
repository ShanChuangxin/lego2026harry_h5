import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore(
  'user', 
  () => {
    const user_id = ref('')
    // 设置UserId
    function setUserId (userId: string) {
      user_id.value = userId;
    }
    // 获取UserId
    function getUserId () {
      return user_id.value;
    }
    // 清除 UserId
    function clearUserId() {
      user_id.value = ''
    }
    return { user_id, setUserId, getUserId, clearUserId }
  }, 
  {
    persist: true
  }
)
