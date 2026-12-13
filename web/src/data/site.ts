export const site = {
  name: 'Gubia Digital',
  person: 'Eduardo Serrano',
  email: 'hola@gubiadigital.es',
  phoneDisplay: '+34 711 510 387',
  phoneTel: '+34711510387',
  whatsapp: 'https://wa.me/34711510387',
  linkedin: 'https://www.linkedin.com/in/eduardo-serrano-trenado/',
  github: 'https://github.com/Eduu115',
  portfolio: 'https://portfolio.eduardoserranotrenado.com',
  /**
   * Web personal (eduardoserranotrenado.com, sin el «portfolio.»). Vacía a propósito hasta
   * que ese dominio responda: con valor, Nosotros la enlaza.
   */
  web: '',
  // TODO(edu): dominio canónico cuando gubiadigital.com resuelva
  domainPlaceholder: 'gubiadigital.example',
  /** Rellena esto al pasar a modo empresa. */
  nif: '',
  domicilio: '',
};

/** portfolio: Gubia Digital como nombre, sin vender. empresa: presupuestos y servicios. */
export const siteMode = 'portfolio' as 'portfolio' | 'empresa';

export type Bilingual = { es: string; en: string };
