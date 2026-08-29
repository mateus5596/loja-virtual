const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const products = [
  // Smartphones
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    description: "O mais avançado iPhone com chip A18 Pro, câmera de 48MP e tela Super Retina XDR de 6.9 polegadas.",
    price: 9499.00,
    originalPrice: 10999.00,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartphones",
    brand: "Apple",
    rating: 4.9,
    reviews: 2341,
    badge: "Mais Vendido"
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    description: "Galaxy AI integrado, câmera de 200MP, S Pen inclusa e bateria de 5000mAh para o dia todo.",
    price: 8999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartphones",
    brand: "Samsung",
    rating: 4.8,
    reviews: 1876,
    badge: null
  },
  {
    id: 3,
    name: "Xiaomi 14 Ultra",
    description: "Co-engenharia com Leica. Sensor de 1 polegada, Snapdragon 8 Gen 3 e carregamento de 90W.",
    price: 5999.00,
    originalPrice: 6999.00,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02560?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartphones",
    brand: "Xiaomi",
    rating: 4.7,
    reviews: 943,
    badge: "Oferta"
  },

  // Laptops
  {
    id: 4,
    name: "MacBook Pro 16\" M4 Max",
    description: "Potência incomparável com chip M4 Max, 36GB de RAM unificada e tela Liquid Retina XDR.",
    price: 24999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Laptops",
    brand: "Apple",
    rating: 4.9,
    reviews: 1204,
    badge: "Premium"
  },
  {
    id: 5,
    name: "Dell XPS 15",
    description: "Tela InfinityEdge 4K OLED, Intel Core Ultra 9 e design ultracompacto em alumínio.",
    price: 12500.00,
    originalPrice: 14500.00,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Laptops",
    brand: "Dell",
    rating: 4.6,
    reviews: 756,
    badge: "Oferta"
  },
  {
    id: 6,
    name: "ASUS ROG Zephyrus G16",
    description: "Notebook gamer com RTX 4090, tela 240Hz e sistema de refrigeração avançado.",
    price: 18999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Laptops",
    brand: "ASUS",
    rating: 4.8,
    reviews: 432,
    badge: "Gamer"
  },

  // Fones de Ouvido
  {
    id: 7,
    name: "Sony WH-1000XM5",
    description: "O melhor cancelamento de ruído do mundo. 30 horas de bateria e som Hi-Res Audio.",
    price: 2299.00,
    originalPrice: 2799.00,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Fones de Ouvido",
    brand: "Sony",
    rating: 4.8,
    reviews: 3456,
    badge: "Mais Vendido"
  },
  {
    id: 8,
    name: "AirPods Pro 2",
    description: "Cancelamento de ruído adaptativo, áudio espacial personalizado e chip H2.",
    price: 1899.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Fones de Ouvido",
    brand: "Apple",
    rating: 4.7,
    reviews: 5621,
    badge: null
  },
  {
    id: 9,
    name: "JBL Tune 770NC",
    description: "Cancelamento de ruído ativo, som JBL Pure Bass e até 44 horas de reprodução.",
    price: 449.00,
    originalPrice: 599.00,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Fones de Ouvido",
    brand: "JBL",
    rating: 4.4,
    reviews: 2103,
    badge: "Oferta"
  },

  // Smartwatches
  {
    id: 10,
    name: "Apple Watch Ultra 2",
    description: "Projetado para aventuras extremas. GPS de dupla frequência, mergulho até 100m e caixa de titânio.",
    price: 5999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartwatches",
    brand: "Apple",
    rating: 4.8,
    reviews: 897,
    badge: "Premium"
  },
  {
    id: 11,
    name: "Samsung Galaxy Watch 7",
    description: "Sensor BioActive, monitoramento de sono avançado e design elegante em alumínio.",
    price: 2199.00,
    originalPrice: 2599.00,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartwatches",
    brand: "Samsung",
    rating: 4.5,
    reviews: 1234,
    badge: "Oferta"
  },
  {
    id: 12,
    name: "Garmin Fenix 8",
    description: "Relógio multiesporte com GPS, mapas topográficos e bateria de até 48 dias no modo solar.",
    price: 4999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1508685096489-7c45b5fc5203?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Smartwatches",
    brand: "Garmin",
    rating: 4.9,
    reviews: 654,
    badge: null
  },

  // Câmeras
  {
    id: 13,
    name: "Sony Alpha A7 IV",
    description: "Sensor full-frame de 33MP, vídeo 4K 60fps e autofoco com tracking AI em tempo real.",
    price: 14999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Câmeras",
    brand: "Sony",
    rating: 4.9,
    reviews: 876,
    badge: "Premium"
  },
  {
    id: 14,
    name: "Canon EOS R6 Mark II",
    description: "Sensor de 24.2MP, estabilização de até 8 stops e disparo contínuo de 40fps com obturador eletrônico.",
    price: 12499.00,
    originalPrice: 13999.00,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Câmeras",
    brand: "Canon",
    rating: 4.7,
    reviews: 543,
    badge: "Oferta"
  },
  {
    id: 15,
    name: "GoPro Hero 13 Black",
    description: "Vídeo 5.3K, HyperSmooth 7.0, à prova d'água até 10m e controle por voz.",
    price: 2999.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Câmeras",
    brand: "GoPro",
    rating: 4.6,
    reviews: 2341,
    badge: null
  },

  // Tablets
  {
    id: 16,
    name: "iPad Pro 13\" M4",
    description: "Chip M4, tela Ultra Retina XDR tandem OLED e Apple Pencil Pro. O tablet mais poderoso do mundo.",
    price: 13499.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Tablets",
    brand: "Apple",
    rating: 4.9,
    reviews: 1567,
    badge: "Premium"
  },
  {
    id: 17,
    name: "Samsung Galaxy Tab S10 Ultra",
    description: "Tela AMOLED de 14.6\", S Pen inclusa, Galaxy AI e processador MediaTek Dimensity 9300+.",
    price: 9499.00,
    originalPrice: 10999.00,
    image: "https://images.unsplash.com/photo-1561154464-82e9aab73914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Tablets",
    brand: "Samsung",
    rating: 4.6,
    reviews: 876,
    badge: "Oferta"
  },

  // Acessórios
  {
    id: 18,
    name: "Teclado Mecânico Logitech MX Keys",
    description: "Teclado sem fio premium com retroiluminação inteligente e teclas côncavas para digitação perfeita.",
    price: 899.00,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Acessórios",
    brand: "Logitech",
    rating: 4.7,
    reviews: 3210,
    badge: null
  },
  {
    id: 19,
    name: "Mouse Logitech MX Master 3S",
    description: "Sensor de 8000 DPI, scroll MagSpeed e ergonomia avançada para produtividade máxima.",
    price: 649.00,
    originalPrice: 799.00,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Acessórios",
    brand: "Logitech",
    rating: 4.8,
    reviews: 4567,
    badge: "Mais Vendido"
  },
  {
    id: 20,
    name: "Carregador Portátil Anker 20000mAh",
    description: "Power bank com USB-C PD 65W, carrega notebooks e smartphones com velocidade total.",
    price: 349.00,
    originalPrice: 449.00,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Acessórios",
    brand: "Anker",
    rating: 4.5,
    reviews: 6789,
    badge: "Oferta"
  }
];

// GET all products with optional query params for filtering
app.get('/api/products', (req, res) => {
  let filtered = [...products];

  // Search by name
  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search)
    );
  }

  // Filter by category
  if (req.query.category) {
    filtered = filtered.filter(p => p.category === req.query.category);
  }

  // Filter by brand
  if (req.query.brand) {
    filtered = filtered.filter(p => p.brand === req.query.brand);
  }

  // Filter by price range
  if (req.query.minPrice) {
    filtered = filtered.filter(p => p.price >= Number(req.query.minPrice));
  }
  if (req.query.maxPrice) {
    filtered = filtered.filter(p => p.price <= Number(req.query.maxPrice));
  }

  // Sort
  if (req.query.sort) {
    switch (req.query.sort) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
  }

  res.json(filtered);
});

// GET categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

// GET brands
app.get('/api/brands', (req, res) => {
  const brands = [...new Set(products.map(p => p.brand))];
  res.json(brands);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
