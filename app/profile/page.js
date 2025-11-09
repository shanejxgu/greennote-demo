// app/profile/page.js
'use client';
import { useEffect, useState } from 'react';

export default function ProfilePage(){
  const [uid, setUid] = useState('');
  const [profile, setProfile] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(()=>{
    const id = localStorage.getItem('uid') || 'ctic';
    setUid(id);
    fetch(`/api/profiles/${id}`).then(r=>r.json()).then(setProfile);
  },[]);

  async function save(){
    if (!uid || !profile) return;
    setMsg('');
    const res = await fetch(`/api/profiles/${uid}`, {
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(profile)
    });
    setMsg(res.ok ? '已保存' : '保存失败');
  }

  if (!profile) return <p>加载中…</p>;

  return (
    <div style={{maxWidth:640}}>
      <h2>我的主页</h2>
      <div style={{display:'grid', gap:12}}>
        <label>显示名称
          <input value={profile.displayName || ''} onChange={e=>setProfile({...profile, displayName:e.target.value})}/>
        </label>

        <label>公司性质
          <select value={profile.companyType || ''} onChange={e=>setProfile({...profile, companyType:e.target.value})}>
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
            <option value="ctic">CTIC（IBD）</option>
          </select>
        </label>

        <label>邮箱
          <input value={profile.email || ''} onChange={e=>setProfile({...profile, email:e.target.value})}/>
        </label>

        <label>电话
          <input value={profile.phone || ''} onChange={e=>setProfile({...profile, phone:e.target.value})}/>
        </label>

        <label>Bio
          <textarea rows={5} value={profile.bio || ''} onChange={e=>setProfile({...profile, bio:e.target.value})}/>
        </label>

        <button onClick={save} style={{padding:'8px 12px'}}>保存</button>
        {msg && <p>{msg}</p>}
      </div>
    </div>
  );
}