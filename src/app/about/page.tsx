
import About from '@/components/About'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Arilyd and Associates',
  url: 'https://www.arilydassociates.com',
  logo: 'https://www.arilydassociates.com/images/servicebanner.jpg',
  sameAs: [
    'https://www.facebook.com/search/top?q=arilyd%20%26%20associates',
    'https://www.instagram.com/_arilydassociates/?hl=en',
    'https://www.linkedin.com/search/results/all/?keywords=arilyd%20%26%20associates&origin=RICH_QUERY_SUGGESTION&spellCorrectionEnabled=false&heroEntityKey=urn%3Ali%3Aorganization%3A107623057&position=0',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+233-123-456-7890',
      contactType: 'customer support',
      areaServed: 'GHA',
      availableLanguage: ['English'],
    },
  ],
}

export default function AboutPage() {
  return (
    <main className="pt-20">
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <About />
    </main>
  )
}

export const metadata = {
  title: 'About Us | Arilyd & Associates',
  description: 'Learn about Arilyd & Associates - your trusted financial and business consultancy partner with years of experience helping businesses thrive.',
}
