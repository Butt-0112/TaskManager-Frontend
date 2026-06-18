
export const setAuthCookie = () => {
  document.cookie = 'auth_session=1; path=/; SameSite=Lax; max-age=86400'
 }

export const clearAuthCookie = () => {
  document.cookie = 'auth_session=; path=/; SameSite=Lax; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT'
}