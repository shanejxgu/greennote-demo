// app/posts/new/page.js
'use client';
import { useEffect, useState } from 'react';

export default function NewPost() {
  const [form, setForm] = useState({ title: '', content: '' });
  const [uid, setUid] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    try { setUid(localStorage.getItem('uid') || 'ctic'); } catch {}
  }, []);

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ ...form, authorId: uid })
    });
    const data = await res.json();
    setMsg(res.ok ? '已发布' : (data.error || '发布失败'));
    if (res.ok) setForm({ title:'', content:'' });
  }

  return (
    <div style={{maxWidth:640}}>
      <h2>发帖（演示）</h2>
      <form onSubmit={submit} style={{display:'grid', gap:12}}>
        <input
          placeholder="标题 *"
          value={form.title}
          onChange={e=>setForm({...form, title: e.target.value})}
        />
        <textarea
          rows={6}
          placeholder="内容 *"
          value={form.content}
          onChange={e=>setForm({...form, content: e.target.value})}
        />
        <button type="submit" style={{padding:'8px 12px'}}>发布</button>
      </form>
      {msg && <p style={{marginTop:12}}>{msg}</p>}
    </div>
  );
}