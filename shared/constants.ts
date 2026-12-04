export const STATUSES = ['Available', 'In Use', 'Under Maintenance', 'Out of Service'] as const
export const CONDITIONS = ['Good', 'Fair', 'Poor'] as const
export const RESULTS = ['Passed', 'Requires Maintenance', 'Failed'] as const

// The 12 tables in our ERD and the primary key of each
export const PRIMARY_KEYS = {
  roles: 'role_id',
  users: 'user_id',
  equipment_categories: 'category_id',
  equipment_models: 'model_id',
  mining_sites: 'site_id',
  equipment: 'equipment_id',
  equipment_assignments: 'assignment_id',
  maintenance_types: 'maintenance_type_id',
  maintenance_schedules: 'schedule_id',
  maintenance_records: 'maintenance_id',
  inspection_records: 'inspection_id',
  activity_logs: 'log_id'
} as const