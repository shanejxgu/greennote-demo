// app/components/Nav.js
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Nav(){
  const [uid, setUid] = useState('');
  const pathname = usePathname();

  useEffect(()=>{
    try { setUid(localStorage.getItem('uid') || ''); } catch {}
  }, [pathname]);

  function handleLogout(e){
    e.preventDefault();
    try { localStorage.removeItem('uid'); } catch {}
    window.location.href = '/';
  }

  return (
    <nav style={{padding:'12px 16px', borderBottom:'1px solid #eee', display:'flex', gap:16, alignItems:'center'}}>
      <Link href="/">Login</Link>
      <Link href="/feed">Feed</Link>
      <Link href="/messages">消息</Link> {/* ← 新增 */}
      <Link href="/profile">我的主页</Link>
      <Link href="/posts/new">发帖(演示)</Link>
      <span style={{marginLeft:'auto', color:'#666'}}>当前：{uid || '未登录'}</span>
      <button onClick={handleLogout}
        style={{border:'1px solid #ddd', padding:'4px 8px', borderRadius:6, background:'#fafafa', cursor:'pointer'}}>
        退出
      </button>
    </nav>
  );
}