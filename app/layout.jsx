import { Marcellus, Montserrat } from "next/font/google";
import "./globals.css";

//components
import Header from "@/components/Header";
import CursorProvider from "@/components/CursorContext";
import Transition from "@/components/Transition";

import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";


const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata = {
  metadataBase: new URL('https://www.marianafbarcellos.com'),
  title: {
    default: 'Mariana Barcellos | Fisioterapia e Pilates em Palhoça',
    template: '%s | Mariana Barcellos Fisioterapia',
  },
  description: 'Fisioterapeuta em Palhoça, SC. Oferecendo Fisioterapia, Pilates, Terapias Integrativas e Massagens. Atendimento especializado para sua saúde e bem-estar.',
  keywords: ['Fisioterapia em Palhoça', 'Pilates em Palhoça', 'Fisioterapeuta Palhoça', 'Drenagem Linfática Palhoça', 'Terapias Integrativas Palhoça', 'Mariana Barcellos'],
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Mariana Barcellos | Fisioterapia e Pilates em Palhoça',
    description: 'Fisioterapeuta em Palhoça, SC. Oferecendo Fisioterapia, Pilates, Terapias Integrativas e Massagens. Atendimento especializado para sua saúde e bem-estar.',
    url: 'https://www.marianafbarcellos.com',
    siteName: 'Mariana F. Barcellos Fisioterapeuta',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/icon.png',
        alt: 'Mariana F. Barcellos Fisioterapeuta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mariana Barcellos | Fisioterapia e Pilates em Palhoça',
    description: 'Fisioterapeuta em Palhoça, SC. Oferecendo Fisioterapia, Pilates, Terapias Integrativas e Massagens.',
    images: ['/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body 
      className={`${marcellus.variable} ${montserrat.variable}`}
      >
        <CursorProvider>
          <Transition />
          <Header />
          <div className="flex-grow">
            { children }
          </div>
          <Footer />
          <WhatsAppButton />
        </CursorProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Physiotherapy",
                "@id": "https://www.marianafbarcellos.com/#clinic",
                "name": "Mariana F. Barcellos Fisioterapeuta",
                "url": "https://www.marianafbarcellos.com",
                "telephone": "+5548984465676",
                "email": "fisio.marianafbarcellos@outlook.com",
                "founder": {
                  "@id": "https://www.marianafbarcellos.com/#person"
                },
                "areaServed": [
                  {
                    "@type": "City",
                    "name": "Palhoça"
                  },
                  {
                    "@type": "City",
                    "name": "São José"
                  },
                  {
                    "@type": "City",
                    "name": "Florianópolis"
                  }
                ],
                "sameAs": [
                  "https://www.instagram.com/fisiomarianafbarcellos/"
                ],
                "image": "https://www.marianafbarcellos.com/icon.png",
                "description": "Fisioterapeuta em Palhoça, SC, especializada em Fisioterapia Neurofuncional, Pilates, Terapias Integrativas e Massagens. Atendimento domiciliar e personalizado."
              },
              {
                "@type": "Person",
                "@id": "https://www.marianafbarcellos.com/#person",
                "name": "Mariana Fernandes Barcellos",
                "alternateName": "Mariana F. Barcellos",
                "jobTitle": "Fisioterapeuta Neurofuncional",
                "url": "https://www.marianafbarcellos.com/sobre",
                "image": "https://www.marianafbarcellos.com/assets/sobre/Mariana_f_barcellos.jpeg",
                "email": "fisio.marianafbarcellos@outlook.com",
                "telephone": "+5548984465676",
                "worksFor": {
                  "@id": "https://www.marianafbarcellos.com/#clinic"
                },
                "alumniOf": {
                  "@type": "CollegeOrUniversity",
                  "name": "Faculdade Estácio de Sá"
                },
                "knowsAbout": [
                  "Fisioterapia Neurofuncional",
                  "Fisioterapia Neuropediátrica",
                  "Pilates Solo",
                  "Terapias Integrativas",
                  "Massoterapia"
                ],
                "sameAs": [
                  "https://www.instagram.com/fisiomarianafbarcellos/"
                ]
              }
            ]
          }) }}
        />
      </body>
    </html>
  );
}