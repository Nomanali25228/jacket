"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ColorOption, ShippingAddress, Coupon } from '@/types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, selectedSize: string, selectedColor: ColorOption) => void;
  removeFromCart: (productId: string, size: string, colorHex: string) => void;
  updateQuantity: (productId: string, size: string, colorHex: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartSubtotal: number;
  cartItemsCount: number;
  
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;

  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  shippingAddress: ShippingAddress | null;
  saveShippingAddress: (address: ShippingAddress) => void;
  
  user: { name: string; email: string; savedAddresses: ShippingAddress[] } | null;
  login: (email: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  addSavedAddress: (address: ShippingAddress) => void;
  removeSavedAddress: (index: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const AVAILABLE_COUPONS: Coupon[] = [
  { code: "LUXE20", percentage: 20, description: "20% off Archives" },
  { code: "EDITORIAL10", percentage: 10, description: "10% off entire order" }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [user, setUser] = useState<{ name: string; email: string; savedAddresses: ShippingAddress[] } | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('luxury_cart');
    const savedWishlist = localStorage.getItem('luxury_wishlist');
    const savedAddress = localStorage.getItem('luxury_address');
    const savedUser = localStorage.getItem('luxury_user');

    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }
    if (savedWishlist) {
      try { setWishlist(JSON.parse(savedWishlist)); } catch (e) { console.error(e); }
    }
    if (savedAddress) {
      try { setShippingAddress(JSON.parse(savedAddress)); } catch (e) { console.error(e); }
    }
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (e) { console.error(e); }
    }
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    localStorage.setItem('luxury_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('luxury_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (shippingAddress) {
      localStorage.setItem('luxury_address', JSON.stringify(shippingAddress));
    } else {
      localStorage.removeItem('luxury_address');
    }
  }, [shippingAddress]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('luxury_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('luxury_user');
    }
  }, [user]);

  const addToCart = (product: Product, quantity: number, selectedSize: string, selectedColor: ColorOption) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor.hex === selectedColor.hex
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, quantity, selectedSize, selectedColor }];
    });
    setIsCartOpen(true); // Open drawer on add
  };

  const removeFromCart = (productId: string, size: string, colorHex: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.hex === colorHex
          )
      )
    );
  };

  const updateQuantity = (productId: string, size: string, colorHex: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colorHex);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor.hex === colorHex
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  const applyCoupon = (code: string) => {
    const coupon = AVAILABLE_COUPONS.find(
      (c) => c.code.toLowerCase() === code.trim().toLowerCase()
    );
    if (coupon) {
      setAppliedCoupon(coupon);
      return { success: true, message: `Coupon "${coupon.code}" successfully applied: ${coupon.description}` };
    }
    return { success: false, message: "Invalid promo code" };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const saveShippingAddress = (address: ShippingAddress) => {
    setShippingAddress(address);
  };

  const login = (email: string) => {
    const name = email.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser = {
      name: capitalizedName,
      email,
      savedAddresses: shippingAddress ? [shippingAddress] : []
    };
    setUser(mockUser);
    setIsAuthOpen(false);
  };

  const register = (name: string, email: string) => {
    const mockUser = {
      name,
      email,
      savedAddresses: []
    };
    setUser(mockUser);
    setIsAuthOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const addSavedAddress = (address: ShippingAddress) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      savedAddresses: [...user.savedAddresses, address]
    };
    setUser(updatedUser);
  };

  const removeSavedAddress = (index: number) => {
    if (!user) return;
    const newAddresses = [...user.savedAddresses];
    newAddresses.splice(index, 1);
    const updatedUser = {
      ...user,
      savedAddresses: newAddresses
    };
    setUser(updatedUser);
  };

  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = appliedCoupon ? (cartSubtotal * appliedCoupon.percentage) / 100 : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount);
  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartTotal,
        cartItemsCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAuthOpen,
        setIsAuthOpen,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        shippingAddress,
        saveShippingAddress,
        user,
        login,
        register,
        logout,
        addSavedAddress,
        removeSavedAddress
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
