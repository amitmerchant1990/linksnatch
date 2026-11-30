import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/AuthContext'

export function AuthGuard({ children }) {
    const { user, isLoading } = useAuth()
    const router = useRouter()
    const isLoginPage = router.pathname === '/login'

    useEffect(() => {
        if (router.isReady && !isLoading && !user && !isLoginPage) {
            router.replace('/login')
        }
    }, [router, isLoading, user, isLoginPage])

    if (!isLoginPage && (isLoading || !user)) return null

    return children
}
