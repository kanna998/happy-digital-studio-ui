export const studio = {
  name: 'Happy Digital Studio',
  founded: '1990',
  phone: '+91 94437 12408',
  address: {
    streetAddress: '58, R.R. Theatre Road',
    addressLocality: 'Pollachi',
    addressRegion: 'Tamil Nadu',
    postalCode: '642001',
    addressCountry: 'IN',
  },
}

const number = studio.phone.replace(/\D/g, '')
export const callUrl = 'tel:+' + number
export const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent([studio.name, ...Object.values(studio.address)].join(', '))

export function whatsappUrl(message: string) {
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message)
}
