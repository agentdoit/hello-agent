export const metadata = { title: 'Hello Agent', description: 'First deploy by agentdoit' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
