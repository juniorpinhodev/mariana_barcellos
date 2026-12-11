import ServicosClient from "./ServicosClient";

export const metadata = {
  title: 'Serviços de Fisioterapia e Pilates em Palhoça',
  description: 'Descubra nossos serviços: Fisioterapia Neuropediátrica, Pilates, Drenagem Linfática, Terapias Integrativas e Massagens em Palhoça, SC.',
  alternates: {
    canonical: '/servicos',
  },
  openGraph: {
    title: 'Serviços de Fisioterapia e Pilates em Palhoça',
    description: 'Descubra nossos serviços: Fisioterapia Neuropediátrica, Pilates, Drenagem Linfática, Terapias Integrativas e Massagens em Palhoça, SC.',
    url: '/servicos',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/assets/servico/Fisioterapia_Pediatrica.jpeg',
        alt: 'Serviços de Fisioterapia Neuropediátrica, Pilates e Terapias Integrativas em Palhoça',
      },
    ],
  },
};

const ServicosPage = () => {
  return <ServicosClient />;
};

export default ServicosPage;
