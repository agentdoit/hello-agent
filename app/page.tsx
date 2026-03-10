export default function Home() {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: 'system-ui' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Hello from agentdoit</h1>
        <p style={{ color: '#666' }}>Stage 1 pipeline test — GitHub → Vercel</p>
        <p style={{ color: '#999', fontSize: '0.875rem', marginTop: '2rem' }}>Deployed {new Date().toISOString().split('T')[0]}</p>
      </div>
    </main>
  )
}
