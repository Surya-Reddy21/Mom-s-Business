import { LegalPage } from '@/components/common/LegalPage'
import { BRAND } from '@/config/site'

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions" description={`The terms for using the ${BRAND.name} website.`}>
      <p>By using this website you agree to these terms. They are intentionally short and written in plain language.</p>

      <h2>About this website</h2>
      <p>This website showcases products available at our physical store. It is for information and inspiration. We do not currently accept online orders, take payments or offer home delivery.</p>

      <h2>Prices and availability</h2>
      <ul>
        <li>Prices shown are <strong>approximate ranges</strong>. The exact price is confirmed at the store.</li>
        <li>Stock changes frequently. A product shown here may not be available when you visit.</li>
        <li>Colours may look different on your screen from the actual product.</li>
      </ul>

      <h2>Images</h2>
      <p>Product images may be illustrations or photographs and are provided as a guide. Please see the product in the store before buying.</p>

      <h2>Community features</h2>
      <p>Votes and suggestions are used to understand customer preferences. Submitting a suggestion does not guarantee that a product will be stocked. Please do not submit abusive, misleading or unlawful content.</p>

      <h2>Enquiries</h2>
      <p>Enquiries through WhatsApp, phone or the contact form are not orders. A reply from the store does not reserve a product unless the store confirms this to you.</p>

      <h2>Links to other services</h2>
      <p>We link to services such as WhatsApp, Instagram, YouTube and Google Maps. We are not responsible for their content or policies.</p>

      <h2>Changes</h2>
      <p>We may update these terms and the website at any time. Please check this page occasionally.</p>
    </LegalPage>
  )
}
