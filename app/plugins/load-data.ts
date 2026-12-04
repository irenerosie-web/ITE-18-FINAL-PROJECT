// Loads the data before any page opens
export default defineNuxtPlugin({
  name: 'load-data',
  dependsOn: ['pinia'],
  async setup() {
    await callOnce('tables', () => useMiningStore().loadAll())
  }
})