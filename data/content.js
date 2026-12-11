// All copy comes from docs/source-audit/03-content-inventory.md (source: 3monkeyslembongan.com).
// Nothing here is invented; unpriced items say "Ask us".
import sizes from './image-sizes.json';

export const img = (slug, alt) => {
  const [w, h] = sizes[slug] || [1200, 800];
  return { src: `/images/${slug}.webp`, w, h, alt };
};

export const brand = {
  name: '3 Monkeys Lembongan',
  address: 'Jl. Jungutbatu, Lembongan Island, Kec. Nusa Penida, Kabupaten Klungkung, Bali 80235',
  addressShort: 'Jl. Jungutbatu, Lembongan Island, Bali 80235',
  phone: '+62 812 2535 2717',
  phoneHref: 'tel:+6281225352717',
  whatsapp: '6281225352717',
  email: '3monkeyslembongan@gmail.com',
  instagram: 'https://www.instagram.com/3monkeyslembongan/',
  facebook: 'https://www.facebook.com/3monkeyslembonganofficial',
  map: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.272158611574!2d115.44967929999999!3d-8.6656466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd26df02dbb774d%3A0x75cd61df1d1019ef!2s3%20MONKEYS%20LEMBONGAN!5e0!3m2!1sen!2sau!4v1740015458252!5m2!1sen!2sau',
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#stay', label: 'Stay' },
  { href: '#beach-club', label: 'Beach Club' },
  { href: '#island-fit', label: 'Island Fit' },
  { href: '#surf', label: 'Surf & Island' },
  { href: '#contact', label: 'Contact' },
];

export const hero = {
  line: 'We’ve got something for everyone at Lembongan’s ultimate retreat!',
  slides: [
    { ...img('hero-courtyard-day', 'The 3 Monkeys courtyard by day, the pool and garden running down to the sea'), pos: '50% 38%' },
    { ...img('hero-pool-to-sea', 'Looking over the pool and lawn to the beach and the Lembongan sea'), pos: '50% 45%' },
    { ...img('hero-courtyard-night', 'The courtyard at night, festoon lights over the pool and red beanbags'), pos: '50% 50%' },
  ],
};

export const about = {
  heading: 'Find your flow at 3\u00a0Monkeys Lembongan',
  paras: [
    'We’re all about balance, where fitness meets fun and adventure blends with relaxation. Train hard in our outdoor gym, fuel up with fresh, delicious meals, or simply soak up the island vibes with a cocktail in hand.',
    'More than just a resort, we’re a community of like-minded travelers looking to move, unwind, and embrace the best of Nusa Lembongan.',
  ],
  discs: [
    { label: 'Beach Club', href: '#beach-club', color: 'peach', icon: 'cocktail' },
    { label: 'Stay', href: '#stay', color: 'lilac', icon: 'bed' },
    { label: 'Island Fit', href: '#island-fit', color: 'cream', icon: 'weights' },
    { label: 'Cross Fit', note: 'Coming soon', color: 'mint', icon: 'rope' },
  ],
  photo: img('about-courtyard', 'Palms and plumeria over the pool, with the sea beyond the lawn'),
};

export const reviews = {
  count: '87 Google reviews',
  items: [
    { name: 'Ben Nathan', date: '13 May 2025', text: 'I loved three monkeys… great facilities, best gym, sauna, swimming pool and on the beach, the staff are always friendly and helpful.' },
    { name: 'Sharlene Dows', date: '9 April 2025', text: 'The sunsets you’ll see whilst sitting on the huge rear deck with a glass of bubbly, are extraordinarily beautiful.' },
    { name: 'Anna Affolter', date: '21 April 2025', text: 'The complex (bar, pool, gym, lounge) is right by the sea… The rooms were very clean, inviting and warmly decorated.' },
    { name: 'Rodrigo Goyret', date: '5 April 2025', text: 'Amazing atmosphere, great gym, great food. So worth coming over.' },
    { name: 'Braam Raubenheimer', date: '18 May 2025', text: 'Friendly staff! Great location… Gym had all you needed to have a good workout. Will definitely stay there again!' },
    { name: 'Ash', date: '13 April 2025', text: 'It’s an amazing place with 5 stars service, will definitely be back, a huge thanks to Komang for giving his full service.' },
  ],
};

