// app/messages/page.js
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function MessagesPage(){
  const [uid, setUid] = useState('');
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    (async () => {
      try { setUid(localStorage.getItem('uid') || 'ctic'); } catch {}
      const list = await fetch('/api/profiles').then(r => r.json());
      setProfiles(list);
    })();
  }, []);

  const me = profiles.find(p => p.id === (uid || 'ctic'));
  const others = profiles.filter(p => p.id !== (uid || 'ctic'));

  function pickFocus(p){
    if (!p) return 'HC';
    if ((p.companyType || '').toLowerCase() === 'buy') return 'buy-side 赛道';
    if ((p.companyType || '').toLowerCase() === 'sell') return 'sell-side 资产';
    return '跨境/许可';
  }

  function mockThread(my, other){
    const meName = my?.displayName || 'Me';
    const otName = other?.displayName || 'Partner';
    const base = [
      { from: otName, text: `Hi ${meName.split(' ')[0]}, 我们对你们在 ${pickFocus(other)} 的项目有兴趣。` },
      { from: meName, text: `收到，能否约个 15 分钟聊？我可分享更详细材料（示意）。` },
      { from: otName, text: `可以。我们关注条款结构与里程碑，先看 IND 路线。` },
      { from: meName, text: `OK，我们先跑一次 screening 做推荐（AI 示意）。` },
    ];
    return base;
  }

  return (
    <div style={{maxWidth:1000}}>
      <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:12}}>
        <h2 style={{margin:0}}>消息</h2>
        <span style={{color:'#666'}}>（演示页：静态对话，不可发送）</span>
        <span style={{marginLeft:'auto'}}><Link href="/feed">← 返回 Feed</Link></span>
      </div>

      <div style={{border:'1px solid #eee', borderRadius:8, padding:10, marginBottom:16}}>
        <b>{me?.displayName || uid}</b>
        <span style={{marginLeft:8, fontSize:12, color:'#888'}}>
          {(me?.companyType || '').toUpperCase()}
        </span>
        <div style={{fontSize:12, color:'#777'}}>
          {me?.email || '-'} · {me?.phone || '-'}
        </div>
      </div>

      <div style={{display:'grid', gap:18}}>
        {others.map(other => (
          <section key={other.id} style={{border:'1px solid #eee', borderRadius:10, padding:14}}>
            <header style={{display:'flex', alignItems:'center', gap:8, marginBottom:10}}>
              <div style={{fontWeight:700}}>{other.displayName}</div>
              <span style={{fontSize:12, color:'#888'}}>{(other.companyType || '').toUpperCase()}</span>
              <span style={{marginLeft:'auto', fontSize:12}}>
                <Link href={`/u/${other.id}`}>查看主页 →</Link>
              </span>
            </header>

            <div style={{display:'grid', gap:8}}>
              {mockThread(me, other).map((m, idx) => {
                const mine = m.from === (me?.displayName || 'Me');
                return (
                  <div key={idx} style={{display:'flex', justifyContent: mine ? 'flex-end' : 'flex-start'}}>
                    <div style={{
                      maxWidth:'72%',
                      padding:'8px 12px',
                      borderRadius: mine ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                      background: mine ? '#e8f3ff' : '#f5f5f5',
                      border: '1px solid #e3e3e3',
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.6
                    }}>
                      <div style={{fontSize:12, color:'#777', marginBottom:4}}>{m.from}</div>
                      <div>{m.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{display:'flex', gap:8, marginTop:12}}>
              <input placeholder="输入消息（占位，未接后端）" disabled
                style={{flex:1, padding:'8px 10px', border:'1px solid #ddd', borderRadius:8}}/>
              <button disabled style={{padding:'8px 12px', border:'1px solid #ddd', borderRadius:8, background:'#fafafa'}}>
                发送
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}