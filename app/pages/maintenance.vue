<script setup lang="ts">
const store = useMiningStore()
const { can } = useCurrentUser()
const { open } = useDialog()
const f = store.filters

// go back to page 1 when the dates or the view change
watch(() => [f.maintenanceFrom, f.maintenanceTo, f.maintenanceView], () => { store.pages.schedules = 1; store.pages.records = 1 })

const scheduleColumns = [
  { key: 'equipment', label: 'Equipment' }, { key: 'date', label: 'Planned date' }, { key: 'type', label: 'Type' },
  { key: 'status', label: 'Status' }, { key: 'description', label: 'Description' }, { key: 'by', label: 'Created by' }
]
const recordColumns = [
  { key: 'equipment', label: 'Equipment' }, { key: 'date', label: 'Date' }, { key: 'type', label: 'Type' },
  { key: 'status', label: 'Status' }, { key: 'description', label: 'Description' },
  { key: 'cost', label: 'Cost' }, { key: 'by', label: 'Performed by' }
]
</script>

<template>
  <div>
    <UiPageHeader title="Maintenance" subtitle="Upcoming scheduled services and completed work" :crumbs="[{ label: 'Dashboard', to: '/' }, { label: 'Maintenance' }]">
      <button v-if="can('schedule')" class="btn btn-solid" @click="open('schedule')">+ Schedule Maintenance</button>
    </UiPageHeader>

    <section class="card">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
      <div class="inline-flex rounded-full border-[1.5px] border-ink p-1" role="group" aria-label="Maintenance view">
        <button
          v-for="view in (['Schedule', 'Records'] as const)" :key="view" type="button"
          class="min-h-10 rounded-full px-5 transition"
          :class="store.filters.maintenanceView === view ? 'bg-brand text-white' : 'hover:bg-sand'"
          :aria-pressed="store.filters.maintenanceView === view" @click="store.filters.maintenanceView = view"
        >{{ view }}</button>
      </div>
      <UiDateRangeFilter v-model:from="f.maintenanceFrom" v-model:to="f.maintenanceTo" />
      </div>

      <UiDataTable
        v-if="store.filters.maintenanceView === 'Schedule'" key="schedule" :columns="scheduleColumns" :rows="store.filteredSchedules" empty="No scheduled services in this date range."
        row-key="schedule_id" caption="Maintenance schedule" page-key="schedules" flash-table="maintenance_schedules"
      >
        <template #equipment="{ row }"><UiEquipmentLink :id="row.equipment_id" /></template>
        <template #date="{ row }">{{ formatDate(row.schedule_date) }}</template>
        <template #type="{ row }">{{ store.typeName(row.maintenance_type_id) }}</template>
        <template #status="{ row }"><UiStatusBadge :label="row.status" /></template>
        <template #by="{ row }">{{ store.userName(row.created_by) }}</template>
      </UiDataTable>

      <UiDataTable
        v-else key="records" :columns="recordColumns" :rows="store.filteredRecords" empty="No maintenance records in this date range." row-key="maintenance_id"
        caption="Maintenance records" page-key="records"
      >
        <template #equipment="{ row }"><UiEquipmentLink :id="row.equipment_id" /></template>
        <template #date="{ row }">{{ formatDate(row.maintenance_date) }}</template>
        <template #type="{ row }">{{ store.typeName(row.maintenance_type_id) }}</template>
        <template #status="{ row }"><UiStatusBadge :label="row.status" /></template>
        <template #cost="{ row }">{{ formatPeso(row.cost) }}</template>
        <template #by="{ row }">{{ store.userName(row.performed_by) }}</template>
      </UiDataTable>
    </section>
  </div>
</template>
