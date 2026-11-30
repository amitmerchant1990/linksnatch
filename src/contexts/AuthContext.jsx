import { createContext, useContext, useEffect, useState } from 'react'
import { dummyUsers } from '@/data/users'

const AuthContext = createContext(null)
const SESSION_KEY = 'linkeepUser'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        try {
            const storedUser = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null')
            const account = dummyUsers.find(account =>
                account.id === storedUser?.id && account.age === storedUser?.age
            )

            setUser(account ? { id: account.id, age: account.age } : null)
        } catch (error) {
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }, [])

    function login(id, password) {
        const account = dummyUsers.find(account =>
            account.id === id.trim() && account.password === password
        )

        if (!account) return false

        const loggedInUser = { id: account.id, age: account.age }
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser))
        setUser(loggedInUser)
        return true
    }

    function logout() {
        try {
            sessionStorage.removeItem(SESSION_KEY)
        } catch (error) {
            // Storage can be unavailable; still end the in-memory session.
        }

        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const auth = useContext(AuthContext)

    if (!auth) throw new Error('useAuth must be used inside AuthProvider')

    return auth
}
