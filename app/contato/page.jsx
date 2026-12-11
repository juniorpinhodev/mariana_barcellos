import ContatoClient from "./ContatoClient";

export const metadata = {
  title: 'Contato e Agendamento | Fisioterapia em Palhoça',
  description: 'Entre em contato para agendar sua consulta de fisioterapia ou pilates em Palhoça, SC. Encontre nosso endereço e telefone.',
  alternates: {
    canonical: '/contato',
  },
  openGraph: {
    title: 'Contato e Agendamento | Fisioterapia em Palhoça',
    description: 'Entre em contato para agendar sua consulta de fisioterapia ou pilates em Palhoça, SC. Encontre nosso endereço e telefone.',
    url: '/contato',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/icon.png',
        alt: 'Contato Mariana F. Barcellos Fisioterapeuta',
      },
    ],
  },
};

const ContatoPage = () => {
  return <ContatoClient />;
};

export default ContatoPage;
