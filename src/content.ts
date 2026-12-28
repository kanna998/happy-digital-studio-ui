import { studio } from './CONSTANTS'

export type Language = 'en' | 'ta'
export type Content = ReturnType<typeof getContent>

export function getContent(language: Language) {
  const t = (en: string, ta: string) => language === 'ta' ? ta : en
  const celebration = t('Family Celebrations', 'குடும்ப விழாக்கள்')
  const inStudio = t('At the studio', 'ஸ்டுடியோவில்')
  const founder = t('Mr Sasikumar', 'திரு. சசிகுமார்')
  const portraitAlt = t('Two guests smiling beside brass lamps at a celebration', 'விழாவில் குத்துவிளக்குகளுக்கு அருகே புன்னகைக்கும் இருவர்')
  const studioAlt = t('Happy Digital Studio on R.R. Theatre Road', 'ஆர்.ஆர். தியேட்டர் சாலையில் உள்ள ஹேப்பி டிஜிட்டல் ஸ்டுடியோ')
  return {
    title: t('Happy Digital Studio | Photography & Videography in Pollachi', 'ஹேப்பி டிஜிட்டல் ஸ்டுடியோ | பொள்ளாச்சி புகைப்படம் மற்றும் வீடியோ சேவைகள்'),
    description: t('Wedding photography, family portraits, passport photos, candid films and drone coverage in Pollachi, Tamil Nadu. Serving families since 1990.',
      'பொள்ளாச்சியில் 1990 முதல் திருமணம், குடும்பம், பாஸ்போர்ட் புகைப்படங்கள், கேண்டிட் வீடியோ மற்றும் ட்ரோன் படப்பிடிப்புச் சேவைகள்.'),
    nav: {
      home: t('Home', 'முகப்பு'),
      services: t('Services', 'சேவைகள்'),
      gallery: t('Gallery', 'படங்கள்'),
      about: t('About Us', 'எங்களைப் பற்றி'),
      contact: t('Contact', 'தொடர்பு'),
    },
    menu: t('Menu', 'பட்டியல்'),
    skip: t('Skip to content', 'உள்ளடக்கத்திற்குச் செல்லவும்'),
    close: t('Close', 'மூடுக'),
    next: t('Next photo', 'அடுத்த படம்'),
    previous: t('Previous photo', 'முந்தைய படம்'),
    call: t('Call Studio', 'அழைக்கவும்'),
    chat: t('WhatsApp Us', 'வாட்ஸ்அப்'),
    message: t('Hello Happy Digital Studio! Could you share your prices and availability?', 'வணக்கம்! உங்கள் சேவைகளின் கட்டணம் மற்றும் முன்பதிவு விவரங்களைத் தெரிவிக்க முடியுமா?'),
    askAbout: (service: string) => t(
      'Hello Happy Digital Studio! Could you share pricing and availability for ' + service + '?',
      'வணக்கம்! ' + service + ' சேவைக்கான கட்டணம் மற்றும் முன்பதிவு விவரங்களைத் தெரிவிக்க முடியுமா?'),
    explore: t('Explore Gallery', 'படங்களைக் காண'),
    location: t('Pollachi, Tamil Nadu', 'பொள்ளாச்சி, தமிழ்நாடு'),
    since: t('Since ' + studio.founded, studio.founded + ' முதல்'),
    slides: [
      {
        image: 'wedding',
        alt: t('Illustration of a Tamil bride and groom sharing a laugh', 'சிரித்து மகிழும் மணமக்களின் சித்தரிப்பு'),
        title: t('Beautiful moments.', 'அழகான தருணங்கள்.'),
        accent: t('Timeless memories.', 'அழியாத நினைவுகள்.'),
        copy: t('From wedding vows to family portraits, we capture the moments that make your story yours.', 'திருமணம் முதல் குடும்பப் புகைப்படங்கள் வரை, உங்கள் வாழ்வின் இனிய தருணங்களைப் பதிவு செய்கிறோம்.'),
      },
      {
        image: 'event',
        alt: portraitAlt,
        title: t('Familiar faces.', 'பாசமான உறவுகள்.'),
        accent: t('Genuine smiles.', 'இயல்பான சிரிப்புகள்.'),
        copy: t('A shared joke, a birthday wish, a room full of family. We capture the little moments between the big ones.', 'பிறந்தநாள் முதல் குடும்ப விழாக்கள் வரை, உங்கள் உறவுகளின் இயல்பான சிரிப்பையும் மகிழ்ச்சியையும் பதிவு செய்கிறோம்.'),
      },
      {
        image: 'studio',
        alt: studioAlt,
        title: t('Your local studio.', 'உங்கள் ஸ்டுடியோ.'),
        accent: t('Here since 1990.', '1990 முதல்.'),
        copy: t('Visit us on R.R. Theatre Road for passport photos, group portraits or a chat about your next celebration.', 'பாஸ்போர்ட் படம், குழுப் புகைப்படம் அல்லது விழா முன்பதிவுக்கு ஆர்.ஆர். தியேட்டர் சாலையில் எங்களைச் சந்திக்கவும்.'),
      },
    ],
    services: t('Our Services', 'எங்கள் சேவைகள்'),
    offerings: [
      {
        image: 'bride-760',
        title: t('Wedding Photography', 'திருமணப் புகைப்படங்கள்'),
        detail: t('Engagements, weddings and receptions', 'நிச்சயதார்த்தம், திருமணம், வரவேற்பு'),
      },
      {
        image: 'family-760',
        title: t('Studio Portraits', 'ஸ்டுடியோ புகைப்படங்கள்'),
        detail: t('Passport, individual, family and group photos', 'பாஸ்போர்ட், தனிநபர், குடும்பம் மற்றும் குழுப் படங்கள்'),
      },
      {
        image: 'baby-760',
        title: t('Baby & Maternity', 'குழந்தை மற்றும் கர்ப்பகாலம்'),
        detail: t('Maternity, newborn and baby portraits', 'கர்ப்பகாலம், பச்சிளம் குழந்தைகள் மற்றும் குழந்தைப் படங்கள்'),
      },
      {
        image: 'outdoor-760',
        title: t('Creative Photoshoots', 'சிறப்புப் படப்பிடிப்பு'),
        detail: t('Indoor and outdoor portrait sessions', 'உள்ளரங்க மற்றும் வெளிப்புறப் படப்பிடிப்பு'),
      },
      {
        image: 'event-640',
        title: celebration,
        detail: t('Birthdays, ceremonies and family gatherings', 'பிறந்தநாள், சடங்குகள் மற்றும் குடும்ப நிகழ்ச்சிகள்'),
      },
      {
        image: 'drone-760',
        title: t('Videography & Drone', 'வீடியோ மற்றும் ட்ரோன்'),
        detail: t('Candid films, event videos and aerial photos', 'கேண்டிட் வீடியோ, விழா வீடியோ மற்றும் வான்வழிப் புகைப்படங்கள்'),
      },
    ],
    imageNote: t('The wedding banner and selected service images are AI illustrations. The gallery features photos supplied by the studio.',
      'முகப்புத் திருமணப் படமும் சில சேவைப் படங்களும் செயற்கை நுண்ணறிவால் உருவாக்கப்பட்டவை. கீழே உள்ளவை ஸ்டுடியோ வழங்கிய படங்கள்.'),
    gallery: t('Photo Gallery', 'புகைப்படத் தொகுப்பு'),
    all: t('All photos', 'அனைத்தும்'),
    photos: [
      { image: 'event', width: 1600, alt: portraitAlt, category: celebration },
      { image: 'founder', width: 1040, alt: founder, category: inStudio },
      { image: 'studio', width: 1536, alt: studioAlt, category: inStudio },
    ],
    studioAlt,
    founder,
    about: t('Meet Our Founder', 'எங்கள் நிறுவனர்'),
    bio: t('Mr Sasikumar opened Happy Digital Studio in Pollachi in 1990. For more than 35 years, he has helped families remember their wedding days, welcome new babies and gather for portraits across generations.',
      'திரு. சசிகுமார் 1990 ஆம் ஆண்டு பொள்ளாச்சியில் ஹேப்பி டிஜிட்டல் ஸ்டுடியோவைத் தொடங்கினார். 35 ஆண்டுகளுக்கும் மேலாகத் திருமணங்கள், குழந்தைகளின் முதல் சிரிப்பு, பல தலைமுறைகள் இணையும் குடும்ப விழாக்கள் ஆகியவற்றைப் படம்பிடித்து வருகிறார்.'),
    promise: t('His priority is simple. Every customer should feel comfortable in front of the camera and leave happy with their photographs, at a price they can afford.',
      'கேமரா முன் அனைவரும் இயல்பாக இருக்கவும், நியாயமான விலையில் மனநிறைவு தரும் படங்களைப் பெறவும் அவர் அக்கறை காட்டுகிறார்.'),
    visit: t('Visit Our Studio', 'எங்களைச் சந்திக்கவும்'),
    address: t(studio.address.streetAddress, '58, ஆர்.ஆர். தியேட்டர் சாலை'),
    directions: t('Get Directions', 'வழி காண்க'),
    back: t('Back to top', 'மேலே செல்ல'),
  }
}
