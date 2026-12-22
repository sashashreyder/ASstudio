import type { Language } from "./i18n/language";

export const CONFIG = {
  studioName: "AS Studio",
  authorName: "Aleksandra Shreider",
  location: "São Paulo, SP",
  brandName: "AS Studio by Aleksandra Shreider",
  siteUrl: "https://aleksandras-studio.netlify.app",
  goodsUrl: "https://asstudiogoods.netlify.app/",
  whatsapp: "https://wa.me/5511969652319",
  kofiUrl: "https://ko-fi.com/tinyglitch",
  social: {
    instagram: "https://www.instagram.com/aleksandras.studio/",
    facebook: "https://www.facebook.com/profile.php?id=61591500913263",
  },
};

export type PortfolioItem = {
  preview: string;
  link: string;
  title: string;
};

const PORTFOLIO_IMAGES_PT: PortfolioItem[] = [
  {
    preview: "/cinema-cover.png",
    link: "/cinema.pdf",
    title: "Apresentação artística — Festival Internacional de Cinema",
  },
  {
    preview: "/renders-cover.png",
    link: "/renders-tecnicos.pdf",
    title: "Renders técnicos",
  },
  {
    preview: "/business-cover.mp4",
    link: "/Business.pdf",
    title: "Materiais para empresas",
  },
  {
    preview: "/LookBook Cover.png",
    link: "/LookBook.pdf",
    title: "Lookbook digital",
  },
  {
    preview: "/Burya.png",
    link: "/burya.pdf",
    title: "Burya",
  },
  {
    preview: "/hydrocut-cover.mp4",
    link: "https://bestpoint.vercel.app/",
    title: "BestPoint",
  },
  {
    preview: "/houses-cover.png",
    link: "/renders.pdf",
    title: "Renders de fachadas",
  },
];

export const PORTFOLIO_IMAGES_BY_LANGUAGE: Record<Language, PortfolioItem[]> = {
  pt: PORTFOLIO_IMAGES_PT,

  en: [
    {
      preview: "/cinema-cover.png",
      link: "/cinema-eng.pdf",
      title: "Artistic presentation — International Film Festival",
    },
    {
      preview: "/renders-cover-eng.png",
      link: "/renders-tech-eng.pdf",
      title: "Technical renders",
    },
    {
      preview: "/business-cover-eng.mp4",
      link: "/Business Materials.pdf",
      title: "Business materials",
    },
    {
      preview: "/LookBook Cover.png",
      link: "/LookBook-eng.pdf",
      title: "Digital lookbook",
    },
    {
      preview: "/Burya-eng.png",
      link: "/burya-eng.pdf",
      title: "Burya",
    },
    {
      preview: "/hydrocut-cover-eng.mp4",
      link: "https://bestpoint.vercel.app/",
      title: "BestPoint",
    },
    {
      preview: "/facades-cover-eng.png",
      link: "/facades-eng.pdf",
      title: "Facade renders",
    },
  ],
};

export const PORTFOLIO_IMAGES = PORTFOLIO_IMAGES_PT;
