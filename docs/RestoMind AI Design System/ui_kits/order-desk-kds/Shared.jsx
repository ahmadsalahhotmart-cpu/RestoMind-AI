/* global React */
// RestoMind AI — Order Desk & KDS · shared primitives + data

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

const CATS = ['All menu', 'Promotions', 'Main courses', 'Salads', 'Beverages', 'Desserts'];

// food-tone placeholder gradients (no stock photos available — see README)
const MENU = [
  { id: 1, name: 'Green Linguine', cat: 'Main courses', price: 27.00, avail: 18, g: ['#D9F0D2', '#9BD68B'], promo: false },
  { id: 2, name: 'Sunrise Sirloin', cat: 'Main courses', price: 42.00, avail: 9, g: ['#F6D9C2', '#E8A06B'], promo: false },
  { id: 3, name: 'Curry Garlic Noodles', cat: 'Main courses', price: 23.62, avail: 14, g: ['#F7E2B8', '#E6B95C'], promo: true },
  { id: 4, name: 'Fresh Basil Salad', cat: 'Salads', price: 15.70, avail: 22, g: ['#E3F2D6', '#A8D98C'], promo: false },
  { id: 5, name: 'Salad with Berries', cat: 'Salads', price: 20.00, avail: 16, g: ['#F3DCE8', '#D88FB6'], promo: false },
  { id: 6, name: 'Lumpiang Sariwa', cat: 'Main courses', price: 18.40, avail: 11, g: ['#EDE3CC', '#CBB07A'], promo: false },
  { id: 7, name: 'Sparkling Water', cat: 'Beverages', price: 7.15, avail: 60, g: ['#D7ECF5', '#8CC6DD'], promo: false },
  { id: 8, name: 'Iced Matcha', cat: 'Beverages', price: 12.00, avail: 30, g: ['#DCEFD2', '#92C97E'], promo: true },
  { id: 9, name: 'Basil Lemonade', cat: 'Beverages', price: 9.50, avail: 40, g: ['#EAF3CE', '#C2D87C'], promo: false },
  { id: 10, name: 'Pistachio Cake', cat: 'Desserts', price: 16.00, avail: 8, g: ['#E6EFCB', '#B6CC78'], promo: false },
  { id: 11, name: 'Mango Cheesecake', cat: 'Desserts', price: 17.50, avail: 7, g: ['#FBE9C2', '#F0C45E'], promo: false },
  { id: 12, name: 'Affogato', cat: 'Desserts', price: 14.00, avail: 20, g: ['#E5D7C7', '#B79A7C'], promo: false },
];

const money = n => 'SAR ' + n.toFixed(2);

function Thumb({ g, h = 96, label, round = 14 }) {
  return (
    <div style={{ height: h, borderRadius: round, background: `linear-gradient(135deg, ${g[0]}, ${g[1]})`, display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <Icon name="utensils-crossed" size={h > 80 ? 26 : 20} color="rgba(255,255,255,.85)" />
    </div>
  );
}

Object.assign(window, { Icon, CATS, MENU, money, Thumb });
