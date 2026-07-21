/**
 * Aanchal Handcrafted Sarees - Product & Content Catalog Data
 */

const SAREE_CATEGORIES = [
    { id: 'all', name: 'All Sarees', count: 24 },
    { id: 'banarasi', name: 'Banarasi Sarees', minPrice: 6999, tag: 'Royal Silk' },
    { id: 'jamdani', name: 'Jamdani Sarees', minPrice: 5499, tag: 'Bengal Heritage' },
    { id: 'baluchari', name: 'Baluchari Sarees', minPrice: 8999, tag: 'Mythological Weave' },
    { id: 'tant', name: 'Tant Sarees', minPrice: 2999, tag: 'Classic Bengal Cotton' },
    { id: 'kantha', name: 'Kantha Stitch', minPrice: 4999, tag: 'Hand Embroidered' },
    { id: 'kanjivaram', name: 'Kanjivaram Silk', minPrice: 9999, tag: 'Bridal Luxury' },
    { id: 'sambalpuri', name: 'Sambalpuri Sarees', minPrice: 4499, tag: 'Odisha Ikat' },
    { id: 'chanderi', name: 'Chanderi Sarees', minPrice: 4999, tag: 'Royal Sheer' },
    { id: 'organza', name: 'Organza Sarees', minPrice: 3999, tag: 'Modern Couture' },
    { id: 'linen', name: 'Linen Sarees', minPrice: 2799, tag: 'Contemporary Comfort' },
    { id: 'cotton', name: 'Cotton Sarees', minPrice: 1499, tag: 'Everyday Grace' },
    { id: 'georgette', name: 'Georgette Sarees', minPrice: 2499, tag: 'Party Glamour' },
    { id: 'tissue', name: 'Tissue Sarees', minPrice: 5999, tag: 'Festive Shimmer' }
];

const FEATURED_COLLECTIONS = [
    {
        id: 'bridal',
        title: 'Bridal Sarees',
        desc: 'Royal Kanjivaram & Banarasi drapes designed for the bride’s most memorable moments.',
        price: 'Starting ₹9,999',
        image: 'images/kanjivaram_saree.png',
        badge: 'Bridal Special'
    },
    {
        id: 'wedding',
        title: 'Wedding Collection',
        desc: 'Heavy Zari work and rich silk drapes tailored for wedding guests & close kin.',
        price: 'Starting ₹7,999',
        image: 'images/banarasi_saree.png',
        badge: 'Royal Weaves'
    },
    {
        id: 'festive',
        title: 'Festive Collection',
        desc: 'Vibrant colors, golden borders, and intricate Jamdani & organza craftsmanship.',
        price: 'Starting ₹4,999',
        image: 'images/jamdani_saree.png',
        badge: 'Festive Special'
    },
    {
        id: 'office',
        title: 'Office Wear',
        desc: 'Breathable handcrafted linens and crisp cottons for effortless workday elegance.',
        price: 'Starting ₹2,799',
        image: 'images/linen_saree.png',
        badge: 'Smart Formal'
    },
    {
        id: 'daily',
        title: 'Daily Wear',
        desc: 'Soft pure Bengal handloom Tant and Sambalpuri drapes for cool daily comfort.',
        price: 'Starting ₹1,499',
        image: 'images/tant_saree.png',
        badge: 'Comfort Classics'
    },
    {
        id: 'party',
        title: 'Party Wear',
        desc: 'Contemporary Georgette & Tissue drapes with subtle sequins & embroidered borders.',
        price: 'Starting ₹2,499',
        image: 'images/organza_saree.png',
        badge: 'Modern Glam'
    },
    {
        id: 'handloom',
        title: 'Handloom Collection',
        desc: 'Direct from master weaver villages across Bengal, Odisha, and Varanasi.',
        price: 'Starting ₹3,499',
        image: 'images/artisan_weaving.png',
        badge: '100% Handloom'
    },
    {
        id: 'premium',
        title: 'Premium Collection',
        desc: 'Exclusive pure silk weaves with gold & silver zari work for connoisseurs.',
        price: 'Starting ₹8,999',
        image: 'images/baluchari_saree.png',
        badge: 'Luxury Silk'
    },
    {
        id: 'limited',
        title: 'Limited Edition',
        desc: 'Single-piece hand-embroidered Kantha and rare Baluchari narrative drapes.',
        price: 'Starting ₹11,999',
        image: 'images/kantha_saree.png',
        badge: 'Exclusive 1-of-1'
    }
];

