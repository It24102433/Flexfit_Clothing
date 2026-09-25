// Curated catalog and styling intelligence for the Virtual Mix & Match Studio

export const DEFAULT_GARMENTS = [
    // --- TOPS ---
    {
        _id: 'top-1',
        name: 'Cotton Oversized Tee',
        category: 'Tops',
        price: 2500,
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop&q=80',
        colors: ['White', 'Black', 'Beige'],
        colorHexes: { White: '#f8fafc', Black: '#1e293b', Beige: '#f5f5dc' },
        sizes: [
            { size: 'XS', stock: 10 },
            { size: 'S', stock: 15 },
            { size: 'M', stock: 20 },
            { size: 'L', stock: 18 },
            { size: 'XL', stock: 12 },
        ],
        defaultZone: 'tops',
        styleTags: ['Casual', 'Streetwear', 'Minimalist'],
        harmonyTags: ['denim', 'neutral', 'monochrome', 'street'],
        silhouettePos: { x: 50, y: 32, scale: 1.0, zIndex: 20 },
        description: 'Ultra-breathable 240 GSM organic cotton heavyweight boxy tee.',
    },
    {
        _id: 'top-2',
        name: 'Linen Summer Resort Shirt',
        category: 'Tops',
        price: 3200,
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=80',
        colors: ['Beige', 'White', 'Sage'],
        colorHexes: { Beige: '#eedc82', White: '#ffffff', Sage: '#9caf88' },
        sizes: [
            { size: 'S', stock: 8 },
            { size: 'M', stock: 14 },
            { size: 'L', stock: 10 },
            { size: 'XL', stock: 6 },
        ],
        defaultZone: 'tops',
        styleTags: ['Resort', 'Casual', 'Smart Casual'],
        harmonyTags: ['earthy', 'linen', 'summer', 'clean'],
        silhouettePos: { x: 50, y: 32, scale: 1.02, zIndex: 20 },
        description: 'Pure European flax linen relaxed camp-collar vacation shirt.',
    },
    {
        _id: 'top-3',
        name: 'Ribbed Knit Minimalist Top',
        category: 'Tops',
        price: 2900,
        images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&auto=format&fit=crop&q=80',
        colors: ['Cream', 'Black', 'Taupe'],
        colorHexes: { Cream: '#fffdd0', Black: '#0f172a', Taupe: '#483c32' },
        sizes: [
            { size: 'XS', stock: 6 },
            { size: 'S', stock: 12 },
            { size: 'M', stock: 16 },
            { size: 'L', stock: 8 },
        ],
        defaultZone: 'tops',
        styleTags: ['Minimalist', 'Chic', 'Evening'],
        harmonyTags: ['knit', 'neutral', 'chic', 'tailored'],
        silhouettePos: { x: 50, y: 32, scale: 0.95, zIndex: 20 },
        description: 'Fine-gauge ribbed knit with subtle stretch and sweetheart neckline.',
    },

    // --- BOTTOMS ---
    {
        _id: 'bottom-1',
        name: 'Slim Fit Tailored Chinos',
        category: 'Bottoms',
        price: 4200,
        images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&auto=format&fit=crop&q=80',
        colors: ['Beige', 'Black', 'Navy'],
        colorHexes: { Beige: '#d2b48c', Black: '#111827', Navy: '#1e3a8a' },
        sizes: [
            { size: 'S', stock: 10 },
            { size: 'M', stock: 15 },
            { size: 'L', stock: 12 },
            { size: 'XL', stock: 8 },
        ],
        defaultZone: 'bottoms',
        styleTags: ['Smart Casual', 'Formal', 'Everyday'],
        harmonyTags: ['tailored', 'clean', 'earthy', 'classic'],
        silhouettePos: { x: 50, y: 58, scale: 1.0, zIndex: 15 },
        description: 'Stretch-cotton twill chinos with clean front pleats and tapered ankles.',
    },
    {
        _id: 'bottom-2',
        name: 'Pleated High-Waist Midi Skirt',
        category: 'Bottoms',
        price: 4500,
        images: ['https://images.unsplash.com/photo-1583496661160-fb5886a13d44?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1583496661160-fb5886a13d44?w=700&auto=format&fit=crop&q=80',
        colors: ['Emerald Green', 'Black', 'Dusty Rose'],
        colorHexes: { 'Emerald Green': '#047857', Black: '#111827', 'Dusty Rose': '#d88198' },
        sizes: [
            { size: 'XS', stock: 6 },
            { size: 'S', stock: 14 },
            { size: 'M', stock: 10 },
            { size: 'L', stock: 7 },
        ],
        defaultZone: 'bottoms',
        styleTags: ['Elegant', 'Chic', 'Feminine'],
        harmonyTags: ['pleated', 'flowing', 'statement', 'chic'],
        silhouettePos: { x: 50, y: 58, scale: 1.02, zIndex: 15 },
        description: 'Flowing accordion pleats with a comfortable elasticated satin waistband.',
    },
    {
        _id: 'bottom-3',
        name: 'Wide-Leg Relaxed Trousers',
        category: 'Bottoms',
        price: 4800,
        images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700&auto=format&fit=crop&q=80',
        colors: ['Sand Beige', 'Slate Blue', 'Charcoal'],
        colorHexes: { 'Sand Beige': '#e6cca0', 'Slate Blue': '#64748b', Charcoal: '#334155' },
        sizes: [
            { size: 'S', stock: 12 },
            { size: 'M', stock: 18 },
            { size: 'L', stock: 15 },
            { size: 'XL', stock: 6 },
        ],
        defaultZone: 'bottoms',
        styleTags: ['Contemporary', 'Minimalist', 'Workwear'],
        harmonyTags: ['tailored', 'neutral', 'monochrome', 'chic'],
        silhouettePos: { x: 50, y: 58, scale: 1.05, zIndex: 15 },
        description: 'High-rise wide leg trousers with fluid drape and belt loops.',
    },
    {
        _id: 'bottom-4',
        name: 'Classic Vintage Wash Jeans',
        category: 'Bottoms',
        price: 5200,
        images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=80',
        colors: ['Vintage Blue', 'Washed Black'],
        colorHexes: { 'Vintage Blue': '#3b82f6', 'Washed Black': '#27272a' },
        sizes: [
            { size: 'XS', stock: 5 },
            { size: 'S', stock: 15 },
            { size: 'M', stock: 20 },
            { size: 'L', stock: 12 },
            { size: 'XL', stock: 8 },
        ],
        defaultZone: 'bottoms',
        styleTags: ['Casual', 'Streetwear', 'Denim'],
        harmonyTags: ['denim', 'street', 'casual', 'versatile'],
        silhouettePos: { x: 50, y: 58, scale: 1.0, zIndex: 15 },
        description: '100% rigid organic cotton denim with subtle vintage whiskering.',
    },

    // --- DRESSES ---
    {
        _id: 'dress-1',
        name: 'Floral Botanical Midi Dress',
        category: 'Dresses',
        price: 5500,
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&auto=format&fit=crop&q=80',
        colors: ['Soft Pink Floral', 'Ivory White'],
        colorHexes: { 'Soft Pink Floral': '#f472b6', 'Ivory White': '#fef3c7' },
        sizes: [
            { size: 'XS', stock: 4 },
            { size: 'S', stock: 9 },
            { size: 'M', stock: 11 },
            { size: 'L', stock: 6 },
        ],
        defaultZone: 'dresses',
        styleTags: ['Romantic', 'Summer', 'Party'],
        harmonyTags: ['floral', 'feminine', 'summer', 'cardigan'],
        silhouettePos: { x: 50, y: 44, scale: 1.08, zIndex: 18 },
        description: 'Delicate chiffon dress with ruffled tier hem and sweetheart neckline.',
    },
    {
        _id: 'dress-2',
        name: 'Satin Slip Evening Dress',
        category: 'Dresses',
        price: 6400,
        images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=700&auto=format&fit=crop&q=80',
        colors: ['Champagne', 'Midnight Black', 'Emerald'],
        colorHexes: { Champagne: '#f7e7ce', 'Midnight Black': '#09090b', Emerald: '#065f46' },
        sizes: [
            { size: 'XS', stock: 7 },
            { size: 'S', stock: 10 },
            { size: 'M', stock: 12 },
            { size: 'L', stock: 5 },
        ],
        defaultZone: 'dresses',
        styleTags: ['Evening', 'Cocktail', 'Glamour'],
        harmonyTags: ['satin', 'glam', 'chic', 'statement'],
        silhouettePos: { x: 50, y: 44, scale: 1.05, zIndex: 18 },
        description: 'Bias-cut heavyweight mulberry silk satin with adjustable spaghetti straps.',
    },

    // --- OUTERWEAR ---
    {
        _id: 'outer-1',
        name: 'Vintage Trucker Denim Jacket',
        category: 'Outerwear',
        price: 8900,
        images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=700&auto=format&fit=crop&q=80',
        colors: ['Vintage Blue', 'Faded Black'],
        colorHexes: { 'Vintage Blue': '#2563eb', 'Faded Black': '#1f2937' },
        sizes: [
            { size: 'S', stock: 9 },
            { size: 'M', stock: 16 },
            { size: 'L', stock: 14 },
            { size: 'XL', stock: 8 },
        ],
        defaultZone: 'outerwear',
        styleTags: ['Streetwear', 'Casual', 'Layering'],
        harmonyTags: ['denim', 'street', 'tee', 'chinos'],
        silhouettePos: { x: 50, y: 34, scale: 1.12, zIndex: 25 },
        description: 'Heavyweight heritage denim jacket with distressed trims and metal shank buttons.',
    },
    {
        _id: 'outer-2',
        name: 'Chunky Knit Buttoned Cardigan',
        category: 'Outerwear',
        price: 6500,
        images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&auto=format&fit=crop&q=80',
        colors: ['Oatmeal Beige', 'Blush Pink', 'Mocha'],
        colorHexes: { 'Oatmeal Beige': '#e7d8c9', 'Blush Pink': '#fbcfe8', Mocha: '#594a42' },
        sizes: [
            { size: 'S', stock: 7 },
            { size: 'M', stock: 12 },
            { size: 'L', stock: 10 },
        ],
        defaultZone: 'outerwear',
        styleTags: ['Cozy', 'Autumn', 'Chic'],
        harmonyTags: ['knit', 'earthy', 'soft', 'floral'],
        silhouettePos: { x: 50, y: 35, scale: 1.1, zIndex: 25 },
        description: 'Plush alpaca wool blend cardigan with tortoiseshell buttons and dropped shoulders.',
    },
    {
        _id: 'outer-3',
        name: 'Oversized City Trench Coat',
        category: 'Outerwear',
        price: 11500,
        images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&auto=format&fit=crop&q=80',
        colors: ['Khaki Tan', 'Midnight Navy'],
        colorHexes: { 'Khaki Tan': '#c2b280', 'Midnight Navy': '#0f172a' },
        sizes: [
            { size: 'S', stock: 5 },
            { size: 'M', stock: 8 },
            { size: 'L', stock: 7 },
        ],
        defaultZone: 'outerwear',
        styleTags: ['Executive', 'Timeless', 'Minimalist'],
        harmonyTags: ['tailored', 'neutral', 'monochrome', 'chic'],
        silhouettePos: { x: 50, y: 46, scale: 1.25, zIndex: 26 },
        description: 'Double-breasted gabardine storm trench with belted waist and storm flap.',
    },

    // --- FOOTWEAR ---
    {
        _id: 'foot-1',
        name: 'Genuine Leather Ankle Boots',
        category: 'Footwear',
        price: 12000,
        images: ['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=700&auto=format&fit=crop&q=80',
        colors: ['Obsidian Black', 'Cognac Brown'],
        colorHexes: { 'Obsidian Black': '#0f0f10', 'Cognac Brown': '#8b4513' },
        sizes: [
            { size: 'S', stock: 4 }, // maps to shoe sizes
            { size: 'M', stock: 8 },
            { size: 'L', stock: 6 },
            { size: 'XL', stock: 3 },
        ],
        defaultZone: 'footwear',
        styleTags: ['Classic', 'Edgy', 'Autumn'],
        harmonyTags: ['leather', 'boots', 'black', 'statement'],
        silhouettePos: { x: 50, y: 88, scale: 0.95, zIndex: 12 },
        description: 'Handcrafted full-grain calfskin Chelsea boots with Goodyear welted rubber soles.',
    },
    {
        _id: 'foot-2',
        name: 'Urban Canvas Low Sneakers',
        category: 'Footwear',
        price: 5800,
        images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&auto=format&fit=crop&q=80',
        colors: ['Optic White', 'Jet Black', 'Crimson Red'],
        colorHexes: { 'Optic White': '#ffffff', 'Jet Black': '#171717', 'Crimson Red': '#dc2626' },
        sizes: [
            { size: 'S', stock: 10 },
            { size: 'M', stock: 18 },
            { size: 'L', stock: 15 },
            { size: 'XL', stock: 9 },
        ],
        defaultZone: 'footwear',
        styleTags: ['Casual', 'Streetwear', 'Sporty'],
        harmonyTags: ['sneakers', 'street', 'casual', 'white'],
        silhouettePos: { x: 50, y: 88, scale: 0.95, zIndex: 12 },
        description: 'Timeless vulcanized canvas sneakers with cushioned arch support memory foam.',
    },
    {
        _id: 'foot-3',
        name: 'Heritage Leather Loafers',
        category: 'Footwear',
        price: 8500,
        images: ['https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=700&auto=format&fit=crop&q=80',
        colors: ['Dark Burgundy', 'Espresso Brown'],
        colorHexes: { 'Dark Burgundy': '#4a0404', 'Espresso Brown': '#3d2b1f' },
        sizes: [
            { size: 'S', stock: 5 },
            { size: 'M', stock: 9 },
            { size: 'L', stock: 7 },
        ],
        defaultZone: 'footwear',
        styleTags: ['Smart Casual', 'Preppy', 'Business'],
        harmonyTags: ['tailored', 'leather', 'smart', 'chinos'],
        silhouettePos: { x: 50, y: 88, scale: 0.92, zIndex: 12 },
        description: 'Polished calfskin penny loafers with cushioned insoles and stacked wooden heel.',
    },

    // --- ACCESSORIES ---
    {
        _id: 'acc-1',
        name: 'Printed Silk Twill Scarf',
        category: 'Accessories',
        price: 1800,
        images: ['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=700&auto=format&fit=crop&q=80',
        colors: ['Rouge Red', 'Champagne Gold', 'Royal Blue'],
        colorHexes: { 'Rouge Red': '#b91c1c', 'Champagne Gold': '#d97706', 'Royal Blue': '#1d4ed8' },
        sizes: [{ size: 'M', stock: 30 }],
        defaultZone: 'accessories',
        styleTags: ['Parisian', 'Elegant', 'Chic'],
        harmonyTags: ['silk', 'statement', 'pop-color', 'french'],
        silhouettePos: { x: 50, y: 18, scale: 0.85, zIndex: 30 },
        description: '100% natural silk twill neckerchief with hand-rolled edges.',
    },
    {
        _id: 'acc-2',
        name: 'Structured Leather Crossbody Bag',
        category: 'Accessories',
        price: 7200,
        images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&auto=format&fit=crop&q=80',
        colors: ['Cognac Tan', 'Pitch Black', 'Forest Green'],
        colorHexes: { 'Cognac Tan': '#a0522d', 'Pitch Black': '#18181b', 'Forest Green': '#14532d' },
        sizes: [{ size: 'M', stock: 15 }],
        defaultZone: 'bag',
        styleTags: ['Everyday', 'Contemporary', 'Luxury'],
        harmonyTags: ['bag', 'leather', 'everyday', 'neutral'],
        silhouettePos: { x: 26, y: 52, scale: 0.88, zIndex: 28 },
        description: 'Smooth nappa leather crossbody with gold-tone hardware and accordion compartments.',
    },
    {
        _id: 'acc-3',
        name: 'Sculptural Statement Drop Earrings',
        category: 'Accessories',
        price: 1200,
        images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&auto=format&fit=crop&q=80',
        colors: ['Gold Plated', 'Silver Chrome'],
        colorHexes: { 'Gold Plated': '#eab308', 'Silver Chrome': '#94a3b8' },
        sizes: [{ size: 'M', stock: 40 }],
        defaultZone: 'accessories',
        styleTags: ['Glamour', 'Statement', 'Jewelry'],
        harmonyTags: ['gold', 'statement', 'earrings', 'chic'],
        silhouettePos: { x: 42, y: 14, scale: 0.75, zIndex: 32 },
        description: '18k gold-plated hammered molten metal drop earrings with hypoallergenic titanium posts.',
    },
    {
        _id: 'acc-4',
        name: 'Retro Tortoiseshell Sunglasses',
        category: 'Accessories',
        price: 2400,
        images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&auto=format&fit=crop&q=80'],
        cutout: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&auto=format&fit=crop&q=80',
        colors: ['Tortoiseshell', 'Glossy Black'],
        colorHexes: { Tortoiseshell: '#78350f', 'Glossy Black': '#0f172a' },
        sizes: [{ size: 'M', stock: 25 }],
        defaultZone: 'accessories',
        styleTags: ['Summer', 'Retro', 'Cool'],
        harmonyTags: ['sunglasses', 'summer', 'street', 'retro'],
        silhouettePos: { x: 50, y: 12, scale: 0.7, zIndex: 35 },
        description: 'UV400 polarized retro square frame sunglasses with bevelled temple accents.',
    },
];

// Curated outfit presets that shoppers can load with 1 click
export const CURATED_PRESETS = [
    {
        id: 'preset-urban-streetwear',
        name: 'Urban Streetwear Chic',
        description: 'Effortlessly cool streetwear layered with raw denim, boxy tee, and canvas sneakers.',
        vibe: 'Streetwear',
        garmentIds: ['top-1', 'outer-1', 'bottom-4', 'foot-2', 'acc-4'],
        harmonyScore: 97,
    },
    {
        id: 'preset-summer-bliss',
        name: 'Summer Romance',
        description: 'Breezy botanical midi dress layered under cozy knit cardigan with silk neckerchief.',
        vibe: 'Romantic Summer',
        garmentIds: ['dress-1', 'outer-2', 'foot-2', 'acc-1', 'acc-3'],
        harmonyScore: 96,
    },
    {
        id: 'preset-smart-minimalist',
        name: 'Smart Minimalist Loft',
        description: 'Tailored European linen shirt paired with wide-leg trousers and heritage leather loafers.',
        vibe: 'Smart Casual',
        garmentIds: ['top-2', 'bottom-3', 'foot-3', 'acc-2'],
        harmonyScore: 98,
    },
    {
        id: 'preset-downtown-evening',
        name: 'Downtown Night Out',
        description: 'Sculpted ribbed knit top tucked into pleated emerald skirt with genuine leather boots.',
        vibe: 'Evening Chic',
        garmentIds: ['top-3', 'bottom-2', 'foot-1', 'acc-3', 'acc-2'],
        harmonyScore: 95,
    },
];

// Helper: Compute styling harmony score and fashion advice
export const analyzeOutfitHarmony = (canvasGarments = []) => {
    if (!canvasGarments.length) {
        return {
            score: 0,
            status: 'Empty Canvas',
            grade: 'Start Styling',
            advice: 'Drag garments from your wardrobe to begin building your outfit.',
            colors: [],
            missingEssentials: ['Top or Dress', 'Bottom (if top)', 'Footwear'],
            pairSuggestions: ['top-1', 'bottom-1', 'outer-1', 'foot-2'],
        };
    }

    const categories = new Set(canvasGarments.map((g) => g.category));
    const hasTop = categories.has('Tops');
    const hasBottom = categories.has('Bottoms');
    const hasDress = categories.has('Dresses');
    const hasFootwear = categories.has('Footwear');
    const hasOuterwear = categories.has('Outerwear');
    const hasAccessory = categories.has('Accessories');

    let baseScore = 60;
    const missing = [];

    // Core clothing completeness
    if (hasDress) {
        baseScore += 20; // Dress covers top + bottom!
    } else {
        if (hasTop && hasBottom) baseScore += 20;
        else if (hasTop) {
            missing.push('Bottoms (pants, skirt, or jeans)');
        } else if (hasBottom) {
            missing.push('Tops (shirt, t-shirt, or knitwear)');
        } else {
            missing.push('Top or Dress');
        }
    }

    // Footwear check
    if (hasFootwear) baseScore += 10;
    else missing.push('Footwear (boots, sneakers, or loafers)');

    // Layering / Accessories bonuses
    if (hasOuterwear) baseScore += 5;
    if (hasAccessory) baseScore += 5;

    // Cap score at 100
    const finalScore = Math.min(99, Math.max(50, baseScore));

    // Determine advice & status
    let status = 'Good Foundation';
    let grade = 'Styling In Progress';
    let advice = 'You have a solid base! Add complementary footwear or accessories to complete the look.';

    if (finalScore >= 95) {
        status = 'Flawless Ensemble';
        grade = 'Stylist Approved ✨';
        advice = 'Remarkable balance of silhouette, textures, and color coordination!';
    } else if (finalScore >= 85) {
        status = 'Great Balance';
        grade = 'Well Coordinated';
        advice = 'Strong cohesive outfit. Add a statement accessory or outer layer for extra depth.';
    } else if (missing.length > 0) {
        advice = `Consider adding: ${missing[0]} to finalize this look.`;
    }

    // Extract active color palette
    const activeColors = canvasGarments.map((g) => {
        const selectedColor = g.selectedColor || g.colors?.[0] || 'Default';
        const hex = g.colorHexes?.[selectedColor] || '#cbd5e1';
        return { name: selectedColor, hex, garment: g.name };
    });

    // Determine smart complementary suggestions
    const currentIds = new Set(canvasGarments.map((g) => g._id));
    const complementary = DEFAULT_GARMENTS.filter((g) => {
        if (currentIds.has(g._id)) return false;
        if (!hasFootwear && g.category === 'Footwear') return true;
        if (!hasBottom && !hasDress && g.category === 'Bottoms') return true;
        if (!hasTop && !hasDress && g.category === 'Tops') return true;
        if (!hasOuterwear && g.category === 'Outerwear') return true;
        if (!hasAccessory && g.category === 'Accessories') return true;
        return false;
    }).slice(0, 4);

    return {
        score: finalScore,
        status,
        grade,
        advice,
        colors: activeColors,
        missingEssentials: missing,
        pairSuggestions: complementary,
    };
};
