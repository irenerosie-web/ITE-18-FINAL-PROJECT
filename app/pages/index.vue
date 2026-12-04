<script setup lang="ts">
const store = useMiningStore()
const columns = [
  { key: 'asset_code', label: 'Asset Code' },
  { key: 'equipment_name', label: 'Name' },
  { key: 'operational_status', label: 'Status' }
]
</script>

<template>
  <UiPageHeader title="Equipment Overview" subtitle="All Mining Sites" :crumbs="[{ label: 'Dashboard' }]" />
  <div class="grid items-start gap-5 xl:grid-cols-[3fr_2fr]">
    <DashboardActivityChart />
    <DashboardScheduleCalendar />
  </div>
  <DashboardEquipmentTable />
</template>