// Remembers which pop-up form is open
export type DialogName = 'equipment' | 'assign' | 'schedule' | 'user' | 'inspection'

// id = the row being edited (or, for assign/schedule, the equipment); equipmentId = equipment to pre-select in a new form
export interface DialogState { name: DialogName; id?: number; equipmentId?: number }

export function useDialog() {
  const dialog = useState<DialogState | null>('dialog', () => null)
  const toast = useState('toast', () => '')
  const flash = useState('flash', () => '') // "table:id" of the row to highlight

  return {
    dialog, toast, flash,
    open: (name: DialogName, id?: number, equipmentId?: number) => { dialog.value = { name, id, equipmentId } },
    close: () => { dialog.value = null },
    saved(message: string, key: string) {
      dialog.value = null
      flash.value = key
      toast.value = message
      setTimeout(() => { toast.value = ''; flash.value = '' }, 2500)
    }
  }
}
