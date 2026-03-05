// ============================================================
// BREW Coffee — Data Layer
// ============================================================

export interface Product {
    id: string;
    name: string;
    origin: string;
    price: string;
    priceNum: number;
    category: 'espresso' | 'filter' | 'blend' | 'single-origin' | 'cold-brew';
    badge?: string;
    description: string;
    flavor: string[];
    image: string;
}

export interface Testimonial {
    name: string;
    location: string;
    avatar: string;
    rating: number;
    text: string;
}

export interface TeamMember {
    name: string;
    role: string;
    bio: string;
    image: string;
}

// ---- Products ----
export const products: Product[] = [
    {
        id: 'p1', name: 'Ethiopian Yirgacheffe', origin: 'Ethiopia, Gedeo Zone',
        price: '$24', priceNum: 24, category: 'single-origin', badge: 'Bestseller',
        description: 'Bright and floral with layers of bergamot, jasmine, and stone fruit. Light roast perfection.',
        flavor: ['Bergamot', 'Jasmine', 'Peach'],
        image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80',
    },
    {
        id: 'p2', name: 'Colombia Huila', origin: 'Colombia, Huila',
        price: '$22', priceNum: 22, category: 'single-origin',
        description: 'Classic Colombian cup with balanced caramel sweetness, red apple, and walnut finish.',
        flavor: ['Caramel', 'Red Apple', 'Walnut'],
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80',
    },
    {
        id: 'p3', name: 'Morning Ritual Blend', origin: 'Brazil & Guatemala',
        price: '$19', priceNum: 19, category: 'blend', badge: 'New',
        description: 'Our signature house blend: dark chocolate, brown sugar, and a smooth nutty finish. Perfect every morning.',
        flavor: ['Dark Chocolate', 'Brown Sugar', 'Hazelnut'],
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    },
    {
        id: 'p4', name: 'Dark Side Espresso', origin: 'Indonesia & Brazil',
        price: '$20', priceNum: 20, category: 'espresso', badge: 'Staff Pick',
        description: 'Bold, low-acid espresso with deep molasses sweetness and a velvety mouthfeel. Built for milk drinks.',
        flavor: ['Molasses', 'Dark Cacao', 'Cedar'],
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
    },
    {
        id: 'p5', name: 'Cold Brew Concentrate', origin: 'Brazil, Cerrado',
        price: '$18', priceNum: 18, category: 'cold-brew',
        description: 'Smooth, low-bitterness cold brew concentrate. Ready to dilute or enjoy straight over ice.',
        flavor: ['Milk Chocolate', 'Vanilla', 'Subtle Fruit'],
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    },
    {
        id: 'p6', name: 'Kenya AA Reserve', origin: 'Kenya, Nyeri County',
        price: '$28', priceNum: 28, category: 'single-origin', badge: 'Limited',
        description: 'Exceptional Kenyan AA with tomato-like brightness, blackcurrant jam, and grapefruit zest finish.',
        flavor: ['Blackcurrant', 'Tomato', 'Grapefruit'],
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80',
    },
    {
        id: 'p7', name: 'Sumatran Mandheling', origin: 'Indonesia, North Sumatra',
        price: '$21', priceNum: 21, category: 'filter',
        description: 'Earthy and full-bodied with cedar, dark fudge, and a long spiced finish beloved by filter lovers.',
        flavor: ['Cedar', 'Dark Fudge', 'Spice'],
        image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800&q=80',
    },
    {
        id: 'p8', name: 'Seasonal Sampler Box', origin: 'Various Origins',
        price: '$45', priceNum: 45, category: 'blend', badge: 'Gift',
        description: 'Curated collection of 4 rotating seasonal coffees. The perfect gift for any coffee lover.',
        flavor: ['Rotating', 'Seasonal', 'Curated'],
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80',
    },
];

// ---- Testimonials ----
export const testimonials: Testimonial[] = [
    {
        name: 'Sarah Chen', location: 'San Francisco, CA', rating: 5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        text: '"BREW has completely changed my morning ritual. The Ethiopian Yirgacheffe is like nothing I\'ve ever tasted — floral, bright, and impossibly complex. Shipping is fast and the packaging is beautiful."',
    },
    {
        name: 'Marco Bianchi', location: 'Milan, Italy', rating: 5,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
        text: '"As an Italian, I take espresso very seriously. BREW\'s Dark Side Espresso blend is exceptional — the crema is perfect and the flavor has real depth. Subscribing was the best decision I made this year."',
    },
    {
        name: 'Amara Osei', location: 'London, UK', rating: 5,
        avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80',
        text: '"I\'ve been a BREW subscriber for 8 months now. Every bag arrives fresh, the tasting notes are accurate, and the team clearly cares about where their coffee comes from. Truly a premium experience."',
    },
];

// ---- Team ----
export const team: TeamMember[] = [
    {
        name: 'James Alcott', role: 'Founder & Head Roaster',
        bio: 'Former barista champion with 12 years sourcing specialty coffee across Ethiopia, Colombia, and Indonesia.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    },
    {
        name: 'Priya Nair', role: 'Head of Sourcing',
        bio: 'Direct trade specialist who builds long-term relationships with farming families to deliver the finest lots.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
    },
    {
        name: 'Luca Ferretti', role: 'Lead Barista Trainer',
        bio: 'World Brewers Cup competitor obsessed with extraction science and helping every customer brew better at home.',
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80',
    },
];

// ---- Brand Values ----
export const values = [
    { icon: '🌱', title: 'Farm-Direct Sourcing', desc: 'We visit every farm we buy from, ensuring fair wages, sustainable practices, and the freshest possible beans.' },
    { icon: '🔥', title: 'Artisan Roasting', desc: 'Small-batch roasting using fluid-air technology to unlock the full flavor potential of each unique origin.' },
    { icon: '📦', title: 'Fresh to Your Door', desc: 'Roasted to order and shipped within 24 hours. Your coffee is always at peak flavor when it reaches you.' },
    { icon: '♻️', title: 'Zero-Waste Packaging', desc: 'All bags are compostable, boxes are recycled, and we offset 100% of our shipping emissions.' },
];

// ---- Strip features ----
export const stripFeatures = [
    { icon: '☕', text: 'Roasted to Order' },
    { icon: '✈️', text: 'Free Shipping Over $40' },
    { icon: '🌍', text: '12+ Origins' },
    { icon: '🏆', text: 'Award-Winning Roaster' },
    { icon: '🔄', text: 'Flexible Subscriptions' },
    { icon: '🌱', text: 'Sustainably Sourced' },
    { icon: '🎁', text: 'Gift Options Available' },
];

export const CATEGORIES = ['All', 'Single-Origin', 'Blend', 'Espresso', 'Filter', 'Cold-Brew'];