export const stay = {
  heading: 'From cozy studios to spacious villas',
  intro: 'Choose from our 12 studio apartments, perfect for solo travelers, couples, or friends. Every room has fan and air-conditioning, a bar fridge, tea and coffee making, hot water, a private ensuite and an outdoor terrace, with linen included.',
  cards: [
    {
      id: 'studios',
      name: 'The Studios',
      fact: '12 studio apartments',
      image: img('stay-studio', 'A made-up studio bed with towel swans and flowers'),
      body: 'Designed for comfort and convenience, our studios blend island charm with modern amenities. A cozy retreat after a day of exploring, training, or unwinding by the beach.',
      list: ['Fan and air-conditioning', 'Bar fridge, tea and coffee', 'Private ensuite, hot water', 'Outdoor terrace'],
      cta: 'Check availability',
      topic: 'Studio room',
      peek: img('room-4', 'A studio terrace door open to a bistro table'),
    },
    {
      id: 'lodge',
      name: 'Surf Lodge',
      fact: 'Private or twin shared rooms',
      image: img('stay-lodge', 'A surf lodge room with a double bed and blue towels'),
      rates: [
        { label: 'Private', price: 'Rp 1,200,000 / night' },
        { label: 'Twin shared', price: 'Rp 800,000 / night' },
      ],
      body: 'Queen or twin single rooms with AC, fan and hot water. Enjoy 15% off when you book more than 4 nights.',
      list: ['Yoga, meditation or breathing, 1 hr daily', 'Breakfast 6 to 12', 'One activity a day, boat ride included'],
      cta: 'Book a surf stay',
      topic: 'Surf lodge',
      peek: img('room-7', 'A twin room with rolled towels'),
    },
    {
      id: 'villa',
      name: 'The Villa',
      fact: 'Lower level coming soon',
      image: img('stay-villa', 'The villa living room with sofas and a staircase'),
      body: 'Exciting changes are on the way with our new villa. The lower level will soon be available for booking, a spacious and private setting ideal for groups.',
      list: ['Spacious and private', 'Ideal for groups'],
      cta: 'Register interest',
      topic: 'Villa',
      peek: img('about-beanbags', 'Friends on beanbags on the beachfront lawn at sunset'),
    },
  ],
};

export const beachClub = {
  heading: 'Enjoy our relaxing bar and healthy cafe.',
  text: 'Clean, healthy food made from fresh, natural ingredients, served right on the beach.',
  venues: [
    { name: 'Sunset Bar', hours: 'Open every day, 7:30am to late', text: 'Chill out at the beachfront and watch the sunset with Mt Agung in the background.' },
    { name: 'Beach Club Cafe', hours: 'Open every day, 7:30am to late', text: 'Breakfasts, bowls and laid-back bites by the pool.' },
    { name: '3 Monkeys Nightclub', hours: 'Every night until midnight', text: 'Come and join the party with DJ Gede.' },
  ],
  insets: [img('bc-breakfast', 'A breakfast plate with eggs, avocado and salad'), img('bc-watermelon', 'A watermelon cocktail by the beach')],
  week: [
    { day: 'Mon', full: 'Monday', title: 'Happy Hours', lines: ['2pm to 4pm', '2 for 1 frozen daiquiris'], photo: img('ev-cocktail', 'A layered cocktail on the bar') },
    { day: 'Tue', full: 'Tuesday', title: 'Taco Tuesday', lines: ['25% off tacos', 'Happy hours 2pm to 4pm, 2 for 1 frozen daiquiris', 'Pool party and DJ from 12pm'], photo: img('ev-pizza', 'Tacos and pizza on wooden boards') },
    { day: 'Wed', full: 'Wednesday', title: 'Happy Hours', lines: ['2pm to 4pm', '2 for 1 frozen daiquiris'], photo: img('ev-cocktail', 'A layered cocktail on the bar') },
    { day: 'Thu', full: 'Thursday', title: 'Pizza and Pasta Night', lines: ['25% off pizzas and tacos', 'Happy hours 2pm to 4pm, 2 for 1 frozen daiquiris'], photo: img('ev-pizza', 'Tacos and pizza on wooden boards') },
    { day: 'Fri', full: 'Friday', title: 'Pool Party', lines: ['DJ from 12pm', '2 for 1 frozen cocktails'], photo: img('ev-pool-party', 'The pool and lawn lit up at night') },
    { day: 'Sat', full: 'Saturday', title: 'Live Music', lines: ['6pm until 9pm, featuring local artist Thabu', 'Happy hours 2pm to 4pm, 2 for 1 frozen daiquiris'], photo: img('ev-live-music', 'A crowd under blue lights at the bar') },
    { day: 'Sun', full: 'Sunday', title: 'Sunset Chill & Pool Party', lines: ['From 4pm, to the sweet sounds of Café del Mar', '2 for 1 frozen cocktails 4pm to 6pm'], photo: img('ev-sunset', 'Sunset over the sea from the bar deck') },
  ],
};

