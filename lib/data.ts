export type Language = "sq" | "en";

export type LocalizedText = { sq: string; en: string };

export type MenuItem = {
  id: string;
  category: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  featured?: boolean;
  vegetarian?: boolean;
  available?: boolean;
};

export const categories = [
  { id: "starters", label: { sq: "Paragjella", en: "Starters" } },
  { id: "mains", label: { sq: "Pjata kryesore", en: "Main dishes" } },
  { id: "grill", label: { sq: "Nga skara", en: "From the grill" } },
  { id: "desserts", label: { sq: "Ëmbëlsira", en: "Desserts" } },
  { id: "drinks", label: { sq: "Pije", en: "Drinks" } }
];

export const initialMenu: MenuItem[] = [
  {
    id: "burrata",
    category: "starters",
    name: { sq: "Burrata e shtëpisë", en: "House burrata" },
    description: { sq: "Domate të pjekura, borzilok, vaj ulliri dhe bukë artizanale.", en: "Roasted tomatoes, basil, olive oil and artisan bread." },
    price: 9.5,
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    vegetarian: true,
    available: true
  },
  {
    id: "mushroom",
    category: "starters",
    name: { sq: "Kërpudha në gjalpë", en: "Butter mushrooms" },
    description: { sq: "Kërpudha të egra, hudhër, majdanoz dhe krem parmixhani.", en: "Wild mushrooms, garlic, parsley and parmesan cream." },
    price: 7.5,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85",
    vegetarian: true,
    available: true
  },
  {
    id: "salmon",
    category: "mains",
    name: { sq: "Salmon i pjekur", en: "Roasted salmon" },
    description: { sq: "Pure patateje, perime sezonale dhe salcë limoni.", en: "Potato purée, seasonal vegetables and lemon sauce." },
    price: 18,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    available: true
  },
  {
    id: "pasta",
    category: "mains",
    name: { sq: "Pasta LUMÉ", en: "LUMÉ pasta" },
    description: { sq: "Tagliatelle, krem tartufi, kërpudha dhe parmixhan.", en: "Tagliatelle, truffle cream, mushrooms and parmesan." },
    price: 14,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    vegetarian: true,
    available: true
  },
  {
    id: "steak",
    category: "grill",
    name: { sq: "Biftek premium", en: "Premium steak" },
    description: { sq: "Mish viçi i maturuar, patate krokante dhe salcë piper i zi.", en: "Dry-aged beef, crispy potatoes and black pepper sauce." },
    price: 26,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    available: true
  },
  {
    id: "chicken",
    category: "grill",
    name: { sq: "Pulë me erëza", en: "Herb chicken" },
    description: { sq: "Fileto pule, perime të pjekura dhe salcë kosi me barishte.", en: "Chicken breast, roasted vegetables and herb yoghurt sauce." },
    price: 13,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1200&q=85",
    available: true
  },
  {
    id: "tiramisu",
    category: "desserts",
    name: { sq: "Tiramisu klasik", en: "Classic tiramisu" },
    description: { sq: "Mascarpone, espresso dhe kakao e zezë.", en: "Mascarpone, espresso and dark cocoa." },
    price: 6,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=85",
    featured: true,
    vegetarian: true,
    available: true
  },
  {
    id: "panna-cotta",
    category: "desserts",
    name: { sq: "Panna cotta me manaferra", en: "Berry panna cotta" },
    description: { sq: "Vanilje, fruta pylli dhe crumble bajamesh.", en: "Vanilla, forest berries and almond crumble." },
    price: 6.5,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=85",
    vegetarian: true,
    available: true
  },
  {
    id: "lemonade",
    category: "drinks",
    name: { sq: "Limonadë e shtëpisë", en: "House lemonade" },
    description: { sq: "Limon, mente, agrume dhe ujë mineral.", en: "Lemon, mint, citrus and sparkling water." },
    price: 3.5,
    image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?auto=format&fit=crop&w=1200&q=85",
    vegetarian: true,
    available: true
  },
  {
    id: "mocktail",
    category: "drinks",
    name: { sq: "LUMÉ Garden", en: "LUMÉ Garden" },
    description: { sq: "Mollë jeshile, borzilok, limetë dhe tonik.", en: "Green apple, basil, lime and tonic." },
    price: 5,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85",
    vegetarian: true,
    available: true
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1400&q=85"
];

export const reviews = [
  { name: "Arta K.", text: { sq: "Ambient i qetë, shërbim shumë i kujdesshëm dhe pjata që duken po aq bukur sa shijojnë.", en: "A calm atmosphere, thoughtful service and dishes that look as beautiful as they taste." }, rating: 5 },
  { name: "Leon M.", text: { sq: "Një vend elegant për darkë me familje ose për një mbrëmje speciale.", en: "An elegant place for family dinner or a special evening." }, rating: 5 },
  { name: "Mira H.", text: { sq: "Rezervimi ishte i lehtë dhe stafi na priti shumë mirë. Do të rikthehemi.", en: "Booking was easy and the team welcomed us warmly. We will return." }, rating: 5 }
];
