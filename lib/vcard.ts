// One source for how Gary is named and reached. Every page, contact card and
// share image reads from here, so the title and email cannot drift apart.
export const garyContact = {
  name: 'Gary L. Mariner II',
  role: 'Founder and lead systems architect',
  organization: 'Mariner Nexus',
  phone: '+1 (404) 804-1250',
  phoneHref: 'tel:+14048041250',
  primaryEmail: 'gary@marinernexus.com',
  website: 'https://www.garymariner.com',
  businessSite: 'https://www.marinernexus.com',
  foundationSite: 'https://www.undugu.org',
  vcardPath: '/network/gary-mariner.vcf',
  socialUrl: 'https://www.garymariner.com/social',
  networkUrl: 'https://www.garymariner.com/network',
}

/** The real studio portrait used wherever Gary's face appears. */
export const portrait = {
  src: '/images/gary-studio-97.jpg',
  width: 1214,
  height: 1618,
  alt: 'Gary L. Mariner II in a grey suit and open white collar, facing the camera.',
}

const escapeVCard = (value: string) => value.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`)

/** The contact card served at /network/gary-mariner.vcf (and the older /gary-mariner.vcf). */
export function buildVCard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${garyContact.name}`,
    'N:Mariner;Gary;L.;II;',
    `ORG:${escapeVCard(garyContact.organization)}`,
    `TITLE:${escapeVCard(garyContact.role)}`,
    `TEL;TYPE=CELL,VOICE:${garyContact.phoneHref.replace('tel:', '')}`,
    `EMAIL;TYPE=INTERNET,WORK:${garyContact.primaryEmail}`,
    `URL:${garyContact.website}`,
    `URL;TYPE=WORK:${garyContact.businessSite}`,
    'END:VCARD',
    '',
  ].join('\r\n')
}

export const socialChannels = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gary-mariner-ii/',
    event: 'linkedin_click',
    type: 'Social',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/theleodynasty/',
    event: 'instagram_click',
    type: 'Social',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@theleodynasty',
    event: 'tiktok_click',
    type: 'Social',
  },
  {
    label: 'Mariner Nexus',
    href: garyContact.businessSite,
    event: 'mariner_nexus_click',
    type: 'Business',
  },
  {
    label: 'Undugu Foundation',
    href: garyContact.foundationSite,
    event: 'undugu_click',
    type: 'Impact',
  },
] as const
