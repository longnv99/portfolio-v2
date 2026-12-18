import { smallArt, mediumArt } from '@/lib/art'
import { preload } from 'react-dom'
import type { Metadata } from 'next'
import { person, site, preview } from '@/lib/content'
import { Logo } from '@/components/Icons'
import { Navigation } from '@/components/Controls'
import { Footer } from '@/components/Below'
import './base.css'
import './header.css'
import './home.css'
import './sections.css'
import './motion.css'
import './story.css'
import { Activity } from '@/components/Activity'

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }
export const metadata: Metadata = {
  metadataBase: site,
  title: { default: 'Snoopy · Nguyen Van Long, Software Engineer', template: '%s · Snoopy' },
  description: person.bio,
  robots: preview ? { index: false, follow: false } : undefined,
  openGraph: {
    type: 'website',
    title: 'Snoopy · Nguyen Van Long',
    description: person.bio,
    images: ['/art/hero-light.webp'],
  },
}
const setup = `(function(){
var r=document.documentElement,d=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
try{d=localStorage.getItem('theme')||d}catch(e){}
r.dataset.theme=d==='dark'?'dark':'light';
var m=document.createElement('meta');m.name='theme-color';m.content=r.dataset.theme==='dark'?'#090f1e':'#fdf7ed';document.head.appendChild(m);
if(location.pathname==='/'){
var l=document.createElement('link');l.rel='preload';l.as='image';l.fetchPriority='high';
var modern=CSS.supports('background-image','image-set(url("x") type("image/avif"))');
var medium=matchMedia('${mediumArt}').matches,small=matchMedia('${smallArt}').matches;
var suffix=small?'-sm':medium?'-md':'',format=modern?'.avif':'.webp';
l.type=modern?'image/avif':'image/webp';
l.href='/art/hero-'+r.dataset.theme+suffix+format;
document.head.appendChild(l);
var lake=l.cloneNode(true);
lake.href='/art/slow-life'+(r.dataset.theme==='dark'?(medium?'-night-md':'-night'):'')+format;
lake.fetchPriority='low';
document.head.appendChild(lake)}
})()`
export default function Layout({ children }: { children: React.ReactNode }) {
  for (const font of ['fredoka', 'jakarta', 'mono']) {
    preload('/fonts/' + font + '.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' })
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setup }} />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header>
          <div className="bar shell">
            <a className="brand" href="/#top">
              <Logo />
              {person.domain}
            </a>
            <div data-island="navigation">
              <Navigation />
            </div>
          </div>
          <span className="progress" aria-hidden="true" />
        </header>
        <main className="shell" id="main">
          {children}
        </main>
        <Footer />
        <div data-island="activity">
          <Activity />
        </div>
      </body>
    </html>
  )
}
