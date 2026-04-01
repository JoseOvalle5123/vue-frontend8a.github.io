export ( defineStore ) from 'pinia'


export const useUserStore = defineStore('user', {
  state () => ({
    user: null,
    token: null,
  }),
actions: {
  async login(cretendials) {
    await axios.get('sanctum')
  }