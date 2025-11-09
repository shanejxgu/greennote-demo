// app/page.js
'use client';
const USERS = [
  { id:'ctic',   name:'CTIC Capital（IBD）' },
  { id:'buyerA', name:'BuyerA Fund（Buy）' },
  { id:'buyerB', name:'BuyerB Healthcare（Buy）' },
  { id:'sellerA',name:'SellerA Biotech（Sell）' }
];

export default function LoginPage(){
  function enter(id='ctic'){
    try { localStorage.setItem('uid', id); } catch {}
    // 整页跳转，确保所有 Client 组件（含 Nav）重新挂载并读取最新 uid
    window.location.href = '/feed';
  }

  return (
    <div style={{lineHeight:1.7}}>
      <h1>GreenNote Demo 登录</h1>
      <p>点击任意身份进入：登录 → 类小红书的 Feed → 右上角进入「我的主页」可编辑。</p>
      <div style={{display:'grid', gap:8, maxWidth:360}}>
        {USERS.map(u=>(
          <button key={u.id} onClick={()=>enter(u.id)} style={{padding:'10px 12px'}}>
            {u.name}
          </button>
        ))}
      </div>
    </div>
  );
}