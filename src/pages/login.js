import { useState } from 'react'
import { useRouter } from 'next/router'
import { NextSeo } from 'next-seo'
import Image from 'next/image'
import { publicRuntimeConfig } from 'next.config'
import { useAuth } from '@/contexts/AuthContext'

export default function Login() {
    const router = useRouter()
    const { login, isLoading } = useAuth()
    const [id, setId] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (isSubmitting || isLoading) return

        setError('')

        setIsSubmitting(true)

        try {
            if (!login(id, password)) {
                setError('아이디 또는 비밀번호가 올바르지 않습니다.')
                return
            }

            setPassword('')
            await router.replace('/')
        } catch (error) {
            setError('로그인하지 못했습니다. 다시 시도해 주세요.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <NextSeo title={`로그인 — ${publicRuntimeConfig.app_name}`} />
            <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-900">
                <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800" aria-labelledby="login-heading">
                    <div className="mb-8 flex items-center justify-center gap-2">
                        <Image src="/icon.svg" alt="" width={32} height={32} />
                        <span className="text-xl font-semibold text-slate-900 dark:text-white">{publicRuntimeConfig.app_name}</span>
                    </div>

                    <h1 id="login-heading" className="text-2xl font-bold text-slate-900 dark:text-white">로그인</h1>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">아이디와 비밀번호를 입력해 주세요.</p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5" aria-labelledby="login-heading">
                        <div>
                            <label htmlFor="login-id" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">아이디</label>
                            <input
                                id="login-id"
                                name="id"
                                type="text"
                                autoComplete="username"
                                autoCapitalize="none"
                                spellCheck={false}
                                placeholder="아이디를 입력하세요"
                                value={id}
                                onChange={event => { setId(event.target.value); setError('') }}
                                className="block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-violet-900"
                                aria-invalid={Boolean(error)}
                                aria-describedby={error ? 'login-error' : undefined}
                                disabled={isSubmitting || isLoading}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">비밀번호</label>
                            <input
                                id="login-password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                placeholder="비밀번호를 입력하세요"
                                value={password}
                                onChange={event => { setPassword(event.target.value); setError('') }}
                                className="block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:focus:ring-violet-900"
                                aria-invalid={Boolean(error)}
                                aria-describedby={error ? 'login-error' : undefined}
                                disabled={isSubmitting || isLoading}
                                required
                            />
                        </div>

                        {error && <p id="login-error" role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

                        <button type="submit" disabled={isSubmitting || isLoading} className="w-full rounded-lg bg-violet-600 px-4 py-3 font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-slate-800">
                            {isSubmitting ? '로그인 중...' : '로그인'}
                        </button>
                    </form>
                </section>
            </main>
        </>
    )
}
