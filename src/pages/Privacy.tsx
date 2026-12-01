import { LegalPage } from '@/components/common/LegalPage'
import { BRAND } from '@/config/site'

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" description={`How ${BRAND.name} treats your information on this website.`}>
      <p>We keep this website simple and collect as little information as possible. You do not need an account to browse, vote or make suggestions.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Votes</strong> on polls, and the choice you select.</li>
        <li><strong>Suggestions</strong> about products you would like us to stock (product type, colour, design, budget and an optional message). These do not ask for your name or contact details.</li>
        <li><strong>Enquiries</strong> you send through the contact form: your name, mobile number and message, used only to reply to you.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not require accounts or passwords.</li>
        <li>We do not take payments or collect payment details on this website.</li>
        <li>We do not sell your information.</li>
        <li>We do not store sensitive information in your browser.</li>
      </ul>

      <h2>Demonstration mode</h2>
      <p>While the website runs in demonstration mode, forms and votes are not sent anywhere and nothing is stored. The website says so each time.</p>

      <h2>WhatsApp, phone and other services</h2>
      <p>Links to WhatsApp, Instagram, YouTube and Google Maps open those services, which have their own privacy policies. Messages you send on WhatsApp are handled by WhatsApp and visible to the store.</p>

      <h2>Keeping your information</h2>
      <p>Enquiry details are kept only as long as needed to respond to you. To ask us to delete an enquiry, contact the store using the details on the Contact page.</p>

      <h2>Contact</h2>
      <p>For privacy questions, please use the store details on the Contact page.</p>
    </LegalPage>
  )
}