export const islandFit = {
  heading: 'Elevate your stay: fitness meets island life',
  text: 'Our outdoor, undercover gym is fully equipped with top-tier machines, free weights and functional training gear, with the sea breeze as your backdrop.',
  items: [
    { id: 'gym', name: 'Rooftop Gym', detail: 'Open every day, 6:30am to 9:30pm.', images: [img('fit-gym', 'The rooftop gym with machines on green turf')] },
    { id: 'pilates', name: 'Pilates', detail: 'Regular Pilates classes on the rooftop. Enquire with reception.', images: [img('fit-pilates', 'A Pilates class on mats on the rooftop')] },
    { id: 'hiit', name: 'Sunset HIIT class', detail: 'Mondays and Thursdays, 5pm. 150K. The next level workout.', images: [img('fit-hiit', 'The Island Fit gym banner on the rooftop above the sea')] },
    { id: 'recovery', name: 'Recovery', detail: 'Sauna and ice bath session, 30 min, Rp 300,000. Then the hot tub.', images: [img('fit-sauna', 'Guests in the sauna with a sea view'), img('fit-hottub', 'Guests relaxing in the hot tub')] },
    { id: 'crossfit', name: 'Cross Fit', detail: 'The Cross Fit gym is coming soon.', images: [img('fit-crossfit', 'Battle ropes on the turf in the training area')] },
  ],
};

export const surf = {
  heading: 'Surf, explore, arrive',
  camp: {
    text: 'Escape to the tropical paradise of Lembongan Island for the ultimate surf retreat. Crystal-clear waters and world-class breaks, with instructors who tailor every session to beginners as well as the experienced.',
    daily: [
      'Yoga, meditation or breathing session, 1 hr',
      'Breakfast 6 to 12, with free-flow tea, coffee and water',
      'A surf session or lesson, paddleboard, fishing or snorkeling (weather depending), boat ride included',
      'One activity included per person',
    ],
    guiding: 'Personal surf teaching and guiding, Rp 300,000 per day',
  },
  activities: [
    { name: 'Personal surf teaching and guiding', price: 'Rp 300,000 / day' },
    { name: 'Ice bath and sauna session, 30 min', price: 'Rp 300,000' },
    { name: 'Motorbike hire', price: 'Rp 100,000 / day' },
    { name: 'Push-bike hire', price: 'Rp 40,000 / day' },
    { name: 'Massages', price: null },
    { name: 'Scuba diving', price: null },
    { name: 'Snorkeling', price: null },
    { name: 'Island tour', price: null },
    { name: 'Sport fishing', price: null },
  ],
  route: [
    { title: 'Hotel pick-up', text: 'Kuta, Legian or Seminyak' },
    { title: 'Sanur harbour', text: 'Check-in, board at the floating jetty' },
    { title: '45 min ferry', text: 'Across to Nusa Lembongan' },
    { title: 'Bemo to 3 Monkeys', text: 'Your welcome drink awaits' },
  ],
  routeNote: 'About Rp 500,000 for a hotel pick-up, return adult ferry ticket and drop-off. Prices vary with your pick-up area.',
  video: { src: '/media/surf-loop.mp4', poster: '/media/surf-poster.webp' },
  boat: img('surf-boat', 'A wave breaking behind a Lembongan surf boat'),
};

export const faqs = [
  { q: 'Where are you located?', a: 'In the centre of the vibrant Jungutbatu area on the island of Nusa Lembongan, a 45 min ferry ride from Sanur.' },
  { q: 'How do I get there?', a: 'The closest international airport is Ngurah Rai in Denpasar, Bali. From Bali there is a 45 min ferry from Sanur harbour, and we’re happy to book your transfer.' },
  { q: 'What facilities are available onsite?', a: 'Take a dip in one of our swimming pools, enjoy cocktails and sunset views at our bar and cafe, or challenge friends to a game on our pool tables.' },
  { q: 'Can you organize tours for me?', a: 'We’ll happily help organize activities, and there are plenty to enjoy on the island. See Surf & Island for examples.' },
  { q: 'What facilities are in the room?', a: 'Fan and air-conditioning, a bar fridge, tea and coffee making, hot water, a private ensuite and an outdoor terrace. Linen is included.' },
];

