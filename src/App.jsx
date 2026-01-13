import React from 'react'

function App() {
  return (
    <div style={{ padding: '20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Equipment Checklist</h1>
      <p>Это приложение собрано автоматически через GitHub Actions!</p>
      <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
        <h3>Список оборудования:</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>✅ Шлем</li>
          <li>✅ Перчатки</li>
          <li>✅ Защитные очки</li>
        </ul>
      </div>
    </div>
  )
}

export default App
