<script setup lang="ts">
const store = useMiningStore()

const columns = [
  { key: 'site_name', label: 'Site' }, { key: 'location_description', label: 'Location' }, { key: 'site_status', label: 'Status' },
  { key: 'total', label: 'Equipment' }, { key: 'inUse', label: 'In use' }, { key: 'actions', label: '' }
]

// one row per site, plus the counts of its equipment
const rows = computed(() => store.db.mining_sites.map(s => {
  const here = store.db.equipment.filter(e => e.site_id === s.site_id)
  return { ...s, total: here.length, inUse: here.filter(e => e.operational_status === 'In Use').length }
}))

// show this site's equipment on the dashboard table
async function viewEquipment(siteId: number) {
  store.filters.equipmentSite = siteId
  store.pages.equipment = 1
  await navigateTo('/')
}
</script>

<template>
  <div>
    <UiPageHeader title="Sites" subtitle="Mining sites and how much equipment each one has" :crumbs="[{ label: 'Dashboard', to: '/' }, { label: 'Sites' }]" />

    <section class="card">
      <UiDataTable :columns="columns" :rows="rows" row-key="site_id" caption="Mining sites" empty="No sites yet.">
        <template #site_status="{ row }"><UiStatusBadge :label="row.site_status" /></template>
        <template #actions="{ row }">
          <button type="button" :aria-label="`View equipment at ${row.site_name}`" class="underline underline-offset-4" @click="viewEquipment(row.site_id)">View equipment</button>
        </template>
      </UiDataTable>
    </section>
  </div>
</template>