const PRODUCTS = [
    {
        id: 'banarasi-01',
        name: 'Royal Crimson Gold Banarasi Katan Silk Saree',
        category: 'banarasi',
        categoryName: 'Banarasi Sarees',
        price: 8999,
        originalPrice: 12999,
        discount: '30% OFF',
        rating: 4.9,
        reviewsCount: 42,
        image: 'images/banarasi_saree.png',
        isBestSeller: true,
        fabric: 'Pure Katan Silk with Real Zari',
        weaveOrigin: 'Varanasi, Uttar Pradesh',
        blousePiece: 'Included (80 cm unstitched in matching crimson)',
        care: 'Dry Clean Only',
        description: 'An heirloom Banarasi silk saree woven with elaborate Kadwa floral motifs in gold zari. Crafted over 24 days by master weavers of Banaras.'
    },
    {
        id: 'jamdani-01',
        name: 'Heritage Ivory & Rose Pink Dhakai Jamdani Saree',
        category: 'jamdani',
        categoryName: 'Jamdani Sarees',
        price: 5499,
        originalPrice: 7499,
        discount: '26% OFF',
        rating: 4.8,
        reviewsCount: 38,
        image: 'images/jamdani_saree.png',
        isBestSeller: true,
        fabric: 'Fine Pure Cotton & Silk Threads',
        weaveOrigin: 'Fulia, West Bengal',
        blousePiece: 'Included (Running contrast blouse piece)',
        care: 'Gentle Hand Wash / Dry Clean',
        description: 'Featherlight Dhakai Jamdani adorned with intricate geometric floral Panna Hazar motifs hand-woven directly on the loom without any reverse threads.'
    },
    {
        id: 'kanjivaram-01',
        name: 'Emerald & Magenta Bridal Kanjivaram Silk Saree',
        category: 'kanjivaram',
        categoryName: 'Kanjivaram Silk',
        price: 12999,
        originalPrice: 16999,
        discount: '23% OFF',
        rating: 5.0,
        reviewsCount: 56,
        image: 'images/kanjivaram_saree.png',
        isBestSeller: true,
        fabric: 'Pure Mulberry Silk with 3-ply Gold Zari',
        weaveOrigin: 'Kanchipuram, Tamil Nadu',
        blousePiece: 'Included (Magenta brocade blouse piece)',
        care: 'Dry Clean Only',
        description: 'Classic Korvai weaving technique connecting rich emerald body to heavy magenta gold zari temple border. Perfect for bridal ceremonies.'
    },
    {
        id: 'baluchari-01',
        name: 'Mythological Swarnachari Baluchari Purple Silk Saree',
        category: 'baluchari',
        categoryName: 'Baluchari Sarees',
        price: 8999,
        originalPrice: 11999,
        discount: '25% OFF',
        rating: 4.9,
        reviewsCount: 29,
        image: 'images/baluchari_saree.png',
        isBestSeller: true,
        fabric: 'Pure Bishnupur Silk with Gold Thread Work',
        weaveOrigin: 'Bishnupur, West Bengal',
        blousePiece: 'Included (Matching silk blouse fabric)',
        care: 'Dry Clean Only',
        description: 'Tells timeless stories from Indian epics through detailed woven pallu scenes depicting royal court figures and horses in gold zari.'
    },
    {
        id: 'kantha-01',
        name: 'Tussar Silk Hand-Embroidered Lotus Kantha Saree',
        category: 'kantha',
        categoryName: 'Kantha Stitch',
        price: 4999,
        originalPrice: 6999,
        discount: '28% OFF',
        rating: 4.7,
        reviewsCount: 31,
        image: 'images/kantha_saree.png',
        isBestSeller: false,
        fabric: 'Pure Tussar Silk',
        weaveOrigin: 'Bolpur Santiniketan, West Bengal',
        blousePiece: 'Included (Unstitched Tussar piece with border stitch)',
        care: 'Dry Clean Only',
        description: 'Handcrafted by rural women artisans over 3 months using running stitch embroidery representing sacred lotus blossoms and peacock pairs.'
    },
    {
        id: 'tant-01',
        name: 'Traditional Red & White Puja Special Tant Saree',
        category: 'tant',
        categoryName: 'Tant Sarees',
        price: 2999,
        originalPrice: 3999,
        discount: '25% OFF',
        rating: 4.8,
        reviewsCount: 64,
        image: 'images/tant_saree.png',
        isBestSeller: true,
        fabric: '100% Pure Bengal Cotton',
        weaveOrigin: 'Shantipur, West Bengal',
        blousePiece: 'Not Included (Traditional style pairing recommended)',
        care: 'Hand Wash with mild starch',
        description: 'The iconic Lal Paar Bengali Tant saree with wide golden zari border and crisp breathable cotton finish. Essential for festive Durga Puja celebrations.'
    },
    {
        id: 'sambalpuri-01',
        name: 'Odisha Handloom Pasapalli Sambalpuri Ikat Saree',
        category: 'sambalpuri',
        categoryName: 'Sambalpuri Sarees',
        price: 4499,
        originalPrice: 5999,
        discount: '25% OFF',
        rating: 4.9,
        reviewsCount: 22,
        image: 'images/sambalpuri_saree.png',
        isBestSeller: false,
        fabric: 'Pure Mercerised Cotton Ikat',
        weaveOrigin: 'Sambalpur, Odisha',
        blousePiece: 'Included (Contrast ikat blouse piece)',
        care: 'Hand Wash separately',
        description: 'Features the signature chessboard Pasapalli tie-and-dye weave created with mathematical precision by skilled Odisha weavers.'
    },
    {
        id: 'chanderi-01',
        name: 'Royal Emerald Green Tissue Chanderi Silk Saree',
        category: 'chanderi',
        categoryName: 'Chanderi Sarees',
        price: 4999,
        originalPrice: 6999,
        discount: '28% OFF',
        rating: 4.8,
        reviewsCount: 19,
        image: 'images/chanderi_saree.png',
        isBestSeller: false,
        fabric: 'Chanderi Silk Cotton with Zari Butis',
        weaveOrigin: 'Chanderi, Madhya Pradesh',
        blousePiece: 'Included (Green silk blouse piece)',
        care: 'Dry Clean Only',
        description: 'Ultralight translucent royal drape adorned with hand-woven golden coin butis and delicate sheer luster.'
    },
    {
        id: 'organza-01',
        name: 'Blush Pink Hand-Painted Floral Organza Silk Saree',
        category: 'organza',
        categoryName: 'Organza Sarees',
        price: 3999,
        originalPrice: 5499,
        discount: '27% OFF',
        rating: 4.7,
        reviewsCount: 27,
        image: 'images/organza_saree.png',
        isBestSeller: true,
        fabric: 'Pure Sheer Silk Organza',
        weaveOrigin: 'Jaipur / Kolkata Fusion',
        blousePiece: 'Included (Satin silk matching blouse fabric)',
        care: 'Dry Clean Only',
        description: 'Modern luxury organza draped in dreamy pastel blush pink with hand-painted botanical floral vines and scalloped embroidery border.'
    },
    {
        id: 'linen-01',
        name: 'Contemporary Mustard Yellow Organic Linen Saree',
        category: 'linen',
        categoryName: 'Linen Sarees',
        price: 2799,
        originalPrice: 3999,
        discount: '30% OFF',
        rating: 4.6,
        reviewsCount: 35,
        image: 'images/linen_saree.png',
        isBestSeller: false,
        fabric: '100% Organic Flax Linen',
        weaveOrigin: 'Bhagalpur, Bihar',
        blousePiece: 'Included (Striped linen blouse piece)',
        care: 'Machine Washable Gentle',
        description: 'Eco-chic organic linen with silver metallic selvage border. Ultra-breathable, minimalist design for sophisticated modern women.'
    },
    {
        id: 'cotton-01',
        name: 'Handwoven Bengal Indigo Block Print Cotton Saree',
        category: 'cotton',
        categoryName: 'Cotton Sarees',
        price: 1499,
        originalPrice: 2199,
        discount: '31% OFF',
        rating: 4.8,
        reviewsCount: 50,
        image: 'images/cotton_saree.png',
        isBestSeller: false,
        fabric: '100% Soft Mulmul Cotton',
        weaveOrigin: 'Fulia, West Bengal',
        blousePiece: 'Included (Matching block printed piece)',
        care: 'Hand Wash Cold',
        description: 'Hand block-printed in natural indigo dye on cloud-soft mulmul cotton with traditional paisley motifs. Keeps you feeling cool and graceful.'
    },
    {
        id: 'georgette-01',
        name: 'Midnight Blue Sequined Pure Georgette Saree',
        category: 'georgette',
        categoryName: 'Georgette Sarees',
        price: 2499,
        originalPrice: 3499,
        discount: '28% OFF',
        rating: 4.7,
        reviewsCount: 18,
        image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
        isBestSeller: false,
        fabric: 'Pure Viscose Georgette',
        weaveOrigin: 'Surat / Kolkata Couture',
        blousePiece: 'Included (Heavy embroidered blouse fabric)',
        care: 'Dry Clean Only',
        description: 'Fluid drape with subtle hand-stitched micro sequins that shimmer like night stars. Perfect for evening cocktail parties.'
    },
    {
        id: 'tissue-01',
        name: 'Champagne Gold Metallic Festive Tissue Silk Saree',
        category: 'tissue',
        categoryName: 'Tissue Sarees',
        price: 5999,
        originalPrice: 7999,
        discount: '25% OFF',
        rating: 4.9,
        reviewsCount: 41,
        image: 'images/hero_saree_banner.png',
        isBestSeller: true,
        fabric: 'Gold Tissue Silk Blend',
        weaveOrigin: 'Varanasi, Uttar Pradesh',
        blousePiece: 'Included (Rich tissue brocade blouse piece)',
        care: 'Dry Clean Only',
        description: 'High-shine festive tissue silk saree infused with metallic golden warp yarns. Glitters beautifully under temple and reception lights.'
    }
];

