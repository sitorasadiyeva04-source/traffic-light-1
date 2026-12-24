
import React, { useState } from 'react'

const App = () => {
  const [color, setColor] = useState('#cbd5e1')

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f8fafc',
      fontFamily: 'Arial'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '15px',
        width: '90%',
        textAlign: 'center'
      }}>

        <h1 style={{textAlign: 'left'}}>1 Светофор 🚦</h1>

        <p style={{textAlign: 'left', color: '#666'}}>
          Сделай круг и три кнопки. При клике на кнопку круг меняет цвет.
        </p>

        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #ddd',
          borderRadius: '12px',
          padding: '30px'
        }}>

          <p style={{color: '#999'}}>
            ↓ ЧТО ДОЛЖНО ПОЛУЧИТЬСЯ ↓
          </p>

          <div style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            backgroundColor: color,
            border: '4px solid #1f2937',
            margin: '15px auto'
          }}></div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '20px'
          }}>

            <button onClick={() => setColor('red')}
              style={{backgroundColor: '#ef4444', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '10px', cursor: 'pointer'}}>
              Красный
            </button>

            <button onClick={() => setColor('yellow')}
              style={{backgroundColor: '#facc15', color: 'black', padding: '12px 20px', border: 'none', borderRadius: '10px', cursor: 'pointer'}}>
              Жёлтый
            </button>

            <button onClick={() => setColor('#22c55e')}
              style={{backgroundColor: '#22c55e', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '10px', cursor: 'pointer'}}>
              Зелёный
            </button>

          </div>
        </div>
      </div>
    </div>
  )
}

export default App
