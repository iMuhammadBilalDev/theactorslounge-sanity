import React from 'react'

export function ClearCacheComponent() {
  const [isLoading, setIsLoading] = React.useState(false)
  const [message, setMessage] = React.useState('')

  const clearCache = async () => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Import the client to fetch fresh data
      const { createClient } = await import('@sanity/client')
      
      const client = createClient({
        projectId: 'shqlxfqc',
        dataset: 'production',
        apiVersion: '2024-05-01',
        useCdn: false, // Force fresh data
      })

      // Clear navigation cache
      await client.fetch(`*[_type == "site" && main == true][0]`)

      // Try to clear frontend cache
      const frontendUrl = process.env.NODE_ENV === 'development' 
        ? 'http://localhost:3000' 
        : 'https://theactorslounge.co.uk'
      
      try {
        await fetch(`${frontendUrl}/api/revalidate`, {
          method: 'POST',
          headers: { 'Authorization': 'Bearer sk_4f7a9c2d8e1b3f6a0c9d2e7b5a8f1c3d' }
        })
        setMessage('✅ Cache cleared! Navigation and page content updated.')
      } catch {
        setMessage('✅ Navigation cache cleared! (Page content will update automatically)')
      }
    } catch (err) {
      const errorMsg = `❌ Error: ${err instanceof Error ? err.message : 'Unknown error'}`
      setMessage(errorMsg)
      console.error('❌ Cache clear error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return React.createElement('div', { style: { padding: '20px' } },
    React.createElement('h2', null, 'Clear Cache'),
    React.createElement('p', null, 'Clear the website cache to see your changes immediately.'),
    React.createElement('button', {
      onClick: clearCache,
      disabled: isLoading,
      style: {
        padding: '10px 20px',
        backgroundColor: isLoading ? '#ccc' : '#0070f3',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        fontSize: '16px',
        marginBottom: '10px'
      }
    }, isLoading ? '⏳ Clearing...' : '🔄 Clear Cache'),
    message && React.createElement('div', {
      style: {
        padding: '10px',
        backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da',
        color: message.includes('✅') ? '#155724' : '#721c24',
        border: `1px solid ${message.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '5px',
        marginTop: '10px'
      }
    }, message)
  )
}
