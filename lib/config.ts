export const clinic = {
 name:'Sorria Jundiaí', address:'Rua Barão de Jundiaí, 486 — Centro, Jundiaí — SP',
 whatsapp:'', // Preencher com DDI + DDD + número, somente dígitos
 googleReviewsUrl:'', // Link oficial da ficha Google
 instagramUrl:'', // Perfil oficial confirmado
 cro:'', responsibleProfessional:'',
 rating:'4,7', reviewCount:210, // DADOS INFORMADOS, conferir antes de publicar
 services:[
  // Adicione somente tratamentos confirmados: {name:'Implantes dentários', description:'...'}
 ] as {name:string;description:string}[]
};
export const whatsappUrl = () => clinic.whatsapp ? `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent('Olá! Conheci a Sorria Jundiaí pelo site e gostaria de saber como agendar uma avaliação.')}` : null;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Rua Barão de Jundiaí, 486, Centro, Jundiaí, SP')}`;
