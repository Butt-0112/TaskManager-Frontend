'use client'

import {
  createContext, 
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react'
import { useRouter, usePathname } from 'next/navigation'

import apiClient, { setUnauthorizedCallback } from '@/lib/axios'
import { login as loginApi, logout as logoutApi, register as registerApi } from '@/lib/api/auth'
import type { LoginPayload, RegisterPayload, User } from '@/lib/api/auth'

import { clearAuthCookie, setAuthCookie } from '@/lib/auth-cookie'


interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthReady: boolean
}

interface AuthContextValue extends AuthState {
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
}

const PUBLIC_ROUTES = ['/login', '/register']

const AuthContext = createContext<AuthContextValue | null>(null)


export function AuthProvider({ children }: { children: ReactNode }) {

  const router = useRouter()
  const pathname = usePathname()

  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthReady: false,
  })


  const AUTH_ROUTES = ['/login', '/register']

  const fetchUser = useCallback(async () => {
    if (AUTH_ROUTES.includes(pathname)) {
      setState({ user: null, isLoading: false, isAuthReady: true })
      return
    }

    try {
      const res = await apiClient.get('/api/user')
      setState({ user: res.data, isLoading: false, isAuthReady: true })
    } catch {

      setState({ user: null, isLoading: false, isAuthReady: true })
    }
  }, [])


  useEffect(() => {
    setUnauthorizedCallback(() => {
      setState({ user: null, isLoading: false, isAuthReady: true })
      clearAuthCookie() 
      if (!PUBLIC_ROUTES.includes(pathname)) {
        router.push('/login')
      }
    })
  }, [pathname, router])
 
  useEffect(() => {
    fetchUser()
  }, [fetchUser])
 
  const login = useCallback(async (payload: LoginPayload) => {
    const user = await loginApi(payload)
    setAuthCookie()
    setState({ user, isLoading: false, isAuthReady: true })

  }, [router])

  const register = useCallback(async (payload: RegisterPayload) => {
    const user = await registerApi(payload)
    setAuthCookie()
    setState({ user, isLoading: false, isAuthReady: true })

  }, [router])

  const logout = useCallback(async () => {
    try {
      await logoutApi()
      
    } catch (error) {
      console.error(error)
    }finally{

      clearAuthCookie()
      setState({ user: null, isLoading: false, isAuthReady: true })
      router.push('/login')
    }
  }, [router])

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext }