'use client';
import { useEffect, useState } from 'react';

export default function PublicProfile({ params }) {
  const [profile, setProfile] = useState(null);
  const [id, setId] = useState('');

  useEffect(() => {
    (async () => {
      const p = await params;        // Next 16: params 是 Promise
      setId(p.id);
      const res = await fetch(`/api/profiles/${p.id}`);
      setProfile(await res.json());
    })();
  }, [params]);

  if (!profile) return <p>加载中…</p>;

  const tag = profile.companyType === 'buy' ? 'BUY'
            : profile.companyType === 'sell' ? 'SELL'
            : 'CTIC';

  return (
    <div style={{maxWidth:640}}>
      <h2>{profile.displayName}</h2>
      <div style={{fontSize:12, color:'#888', marginBottom:12}}>{tag} · id: {id}</div>
      <div style={{display:'grid', gap:8}}>
        <div><b>邮箱：</b>{profile.email || '-'}</div>
        <div><b>电话：</b>{profile.phone || '-'}</div>
        <div><b>Bio：</b><div style={{whiteSpace:'pre-wrap'}}>{profile.bio || '-'}</div></div>
      </div>
    </div>
  );
}