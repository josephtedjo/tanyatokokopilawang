import { useEffect, useState, type SubmitEvent } from "react";
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase.ts'

type Doc = { id: number, title: string, content: string}

export default function AdminLoginPage() {
    const [session, setSession] = useState<Session | null>(null)
    const [docs, setDocs] = useState<Doc[]>([])
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })
        return () =>  data?.subscription.unsubscribe()
    },[])

    useEffect(() => {
        if(!session) return
        supabase.from('document').select('*').order('id').then(({data, error}) => {
            if(error) setError(error.message)
                else setDocs(data)
        })
    }, [session])

    async function login(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const {error} = await supabase.auth.signInWithPassword({email, password})
        setError(error?.message ?? '')
    }

    if (!session) {
        return (
            <form onSubmit={login}>
                <h1>Admin Login</h1>
                {error && <p style={{color: 'red'}}>{error}</p>}
                <input 
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Login</button>
            </form>
        )
    }

    
    return (
        <main>
            <h1>Documents</h1>
            <ul>
                {docs.map(d => (
                    <li key={d.id}>
                        <input value={d.title}
                            onChange={(e) => supabase.from('documents').update({title: e.target.value}).eq('id', d.id)}
                            />
                        <textarea value={d.content}
                            onChange={(e) => supabase.from('documents').update({content: e.target.value}).eq('id', d.id)}
                            />
                    </li>
                ))}
            </ul>
            <button onClick={() => supabase.auth.signOut()}>Logout</button>
            <p>{error}</p>
        </main>
    )
}