import { hydrateRoot } from 'react-dom/client'
import { Activity } from '@/components/Activity'
import { Navigation } from '@/components/Controls'
import { CopyEmail } from '@/components/CopyEmail'
import { HeroArt } from '@/components/HeroArt'

// The rest of the page is static HTML. Keep real anchors and the browser's native history.
for (const node of document.querySelectorAll<HTMLElement>('[data-island]')) {
  switch (node.dataset.island) {
    case 'navigation':
      hydrateRoot(node, <Navigation />)
      break
    case 'hero':
      hydrateRoot(node, <HeroArt />)
      break
    case 'email':
      hydrateRoot(node, <CopyEmail email={node.dataset.email!} />)
      break
    case 'activity':
      hydrateRoot(node, <Activity />)
      break
  }
}
