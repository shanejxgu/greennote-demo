// app/feed/page.js
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Feed(){
  const [posts, setPosts] = useState([]);
  const [profiles, setProfiles] = useState({});
  const [uid, setUid] = useState('');

  useEffect(()=>{
    const id = localStorage.getItem('uid') || 'ctic';
    setUid(id);
    Promise.all([
      fetch('/api/posts').then(r=>r.json()),
      fetch('/api/profiles').then(r=>r.json())
    ]).then(([ps, pfList])=>{
      const map = Object.fromEntries(pfList.map(p=>[p.id, p]));
      setProfiles(map);
      setPosts(ps.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)));
    });
  },[]);

  return (
    <div>
      <h2>Feed</h2>
      <p style={{color:'#666'}}>已登录用户：{uid}</p>

      <div style={{display:'grid', gap:16}}>
        {posts.map(p=>{
          const au = profiles[p.authorId] || {};
          const tag = au.companyType === 'buy' ? 'BUY'
                    : au.companyType === 'sell' ? 'SELL'
                    : 'CTIC';
          return (
            <article key={p.id} style={{border:'1px solid #eee', borderRadius:8, padding:12}}>
              <div style={{fontSize:12, color:'#888'}}>{tag}</div>

              {/* 作者名可点击 -> 只读 Profile */}
              <div style={{fontWeight:600}}>
                <Link href={`/u/${p.authorId}`}>{au.displayName || '未知用户'}</Link>
              </div>

              <div style={{fontSize:18, margin:'6px 0'}}>{p.title}</div>

              {/* feed 只展示一行摘要 */}
              <div style={{color:'#333', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
                {p.content}
              </div>

              {/* 底部：时间 + 查看详情（已移除“我的主页”链接） */}
              <div style={{display:'flex', gap:12, alignItems:'center', marginTop:8, fontSize:12, color:'#888'}}>
                <span>{new Date(p.createdAt).toLocaleString()}</span>
                <Link href={`/post/${p.id}`}>
                  <button style={{marginLeft:'auto', padding:'4px 8px'}}>查看详情</button>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}