const WHY_CHOOSE_US = [
    {
        icon: '✨',
        title: '100% Handcrafted',
        desc: 'Every saree is individually handwoven on traditional looms by certified Indian artisans.'
    },
    {
        icon: '🪡',
        title: 'Authentic Indian Weaving',
        desc: 'GI-tagged authentic handlooms originating from Banaras, Fulia, Kanchipuram, & Bishnupur.'
    },
    {
        icon: '👑',
        title: 'Premium Quality Fabrics',
        desc: 'Silk Mark certified pure silks, organic linens, and breathable 100-count combed cottons.'
    },
    {
        icon: '🤝',
        title: 'Direct from Artisans',
        desc: 'Fair-trade pricing that directly supports 150+ weaver families across rural India.'
    },
    {
        icon: '💎',
        title: 'Affordable Pricing',
        desc: 'Transparent pricing with no middleman markups for authentic heritage sarees.'
    },
    {
        icon: '🔒',
        title: 'Secure Checkout',
        desc: 'Instant WhatsApp ordering with verified order confirmation & direct support.'
    },
    {
        icon: '🚀',
        title: 'Fast Delivery',
        desc: 'Express dispatch across Kolkata, pan-India shipping, and global international delivery.'
    },
    {
        icon: '🔄',
        title: 'Easy Returns',
        desc: 'Hassle-free 7-day return policy for peace of mind with every luxury purchase.'
    },
    {
        icon: '💬',
        title: 'WhatsApp Customer Support',
        desc: 'Personalized saree recommendations, video call product previews, and instant assistance.'
    }
];

