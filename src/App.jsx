import React, { useState } from 'react'


const App = () => {
  const [isDark, setIsDark] = useState(false)

  const handleBgColor = () => {
    setIsDark(!isDark)
  }

  return (
    <div 
      style={{ 
        backgroundColor: isDark ? 'black' : 'white',
        
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <button 
        onClick={handleBgColor} 
         style={{ border: 'none', outline: 'none', background: 'none', color: isDark ? 'white' : 'black', cursor: 'pointer', fontSize: '20px'}}
      >
        {isDark ? 'White' : 'Dark'}
      </button>
    </div>
  )
}

export default App