const GUEST_CODE_LENGTH = 6

export const generateGuestCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  
  for (let i = 0; i < GUEST_CODE_LENGTH; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length)
    code += chars[randomIndex]
  }
  
  return code
}

export const validateGuestCode = (code: string): boolean => {
  const codeRegex = new RegExp(`^[A-Z0-9]{${GUEST_CODE_LENGTH}}$`)
  return codeRegex.test(code)
}

export const formatGuestType = (type: string): string => {
  const types = {
    individual: 'Individual',
    family: 'Familia',
    friend: 'Amigo'
  }
  return types[type as keyof typeof types] || type
}

export const formatGuestStatus = (status: string): string => {
  const statuses = {
    pending: 'Pendiente',
    confirmed: 'Confirmado',
    declined: 'Declinado'
  }
  return statuses[status as keyof typeof statuses] || status
}