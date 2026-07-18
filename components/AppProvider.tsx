"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialMenu, Language, MenuItem } from "@/lib/data";

type CartItem = MenuItem & { quantity: number };

type AppContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  menu: MenuItem[];
  setMenu: (menu: MenuItem[]) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  changeQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("sq");
  const [menu, setMenuState] = useState<MenuItem[]>(initialMenu);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem("lume-language") as Language | null;
    const savedMenu = localStorage.getItem("lume-menu");
    const savedCart = localStorage.getItem("lume-cart");
    if (savedLanguage) setLanguageState(savedLanguage);
    if (savedMenu) setMenuState(JSON.parse(savedMenu));
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lume-language", lang);
  };

  const setMenu = (items: MenuItem[]) => {
    setMenuState(items);
    localStorage.setItem("lume-menu", JSON.stringify(items));
  };

  const persistCart = (items: CartItem[]) => {
    setCart(items);
    localStorage.setItem("lume-cart", JSON.stringify(items));
  };

  const addToCart = (item: MenuItem) => {
    const existing = cart.find((cartItem) => cartItem.id === item.id);
    persistCart(existing ? cart.map((cartItem) => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem) : [...cart, { ...item, quantity: 1 }]);
    setCartOpen(true);
  };

  const changeQuantity = (id: string, delta: number) => {
    persistCart(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  };

  const clearCart = () => persistCart([]);

  const value = useMemo(() => ({ language, setLanguage, menu, setMenu, cart, addToCart, changeQuantity, clearCart, cartOpen, setCartOpen }), [language, menu, cart, cartOpen]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
