// app/post/[id]/page.js
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function PostDetail({ params }) {
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { id } = await params; // Next.js 16: params 是 Promise
        const res = await fetch(`/api/posts/${id}`);
        const p = res.ok ? await res.json() : null;
        setPost(p);

        if (p?.authorId) {
          const a = await fetch(`/api/profiles/${p.authorId}`).then(r => r.ok ? r.json() : null);
          setAuthor(a);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [params]);

  if (loading) return <p>加载中…</p>;
  if (!post) return (
    <div style={{maxWidth:800}}>
      <div style={{marginBottom:12}}>
        <Link href="/feed">← 返回 Feed</Link>
        <span style={{marginLeft:12}}><Link href="/messages">去消息</Link></span>
      </div>
      <p>未找到该帖子或已被移除。</p>
    </div>
  );

  const longBody = (post.body && post.body.trim())
    ? post.body
    : `${post.content}\n\n（示例长文：这里可以放更完整的项目信息、技术路径、数据摘要、融资需求、条款偏好等。Demo 中用 content 扩写展示。）`;

  const authorName = author?.displayName || post.authorId || '作者';
  const authorLink = author ? `/u/${post.authorId}` : undefined;

  return (
    <div style={{maxWidth:800}}>
      {/* 顶部面包屑 + 去消息 */}
      <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:12}}>
        <Link href="/feed">← 返回 Feed</Link>
        <span style={{marginLeft:'auto'}}><Link href="/messages">去消息</Link></span>
      </div>

      <h1 style={{margin:'8px 0'}}>{post.title}</h1>

      {/* 作者信息 + “与作者聊天（示意）” */}
      <div style={{display:'flex', flexWrap:'wrap', alignItems:'center', gap:10, color:'#666', fontSize:14, marginBottom:8}}>
        <span>
          作者：
          {authorLink
            ? <Link href={authorLink} style={{fontWeight:600}}>{authorName}</Link>
            : <b>{authorName}</b>
          }
        </span>
        <span>· {new Date(post.createdAt).toLocaleString()}</span>
        <span style={{marginLeft:'auto'}}>
          <Link href={`/messages?to=${encodeURIComponent(post.authorId || '')}`}>
            <button style={{padding:'4px 8px', border:'1px solid #ddd', borderRadius:8, background:'#fafafa'}}>
              与作者聊天（示意）
            </button>
          </Link>
        </span>
      </div>

      {/* 图片占位符 */}
      <div style={{
        width:'100%', height:260, background:'#f4f4f4', border:'1px dashed #ccc',
        borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center',
        color:'#777', margin:'12px 0'
      }}>
        Image Placeholder（示意图位）
      </div>

      <article style={{whiteSpace:'pre-wrap', lineHeight:1.7}}>
        {longBody}
      </article>
    </div>
  );
}