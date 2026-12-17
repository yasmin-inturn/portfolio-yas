export const LINKS = {
  email: 'inturnyasmin@gmail.com',
  github: 'https://github.com/yasmin-inturn',
  linkedin: 'https://www.linkedin.com/in/yasmin-inturn-894279315/',
  instagram: 'https://www.instagram.com/yas.inturn',
  tiktok: 'https://www.tiktok.com/@yas.int',
  discord: 'https://discord.gg/programador',
}

// No celular abre o app de e-mail. No computador, o Gmail: lá o mailto não faz nada sem um programa configurado.
export function writeEmailLink() {
  return window.matchMedia('(pointer: coarse)').matches
    ? `mailto:${LINKS.email}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(LINKS.email)}`
}

export const CV_FILES = {
  pt: '/assets/cv/yasmin-inturn-cv-pt.pdf',
  en: '/assets/cv/yasmin-inturn-cv-en.pdf',
}

// Cada página tem um endereço próprio, então dá para compartilhar o link direto.
export const ROUTES = {
  home: '#/',
  about: '#/sobre',
  projects: '#/projetos',
  contact: '#/contato',
}

export function viewFromHash(hash) {
  const match = Object.entries(ROUTES).find(([, route]) => route === hash)
  return match ? match[0] : 'home'
}
