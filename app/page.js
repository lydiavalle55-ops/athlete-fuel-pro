export default function Home() {
  let calories = 2150;
  let consumed = 1530;
  let remaining = calories - consumed;
  let percent = Math.min((consumed / calories) * 100, 100);

  return (
    <div style={{background:'#000',color:'#fff',minHeight:'100vh',padding:'20px',fontFamily:'Arial'}}>
      <h1 style={{textAlign:'center'}}>ATHLETE FUEL PRO</h1>
      <p style={{textAlign:'center',color:'#aaa'}}>Versión monetizable</p>

      <div style={{background:'#111',padding:'20px',borderRadius:'20px',marginTop:'20px'}}>
        <p>Calorías objetivo</p>
        <h2>{calories} kcal</h2>
        <p style={{color:'#00ff88'}}>Te quedan {remaining} kcal</p>

        <div style={{background:'#333',height:'10px',borderRadius:'10px',marginTop:'10px'}}>
          <div style={{width: percent+'%',background:'#00ff88',height:'10px',borderRadius:'10px'}}></div>
        </div>

        <button style={{marginTop:'15px',padding:'10px',width:'100%'}}>+ Añadir comida</button>
      </div>

      <div style={{background:'#111',padding:'20px',borderRadius:'20px',marginTop:'20px',textAlign:'center'}}>
        <p>Racha</p>
        <h2 style={{color:'orange'}}>🔥 5 días</h2>
      </div>

      <div style={{background:'#111',padding:'20px',borderRadius:'20px',marginTop:'20px'}}>
        <h3>Plan de hoy</h3>
        <p>Desayuno ✔</p>
        <p>Comida ✔</p>
        <p>Cena ✔</p>
      </div>

      <div style={{position:'fixed',bottom:0,left:0,right:0,background:'#111',display:'flex',justifyContent:'space-around',padding:'10px'}}>
        <span>🏠</span>
        <span>📊</span>
        <span>🍽️</span>
        <span>👤</span>
      </div>
    </div>
  );
}
