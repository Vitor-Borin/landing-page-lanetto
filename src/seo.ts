import {
  ADDRESS,
  BENEFITS,
  DIFFERENTIALS,
  INSTAGRAM_URL,
  OPENING_DATE,
  PHONE,
  PLANS,
  WHATSAPP_NUMBER,
} from "./data/landing";

const SITE = "https://www.lanettofitness.com.br";
const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61597528169770";
const GOOGLE_PROFILE_URL =
  "https://www.google.com/maps?cid=17906735770626281767";

const DESCRIPTION =
  "Academia premium em Nova Odessa (SP), no ZED Boulevard: musculação, pilates reformer, yoga e ambiente recovery.";

const prices = PLANS.flatMap((p) => [p.price.credit, p.price.recurring]);

const monthlyPrice = (price: number, description: string) => ({
  "@type": "UnitPriceSpecification",
  price,
  priceCurrency: "BRL",
  unitCode: "MON",
  description,
});

export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE}/#site`,
        name: "L'Anetto Fitness",
        url: `${SITE}/`,
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE}/#academia` },
      },
      {
        "@type": "ExerciseGym",
        "@id": `${SITE}/#academia`,
        name: "L'Anetto Fitness",
        url: `${SITE}/`,
        logo: `${SITE}/logo-lanneto.png`,
        image: `${SITE}/og-lanetto.jpg`,
        description: DESCRIPTION,
        telephone: `+${WHATSAPP_NUMBER}`,
        priceRange: `R$ ${Math.min(...prices)} a R$ ${Math.max(...prices)} por mês`,
        currenciesAccepted: "BRL",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${ADDRESS.street}, ${ADDRESS.place}`,
          addressLocality: ADDRESS.city,
          addressRegion: ADDRESS.state,
          postalCode: ADDRESS.postalCode,
          addressCountry: "BR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -22.779375,
          longitude: -47.291468,
        },
        hasMap: GOOGLE_PROFILE_URL,
        containedInPlace: { "@type": "Place", name: ADDRESS.place },
        areaServed: ["Nova Odessa", "Americana", "Sumaré"],
        sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
        makesOffer: PLANS.map((p) => ({
          "@type": "Offer",
          name: p.name,
          url: `${SITE}/#planos`,
          priceSpecification: [
            monthlyPrice(p.price.credit, "Parcelado em 12x no cartão"),
            monthlyPrice(p.price.recurring, "Recorrência mensal no cartão"),
          ],
        })),
      },
    ],
  };
}

const benefitsOf = (id: (typeof PLANS)[number]["id"]) =>
  BENEFITS.filter((b) => b.values[id] !== false)
    .map((b) => {
      const value = b.values[id];
      return typeof value === "string" ? `${b.label} (${value})` : b.label;
    })
    .join("; ");

export function llmsTxt() {
  const services = DIFFERENTIALS.filter((d) => !d.title.startsWith("Sua "));

  return `# L'Anetto Fitness

> Academia premium em Nova Odessa (SP), dentro do ${ADDRESS.place}, com musculação, cardio, Pilates Reformer, yoga, aulas coletivas e Ambiente Recovery. Inauguração em ${OPENING_DATE.toLowerCase()}. As matrículas da pré-venda são feitas pelo site.

## Informações

- Endereço: ${ADDRESS.street}, ${ADDRESS.district}, ${ADDRESS.city}, ${ADDRESS.state}, CEP ${ADDRESS.postalCode} (${ADDRESS.place})
- Telefone e WhatsApp: ${PHONE} (https://wa.me/${WHATSAPP_NUMBER})
- Instagram: ${INSTAGRAM_URL}

## O que a academia oferece

${services.map((d) => `- ${d.title}`).join("\n")}

## Planos

Valores da oferta de inauguração, por tempo limitado, com matrícula grátis. O valor atual é sempre o do site.

| Plano | 12x no cartão | Recorrência mensal |
|---|---|---|
${PLANS.map((p) => `| ${p.name} | R$ ${p.price.credit} | R$ ${p.price.recurring} |`).join("\n")}

${PLANS.map((p) => `- ${p.name}: ${benefitsOf(p.id)}.`).join("\n")}

## Páginas

- [Site e planos](${SITE}/): estrutura, fotos do projeto, planos e matrícula
- [Política de privacidade](${SITE}/privacidade.html): como o site trata os dados
`;
}
