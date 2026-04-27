import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ProductContext = createContext();

const initialProducts = [
  {
    id: 1,
    name: "Air Max 90",
    brand: "Nike",
    price: 12990,
    image: "/images/shoe-1.png",
    description: "An icon of street culture, reimagined with sustainable materials and Max Air cushioning for all-day comfort.",
    category: "Running",
    stock: 24,
    rating: 4.8,
    isNew: true,
    isFeatured: true
  },
  {
    id: 2,
    name: "Ultraboost 23",
    brand: "Adidas",
    price: 18990,
    image: "/images/shoe-2.png",
    description: "Energy-returning BOOST cushioning meets a Primeknit+ upper for the ultimate in responsive comfort.",
    category: "Running",
    stock: 18,
    rating: 4.9,
    isNew: true,
    isFeatured: true
  },
  {
    id: 3,
    name: "Retro High OG",
    brand: "Jordan",
    price: 17500,
    image: "/images/shoe-3.png",
    description: "The legendary silhouette that started it all. Premium leather construction with original colorway.",
    category: "Basketball",
    stock: 8,
    rating: 4.7,
    isNew: false,
    isFeatured: true
  },
  {
    id: 4,
    name: "550",
    brand: "New Balance",
    price: 10990,
    image: "/images/shoe-4.png",
    description: "Heritage basketball design with a modern twist. Buttery leather upper with ABZORB cushioning.",
    category: "Lifestyle",
    stock: 32,
    rating: 4.6,
    isNew: false,
    isFeatured: false
  },
  {
    id: 5,
    name: "RS-X Reinvention",
    brand: "Puma",
    price: 11990,
    image: "/images/shoe-5.png",
    description: "Bold, chunky design with RS cushioning technology. The future of retro-futurism is here.",
    category: "Lifestyle",
    stock: 15,
    rating: 4.5,
    isNew: true,
    isFeatured: false
  },
  {
    id: 6,
    name: "Chuck 70 Hi",
    brand: "Converse",
    price: 8500,
    image: "/images/shoe-6.png",
    description: "The timeless silhouette crafted with premium materials. Higher rubber foxing and vintage details.",
    category: "Lifestyle",
    stock: 40,
    rating: 4.4,
    isNew: false,
    isFeatured: true
  },
  {
    id: 7,
    name: "Air Force 1 '07",
    brand: "Nike",
    price: 9995,
    image: "/images/shoe-1.png",
    description: "The b-ball OG with crisp leather and Air cushioning, a street style essential since 1982.",
    category: "Lifestyle",
    stock: 50,
    rating: 4.7,
    isNew: false,
    isFeatured: false
  },
  {
    id: 8,
    name: "Forum Low",
    brand: "Adidas",
    price: 8990,
    image: "/images/shoe-2.png",
    description: "Born on the basketball court in 1984, the Forum Low brings retro style with modern comfort.",
    category: "Lifestyle",
    stock: 22,
    rating: 4.3,
    isNew: true,
    isFeatured: false
  }
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useLocalStorage('shoe-inventory', initialProducts);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now(), rating: 0, isNew: true, isFeatured: false }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...updatedProduct, id } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
