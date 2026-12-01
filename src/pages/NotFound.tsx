import { ButtonLink } from '@/components/common/Button'
import { EmptyState } from '@/components/common/States'
import { Container } from '@/components/common/ui'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <Container className="py-16">
      <EmptyState
        pageLevel
        title="We could not find that page"
        message="The link may be old or mistyped."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink to="/">Go to the home page</ButtonLink>
            <ButtonLink to="/shop" variant="secondary">Browse the collection</ButtonLink>
          </div>
        }
      />
    </Container>
  )
}
