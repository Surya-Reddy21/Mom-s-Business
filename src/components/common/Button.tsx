import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'
import { buttonClasses } from './buttonStyles'
import type { ButtonSize, ButtonVariant } from './buttonStyles'

interface StyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...rest} />
}

/** Internal navigation (router link). */
export function ButtonLink({ variant, size, className, ...rest }: StyleProps & LinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...rest} />
}

/** External link (mailto:, tel:, https:). Opens web links in a new tab safely. */
export function ExternalButtonLink({
  variant,
  size,
  className,
  href,
  ...rest
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const isWeb = /^https?:/i.test(href)
  return (
    <a
      href={href}
      className={buttonClasses(variant, size, className)}
      {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    />
  )
}
