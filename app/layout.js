// app/layout.js
import Nav from './components/Nav';

export const metadata = { title: 'GreenNote Demo', description: 'Bio/HC IBD demo' };

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body style={{fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Arial', margin:0}}>
        <Nav />
        <main style={{maxWidth:900, margin:'24px auto', padding:'0 16px'}}>{children}</main>
      </body>
    </html>
  );
}