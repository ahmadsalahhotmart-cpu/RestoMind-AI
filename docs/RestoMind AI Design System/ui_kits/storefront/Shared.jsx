/* global React */
// RestoMind AI — Customer Ordering Storefront

function Icon({ name, size = 18, color, style }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const n = ref.current; if (!n) return;
    n.innerHTML = '<i data-lucide="' + name + '"></i>';
    if (window.lucide) window.lucide.createIcons();
    const svg = n.querySelector('svg');
    if (svg) { svg.setAttribute('width', size); svg.setAttribute('height', size); svg.style.width = size + 'px'; svg.style.height = size + 'px'; }
  }, [name, size]);
  return <span ref={ref} style={{ display: 'inline-flex', lineHeight: 0, color, flex: 'none', ...style }} />;
}

const CATS = [['Popular', 'flame'], ['Mains', 'utensils'], ['Salads', 'salad'], ['Drinks', 'cup-soda'], ['Desserts', 'cake'], ['Offers', 'badge-percent']];
const DISHES = [
  { id: 1, name: 'Green Linguine', desc: 'Basil pesto, parmesan, pine nuts', price: 27, cat: 'Mains', tag: 'Popular', g: ['#CFE9C2', '#86C56B'] },
  { id: 2, name: 'Sunrise Sirloin', desc: 'Grilled sirloin, egg, garden veg', price: 42, cat: 'Mains', tag: 'Chef\u2019s pick', g: ['#F4CFAE', '#E0915A'] },
  { id: 3, name: 'Curry Garlic Noodles', desc: 'Wok noodles, chili, scallion', price: 24, cat: 'Mains', tag: '', g: ['#F6E0AE', '#E3B24E'] },
  { id: 4, name: 'Fresh Basil Salad', desc: 'Greens, tomato, citrus dressing', price: 16, cat: 'Salads', tag: '', g: ['#D8EFC8', '#9AD17E'] },
  { id: 5, name: 'Salad with Berries', desc: 'Mixed leaves, berries, feta', price: 20, cat: 'Salads', tag: 'New', g: ['#F0D6E6', '#D080AE'] },
  { id: 6, name: 'Basil Lemonade', desc: 'Fresh lemon, basil, soda', price: 10, cat: 'Drinks', tag: '', g: ['#E9F2C4', '#BFD46A'] },
  { id: 7, name: 'Iced Matcha', desc: 'Ceremonial matcha, oat milk', price: 12, cat: 'Drinks', tag: 'Popular', g: ['#D6EBC8', '#8DC471'] },
  { id: 8, name: 'Mango Cheesecake', desc: 'Baked cheesecake, mango gel', price: 18, cat: 'Desserts', tag: '', g: ['#FBE6BC', '#F0BC58'] },
];
const money = n => 'SAR ' + n.toFixed(2);

function Thumb({ g, h, round = 16 }) {
  return <div style={{ height: h, borderRadius: round, background: `linear-gradient(140deg,${g[0]},${g[1]})`, display: 'grid', placeItems: 'center' }}><Icon name="utensils-crossed" size={h > 120 ? 30 : 22} color="rgba(255,255,255,.85)" /></div>;
}

Object.assign(window, { Icon, CATS, DISHES, money, Thumb });
