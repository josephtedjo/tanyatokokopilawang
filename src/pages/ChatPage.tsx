import { useState, type SubmitEvent } from "react";

export default function ChatPage() {
    const [question, setQuestion] = useState('')
    const [answer, setAnswer] = useState('')
    const [loading, setLoading] = useState(false)

    async function ask(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({question}),
            })
            const data = await res.json()
            setAnswer(data.answer ?? data.error)
        }
        catch {
            setAnswer('Maaf, ada gangguan.')
        }
        setLoading(false)
    }

    return(
        <form onSubmit={ask}>
            <h1>Kopi Lawang</h1>
            <input value={question} maxLength={300} onChange={(e) => setQuestion(e.target.value)} />
            <button disabled={loading}>{loading ? '...' : 'Tanya'}</button>
            <p style={{whiteSpace: 'pre-wrap'}}>{answer}</p>
        </form>
    )
    
}