const ARTISAN_STORIES = [
    {
        title: 'Bengal Handloom Heritage',
        region: 'Fulia & Shantipur, West Bengal',
        text: 'In the tranquil villages of Fulia along the Ganges, families have preserved the art of Jamdani and Tant weaving for over three centuries. Using fine counts of cotton thread and hand-carved wooden shuttles, weavers breathe poetry into delicate sheer fabrics.',
        image: 'images/jamdani_saree.png'
    },
    {
        title: 'Banaras Royal Silk Weaving',
        region: 'Varanasi, Uttar Pradesh',
        text: 'The ghats of Banaras echo with the rhythm of pit looms. Master weavers combine gold and silver zari threads using ancient Kadwa and Tanchoi techniques, creating grand silk heirlooms passed down through generations.',
        image: 'images/banarasi_saree.png'
    },
    {
        title: 'Odisha Pasapalli & Ikat Art',
        region: 'Sambalpur & Bargarh, Odisha',
        text: 'Odisha Ikat involves tie-dyeing warp and weft yarns with microscopic precision before putting them on the loom. The resulting Pasapalli and Bandha patterns symbolise cosmic harmony and ancient temple architecture.',
        image: 'images/sambalpuri_saree.png'
    },
    {
        title: 'South Indian Silk & Korvai Weave',
        region: 'Kanchipuram, Tamil Nadu',
        text: 'Kanjivaram silk sarees are renowned for their strength and radiance. Using three separate shuttles in the Korvai technique, the body and heavy pallu are interlocking-woven with pure silver Zari dipped in gold.',
        image: 'images/kanjivaram_saree.png'
    }
];

