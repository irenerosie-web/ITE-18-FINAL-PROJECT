// Remembers which pop-up form is open
export type DialogName = 'equipment' | 'assign' | 'schedule' | 'user' | 'inspection'

export function useDialog() {
  const dialog = useState<{ name: DialogName; id?: number } | null>('dialog', () => null)
  const toast = useState('toast', () => '')
  const flash = useState('flash', () => '') // "table:id" of the row to highlight

  return {
    dialog, toast, flash,
    open: (name: DialogName, id?: number) => { dialog.value = { name, id } },
    close: () => { dialog.value = null },
    saved(message: string, key: string) {
      dialog.value = null
      flash.value = key
      toast.value = message
      setTimeout(() => { toast.value = ''; flash.value = '' }, 2500)
    }
  }
}