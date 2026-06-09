'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { useAuthInner } from './useAuthInner'

function useAuthWithSearchParams() {
    const searchParams = useSearchParams()
    const redirect = searchParams.get('redirect')
    return useAuthInner(redirect)
}

export function useAuth() {
    return useAuthInner(null)
}

export function useAuthWithRedirect() {
    return useAuthWithSearchParams()
}