export const topics = [
  'Studio room', 'Surf lodge', 'Villa', 'Surf camp', 'Island Fit', 'Activities', 'Transfer', 'Packages', 'Table & events', 'Other',
];

const r = (n, alt) => img(n, alt);
export const galleries = {
  stay: [
    stay.cards[0].image, r('room-1', 'Studio bed with cushions and towels'), r('room-2', 'Concrete vanity and basin'), r('room-3', 'Bed with a woven tray of towels'),
    r('room-4', 'Terrace doors with a bistro table'), r('room-5', 'Room terrace with chairs'), r('room-6', 'Bathroom with shower'),
    r('room-7', 'Twin room with towels'), r('room-8', 'Marble basin with flowers'), r('room-9', 'Studio with rattan bedheads'),
    r('room-10', 'Towel swans on a bed'), r('room-11', 'Bedroom with a patterned throw'), r('room-12', 'Room with a mirror and wardrobe'),
    r('room-13', 'Bright studio with a mirror'), r('room-14', 'Room seen through open doors'), r('room-15', 'Studio terrace doors and garden'),
    stay.cards[1].image, stay.cards[2].image,
  ],
  beach: [
    r('bc-bar-night', 'The bar lit up at night'), r('club-9', 'Guests on beanbags at sunset'), r('club-10', 'Sunset tables on the deck'),
    r('ev-sunset', 'Sunset from the bar deck'), r('club-11', 'Umbrella tables on the beach lawn'), r('club-12', 'The garden at dusk'),
    r('club-13', 'The deck after sunset'), r('club-14', 'A party night at the bar'), r('club-15', 'Poolside with the bar behind'),
    r('ev-live-music', 'A crowd under blue lights'), r('club-1', 'The pool with yin-yang tiles'), r('club-3', 'Tables by the pool'),
    r('club-4', 'Diners in the courtyard at dusk'), r('club-5', 'The courtyard pool at night'), r('ev-pool-party', 'The pool party lights'),
    r('club-16', 'The pool from above'), r('bar-1', 'The beach bar lit up at night'), r('bar-2', 'The beach club cafe'), r('bar-3', 'Coconuts lined up on the bar'),
    r('food-1', 'Burger and fries'), r('food-2', 'Breakfast bowls'), r('food-3', 'Grazing board with dips'), r('food-4', 'Eggs with salad'),
    r('bc-breakfast', 'A breakfast plate'), r('food-5', 'Sandwich on the lawn by the beach'), r('club-2', 'Charcoal tacos'), r('ev-pizza', 'Pizza and tacos'),
    r('club-6', 'Crepes on the sand'), r('club-7', 'Crepes held up to the camera'), r('club-8', 'A coconut bowl on the sand'),
    r('drink-1', 'A pineapple cocktail'), r('drink-2', 'An orange cocktail'), r('bc-watermelon', 'A watermelon cocktail'), r('ev-cocktail', 'A layered cocktail'),
  ],
  fit: [
    r('fit-gym', 'The rooftop gym'), r('fit-pilates', 'Pilates on the rooftop'), r('fit-hiit', 'The Island Fit banner over the sea'),
    r('fit-sauna', 'Guests in the sauna'), r('fit-hottub', 'Guests in the hot tub'), r('fit-crossfit', 'Battle ropes on the turf'),
    r('gym-1', 'Squat racks and benches'), r('gym-2', 'Bikes facing the sea'), r('gym-3', 'Cardio machines'), r('gym-4', 'Cable machines'),
    r('gym-5', 'Rig and medicine balls'), r('gym-6', 'The covered gym deck'), r('gym-7', 'Dumbbell rack'), r('gym-8', 'Kettlebells on turf'),
    r('gym-9', 'Plate-loaded machines'), r('gym-10', 'Rowing machines'), r('gym-11', 'The full gym floor'), r('gym-12', 'The sauna with a sea window'),
    r('gym-13', 'Mat class on the rooftop'), r('gym-14', 'Core work on the rooftop'),
  ],
};
galleries.all = [...hero.slides, about.photo, ...galleries.stay.slice(0, 8), ...galleries.beach.slice(0, 14), ...galleries.fit.slice(0, 10)];
