import SobreClient from "./SobreClient";

export const metadata = {
  title: 'Sobre Mariana Barcellos | Fisioterapeuta em Palhoça',
  description: 'Conheça a trajetória profissional de Mariana F. Barcellos, fisioterapeuta dedicada ao seu bem-estar em Palhoça, SC. Pós-graduada em Fisioterapia Neurofuncional.',
  alternates: {
    canonical: '/sobre',
  },
  openGraph: {
    title: 'Sobre Mariana Barcellos | Fisioterapeuta em Palhoça',
    description: 'Conheça a trajetória profissional de Mariana F. Barcellos, fisioterapeuta dedicada ao seu bem-estar em Palhoça, SC. Pós-graduada em Fisioterapia Neurofuncional.',
    url: '/sobre',
    locale: 'pt_BR',
    type: 'website',
    images: [
      {
        url: '/assets/sobre/Mariana_f_barcellos.jpeg',
        alt: 'Dra. Mariana F. Barcellos, fisioterapeuta neurofuncional em Palhoça',
      },
    ],
  },
};

const SobrePage = () => {
  return <SobreClient />;
};

export default SobrePage;
