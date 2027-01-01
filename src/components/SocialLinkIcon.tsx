import type { SocialLink } from '../types/portfolio'
import { GithubIcon, GlobeIcon, LinkedinIcon, MailIcon } from './Icons'

interface SocialLinkIconProps {
  link: SocialLink
  className?: string
}

export function SocialLinkIcon({ link, className = 'h-4 w-4' }: SocialLinkIconProps) {
  const key = (link.icon ?? link.platform).trim().toLowerCase()
  if (key.includes('github')) {
    return <GithubIcon className={className} />
  }
  if (key.includes('linkedin')) {
    return <LinkedinIcon className={className} />
  }
  if (key.includes('mail') || link.url.startsWith('mailto:')) {
    return <MailIcon className={className} />
  }
  return <GlobeIcon className={className} />
}