const TESTIMONIALS = [
    {
        name: 'Ananya Roy Choudhury',
        city: 'Kolkata',
        rating: 5,
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        text: 'I ordered the Crimson Banarasi Katan Silk for my wedding reception. The zari shine, silk weight, and craft detail exceeded all expectations! Ordering via WhatsApp was super smooth and personal.'
    },
    {
        name: 'Priya Sundaram',
        city: 'Bangalore',
        rating: 5,
        photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
        text: 'The Kanjivaram silk saree I bought from Aanchal was certified pure silk. The Korvai border contrast is stunning. Their team sent video clips on WhatsApp before packing!'
    },
    {
        name: 'Sharmila Bannerjee',
        city: 'Mumbai',
        rating: 5,
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
        text: 'As a lover of authentic Bengal handloom, finding genuine Dhakai Jamdani can be tough. Aanchal’s saree feels like air and received endless compliments during Durga Puja.'
    },
    {
        name: 'Ritu Mukherji',
        city: 'London, UK',
        rating: 5,
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        text: 'International express shipping was so quick! The Kantha stitch detail is an absolute masterpiece of needlework. Truly proud to drape Aanchal overseas.'
    }
];

const FAQS = [
    {
        question: 'How do I place an order?',
        answer: 'Browsing products on Aanchal is easy! Add your favorite sarees to your Cart or click "WhatsApp Order" directly on any product card. During checkout, click "Place Order via WhatsApp" and a pre-formatted order message with your selected sarees and address will open in your WhatsApp app.'
    },
    {
        question: 'What payment methods are available?',
        answer: 'We accept Bank Transfers, UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, and Net Banking. Once your WhatsApp order is initiated, our boutique manager will share our official payment link or UPI QR code for seamless processing.'
    },
    {
        question: 'Do you provide Cash on Delivery (COD)?',
        answer: 'Yes! We offer Cash on Delivery for select PIN codes across India. You can confirm COD availability with our WhatsApp support executive after sharing your delivery PIN code.'
    },
    {
        question: 'Are all sarees 100% handcrafted and authentic?',
        answer: 'Absolutely. Every saree at Aanchal is hand-woven by verified artisan families using genuine natural yarns like Pure Katan Silk, Tussar, Organic Linen, and Combed Bengal Cotton. Silk sarees come with Silk Mark authenticity guarantees.'
    },
    {
        question: 'What is the estimated delivery timeline?',
        answer: 'Orders within Kolkata are delivered within 24–48 hours. Orders across metro cities in India take 3–5 business days. International express shipping typically delivers within 5–7 business days.'
    },
    {
        question: 'What is your return & exchange policy?',
        answer: 'We offer an easy 7-day return or exchange policy if the product received has manufacturing defects or differs from your order. Please notify us on WhatsApp with photos within 48 hours of delivery.'
    }
];

const GALLERY_ITEMS = [
    { id: 1, title: 'Bridal Kanjivaram Grandeur', category: 'bridal', image: 'images/kanjivaram_saree.png', caption: 'Royal Kanjivaram Bridal Silk Glory' },
    { id: 2, title: 'Dhakai Jamdani Heritage', category: 'festive', image: 'images/jamdani_saree.png', caption: 'Classic Ivory & Rose Jamdani' },
    { id: 3, title: 'Swarnachari Baluchari Mythological', category: 'traditional', image: 'images/baluchari_saree.png', caption: 'Epic Scene Pallu in Bishnupur Silk' },
    { id: 4, title: 'Tussar Kantha Embroidery', category: 'texture', image: 'images/kantha_saree.png', caption: 'Hand Running Stitch Lotus Motifs' },
    { id: 5, title: 'Pastel Organza Hand-Painted', category: 'modern', image: 'images/organza_saree.png', caption: 'Blush Pink Floral Sheer Organza' },
    { id: 6, title: 'Traditional Bengal Lal Paar Tant', category: 'traditional', image: 'images/tant_saree.png', caption: 'Classic Red & White Puja Tant Saree' },
    { id: 7, title: 'Odisha Pasapalli Ikat', category: 'artisan', image: 'images/sambalpuri_saree.png', caption: 'Geometric Tie-and-Dye Craftsmanship' },
    { id: 8, title: 'Royal Sheer Chanderi', category: 'modern', image: 'images/chanderi_saree.png', caption: 'Emerald Green Tissue Chanderi' }
];
