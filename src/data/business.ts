export const business = {
  name: 'Деа-М Консулт',
  legalName: 'Деа-М Консулт ЕООД',
  logo: '/dea-m-logo.png',
  phone: '+359 89 889 9539',
  phoneInternational: '+359898899539',
  email: 'dea_m_consult@abv.bg',
  experienceYears: 20,
  street: 'ул. „Генерал Колев“ 8',
  city: 'Добрич',
  postalCode: '9300',
  region: 'Област Добрич',
  opens: '09:00',
  closes: '17:00',
};

export const phoneLink = `tel:${business.phoneInternational}`;
export const contactLink = '/kontakti/';
export const contactTopicLink = (slug: string) => `${contactLink}?tema=${encodeURIComponent(slug)}`;
export const mapLink = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
  api: '1',
  destination: `${business.street}, ${business.postalCode} ${business.city}, България`,
}).toString();
