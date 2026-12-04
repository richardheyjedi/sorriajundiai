export const clinic = {
 name: 'CROCO Odontologia Sorocaba',
 shortName: 'CROCO Odontologia',
 category: 'Dentista',
 address: 'R. Antônio Marquês Flôres, 299 — Centro, Sorocaba — SP, 18035-130',
 streetAddress: 'R. Antônio Marquês Flôres, 299',
 neighborhood: 'Centro',
 city: 'Sorocaba',
 state: 'SP',
 postalCode: '18035-130',
 plusCode: 'GG2P+X2 Centro, Sorocaba — São Paulo',
 phone: '5515981559770',
 phoneDisplay: '(15) 98155-9770',
 googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=CROCO%20Odontologia%20Sorocaba',
 instagramUrl: 'https://instagram.com',
 facebookUrl: 'https://facebook.com',
 hours: 'Abre às 9h · fecha às 19h',
 cro: '',
 responsibleProfessional: '',
 rating: '4,9',
 reviewCount: 638,
 services: [] as {name:string;description:string}[]
};

export const phoneUrl = () => `tel:+${clinic.phone}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinic.streetAddress}, ${clinic.neighborhood}, ${clinic.city}, ${clinic.state}, ${clinic.postalCode}`)}`;
