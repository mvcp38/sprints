import { useEffect, useState } from 'react'

// useState speichert einen Wert im Komponenten-State.
// Über den Setter ändert man ihn, und React zeichnet die Komponente neu.
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <section>
      <h2>useState: Zähler</h2>
      <p>Aktueller Wert: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Zurücksetzen</button>
    </section>
  )
}

// useEffect läuft nach dem Rendern und holt hier einen zufälligen Spruch.
// Die Abhängigkeit [request] startet den Aufruf bei jedem Klick neu.
function RandomQuote() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [request, setRequest] = useState(0)

  useEffect(() => {
    // AbortController bricht die Anfrage ab, falls die Komponente verschwindet
    // oder ein neuer Request gestartet wird – so landen keine alten Daten im State.
    const controller = new AbortController()

    async function loadQuote() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch('https://dummyjson.com/quotes/random', {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('API nicht erreichbar')
        const data = await response.json()
        setQuote(data)
      } catch (err) {
        // Abgebrochene Anfragen sind kein Fehler, den man anzeigen muss.
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadQuote()
    return () => controller.abort()
  }, [request])

  return (
    <section>
      <h2>useEffect: Zufalls-API</h2>
      {loading && <p>Lade Spruch...</p>}
      {error && <p>Fehler: {error}</p>}
      {quote && !loading && !error && (
        <blockquote>
          „{quote.quote}“ <footer>— {quote.author}</footer>
        </blockquote>
      )}
      <button onClick={() => setRequest(request + 1)}>Neuer Spruch</button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <h1>React Concepts</h1>
      <Counter />
      <RandomQuote />
    </main>
  )
}
