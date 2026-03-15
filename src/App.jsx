import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Hero from './components/Hero';
import ContactPanel from './components/ContactPanel';
import MenuPanel from './components/MenuPanel';
import CartNotification from './components/CartNotification';
import CartPanel from './components/CartPanel';
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';
import SignIn from './components/SignIn';
import UserProfile from './components/Userprofile';
import AdminDashboard from './components/AdminDashboard';
import WishlistPage from './components/WishlistPage';
import OrderSuccess from './components/OrderSuccess';
import OrderTracking from './components/OrderTracking';
import { useAuth } from './context/AuthContext';
import SearchOverlay from './components/SearchOverlay';
import NewsletterPanel from './components/NewsletterPanel';
import Footer from './components/Footer';
import WomenShoePage from './components/WomenShoePage';
import ProductPage from './components/ProductPage';
import GenderPage from './components/GenderPage';
import collection1 from './asset/collections/Black Leather Handbag.png';
import collection2 from './asset/collections/Minimalist Tote Bags.png';
import collection3 from './asset/collections/Stylish Loafers on Green Background.png';
import collection4 from './asset/collections/Vibrant High-Heeled Shoes.png';
import collection1Hover from './asset/collections/HandBack.png';
import collection2Hover from './asset/collections/BagBack.png';
import collection3Hover from './asset/collections/ShoeBack.png';
import collection4Hover from './asset/collections/HeelsBack.png';
import elegantNavyImage from './asset/collections/Elegant Navy.png';
import jewelryImage from './asset/jewelry/pexels-castorlystock-3641056 (1).jpg';
import video1 from './asset/video/Luxury Store Entrance.mp4';
import video2 from './asset/video/Personalized Products.mp4';
import video3 from './asset/video/Seamless Shipping Returns.mp4';

// Register GSAP plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactPanelOpen, setContactPanelOpen] = useState(false);
  const [menuPanelOpen, setMenuPanelOpen] = useState(false);
  // Load cart from localStorage on startup
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('givenchy_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('givenchy_cart', JSON.stringify(cartItems));
  }, [cartItems]);
  const [cartPanelOpen, setCartPanelOpen] = useState(false);
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  // Persist checkout state across refreshes
  const [showCheckout, setShowCheckout] = useState(() => {
    return sessionStorage.getItem('givenchy_checkout') === 'true';
  });

  useEffect(() => {
    sessionStorage.setItem('givenchy_checkout', showCheckout);
  }, [showCheckout]);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [showOrderTracking, setShowOrderTracking] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState(null);
  const { user } = useAuth();
  const ADMIN_EMAIL = 'ayanboyewinner@gmail.com';

  const [redirectToCheckout, setRedirectToCheckout] = useState(false);

  // After login, if user came from checkout — go straight to checkout
  useEffect(() => {
    if (user && redirectToCheckout) {
      setRedirectToCheckout(false);
      setShowSignIn(false);
      setShowCheckout(true);
    }
  }, [user, redirectToCheckout]);

  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [newsletterPanelOpen, setNewsletterPanelOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(null);
  const [hoveredImageId, setHoveredImageId] = useState(null); // Track which collection image is being hovered

  const logoRef = useRef(null);
  const heroRef = useRef(null);
  const headerRef = useRef(null);
  const mobileLogoRef = useRef(null);

  // Detect Stripe redirect back to app after payment
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('orderId');
    const path = window.location.pathname;

    if (path === '/order-success' && orderId) {
      setTrackingOrderId(orderId);
      setShowOrderSuccess(true);
      // Clean up the URL without reloading
      window.history.replaceState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    // Handle scroll state
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!logoRef.current || !heroRef.current || !headerRef.current) return;

    const logo = logoRef.current;
    const hero = heroRef.current;
    const headerCenter = headerRef.current;
    const mobileLogoCenter = mobileLogoRef.current;

    let scrollTrigger = null;
    let resizeHandler = null;
    let scrollHandler = null;
    let timer = null;

    // Wait for next frame to ensure layout is complete
    const initAnimation = () => {
      // Get target header position - left on mobile, center on desktop
      const updateHeaderPosition = () => {
        const isMobile = window.innerWidth < 768; // md breakpoint

        if (isMobile && mobileLogoCenter) {
          // On mobile: position logo on the left where Contact Us was
          const mobileRect = mobileLogoCenter.getBoundingClientRect();
          return {
            x: mobileRect.left + mobileRect.width / 2,
            y: mobileRect.top + mobileRect.height / 2,
          };
        } else {
          // On desktop: position logo in center
          const headerRect = headerCenter.getBoundingClientRect();
          return {
            x: headerRect.left + headerRect.width / 2,
            y: headerRect.top + headerRect.height / 2,
          };
        }
      };

      // Get initial positions
      const getInitialPositions = () => {
        const heroRect = hero.getBoundingClientRect();
        const heroCenterX = heroRect.left + heroRect.width / 2;
        const heroCenterY = heroRect.top + heroRect.height / 2;
        return { heroCenterX, heroCenterY };
      };

      // Calculate initial hero center position once (when hero is at top of viewport)
      const initialPos = getInitialPositions();

      // Set initial state - logo starts in hero center
      gsap.set(logo, {
        position: 'fixed',
        left: initialPos.heroCenterX,
        top: initialPos.heroCenterY,
        xPercent: -50,
        yPercent: -50,
        zIndex: 100,
        scale: 1,
        filter: 'blur(0px)',
        opacity: 1,
      });

      // Create ScrollTrigger animation
      scrollTrigger = ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5, // Smooth, luxury-style scrubbing
        onUpdate: (self) => {
          const progress = self.progress;

          // Only update header position (it can change if navbar becomes fixed)
          const currentHeaderTarget = updateHeaderPosition();

          // Interpolate position from initial hero center to current header center
          const currentX =
            initialPos.heroCenterX +
            (currentHeaderTarget.x - initialPos.heroCenterX) * progress;
          const currentY =
            initialPos.heroCenterY +
            (currentHeaderTarget.y - initialPos.heroCenterY) * progress;

          // Interpolate scale (from 1 to 0.25 for smooth transition)
          const scale = 1 - progress * 0.75;

          gsap.set(logo, {
            left: currentX,
            top: currentY,
            scale: Math.max(scale, 0.25), // Minimum scale
          });
        },
        onEnter: () => {
          // Ensure logo stays in header when scrolled past
          const currentHeaderTarget = updateHeaderPosition();
          gsap.set(logo, {
            left: currentHeaderTarget.x,
            top: currentHeaderTarget.y,
            scale: 0.25,
          });
        },
        onLeave: () => {
          // Keep logo in header when scrolled past
          const currentHeaderTarget = updateHeaderPosition();
          gsap.set(logo, {
            left: currentHeaderTarget.x,
            top: currentHeaderTarget.y,
            scale: 0.25,
          });
        },
        onEnterBack: () => {
          // Reset when scrolling back up to hero
          gsap.set(logo, {
            left: initialPos.heroCenterX,
            top: initialPos.heroCenterY,
            scale: 1,
          });
        },
      });

      // Handle window resize and scroll
      resizeHandler = () => {
        if (scrollTrigger) {
          scrollTrigger.refresh();
        }
      };

      scrollHandler = () => {
        if (scrollTrigger) {
          scrollTrigger.refresh();
        }
      };

      window.addEventListener('resize', resizeHandler);
      window.addEventListener('scroll', scrollHandler, { passive: true });
    };

    // Use setTimeout to ensure DOM is fully rendered
    timer = setTimeout(() => {
      requestAnimationFrame(initAnimation);
    }, 100);

    return () => {
      window.removeEventListener('resize', resizeHandler);
      window.removeEventListener('scroll', scrollHandler);
      if (scrollTrigger) {
        scrollTrigger.kill();
      }
      clearTimeout(timer);
    };
  }, []);

  // Blur logo when menu is open so menu panel covers it
  useEffect(() => {
    if (!logoRef.current) return;

    const logo = logoRef.current;

    if (menuPanelOpen) {
      gsap.to(logo, {
        filter: 'blur(8px)',
        opacity: 0.5,
        duration: 0.5,
        ease: 'power2.out',
      });
    } else {
      gsap.to(logo, {
        filter: 'blur(0px)',
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }, [menuPanelOpen]);

  const handleContactClick = () => {
    if (menuPanelOpen) setMenuPanelOpen(false);
    setContactPanelOpen(true);
  };

  const handleMenuClick = () => {
    if (contactPanelOpen) setContactPanelOpen(false);
    setMenuPanelOpen(true);
  };

  const handleCloseContact = () => {
    setContactPanelOpen(false);
  };

  const handleCloseMenu = () => {
    setMenuPanelOpen(false);
  };

  const handleCartClick = () => {
    if (cartItems.length === 0) {
      setShowCartNotification(true);
      setTimeout(() => setShowCartNotification(false), 3000);
    } else {
      setCartPanelOpen(true);
    }
  };

  const handleCloseCartNotification = () => {
    setShowCartNotification(false);
  };

  const handleCloseCartPanel = () => {
    setCartPanelOpen(false);
  };

  const handleAddToCart = (product) => {
    const existingItemIndex = cartItems.findIndex(
      (item) => item.id === product.id && item.size === product.size
    );

    if (existingItemIndex >= 0) {
      // Update quantity if item already exists
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += product.quantity || 1;
      setCartItems(updatedItems);
    } else {
      // Add new item to cart
      setCartItems([
        ...cartItems,
        { ...product, quantity: product.quantity || 1 },
      ]);
    }
    setCartPanelOpen(true);
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductDetail = () => {
    setSelectedProduct(null);
  };

  const handleCheckout = () => {
    if (!user) {
      setCartPanelOpen(false);
      setRedirectToCheckout(true);
      setShowSignIn(true);
      return;
    }
    setCartPanelOpen(false);
    setShowCheckout(true);
  };

  const handleBackFromCheckout = () => {
    setShowCheckout(false);
  };

  const handleCompleteOrder = (orderId) => {
    setCartItems([]);
    localStorage.removeItem('givenchy_cart');
    sessionStorage.removeItem('givenchy_checkout');
    setShowCheckout(false);
    setCurrentPage(null);
    if (orderId) setTrackingOrderId(orderId);
    setShowOrderSuccess(true);
  };

  const handleProfileClick = () => {
    if (user) {
      if (user.email === ADMIN_EMAIL) {
        setShowAdmin(true);
      } else {
        setShowProfile(true);
      }
    } else {
      setShowSignIn(true);
    }
  };

  const handleBackFromSignIn = () => {
    setShowSignIn(false);
  };

  const handleSearchClick = () => {
    // Close other panels if open
    if (contactPanelOpen) setContactPanelOpen(false);
    if (menuPanelOpen) setMenuPanelOpen(false);
    setSearchOverlayOpen(true);
  };

  const handleCloseSearch = () => {
    setSearchOverlayOpen(false);
  };

  const handleNewsletterClick = () => {
    // Close other panels if open
    if (contactPanelOpen) setContactPanelOpen(false);
    if (menuPanelOpen) setMenuPanelOpen(false);
    if (searchOverlayOpen) setSearchOverlayOpen(false);
    setNewsletterPanelOpen(true);
  };

  const handleCloseNewsletter = () => {
    setNewsletterPanelOpen(false);
  };

  const handleWomenShoeClick = () => {
    setCurrentPage('womens-shoes');
  };

  const handleMensShoeClick = () => {
    setCurrentPage('mens-shoes');
  };

  const handleWomensHandbagClick = () => {
    setCurrentPage('womens-handbags');
  };

  const handleMensHandbagClick = () => {
    setCurrentPage('mens-handbags');
  };

  const handleJewelryClick = () => {
    setCurrentPage('jewelry');
  };

  const handleBackFromPage = () => {
    setCurrentPage(null);
  };

  const handleLogoClick = () => {
    // Navigate to home
    setCurrentPage(null);
    setMenuPanelOpen(false);
    setContactPanelOpen(false);
    setSearchOverlayOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenClick = () => {
    setCurrentPage('men');
  };

  const handleWomenClick = () => {
    setCurrentPage('women');
  };

  // Sign In — always highest priority, works from any page
  if (showSignIn) {
    return (
      <>
        <SignIn
          onBack={() => {
            setShowSignIn(false);
            setRedirectToCheckout(false);
          }}
          onContactClick={handleContactClick}
          onCartClick={handleCartClick}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onProfileClick={handleProfileClick}
          onSearchClick={handleSearchClick}
          onMenuClick={handleMenuClick}
          onLogoClick={handleLogoClick}
        />
        <ContactPanel isOpen={contactPanelOpen} onClose={handleCloseContact} />
        <MenuPanel isOpen={menuPanelOpen} onClose={handleCloseMenu} />
        <CartPanel
          isOpen={cartPanelOpen}
          onClose={handleCloseCartPanel}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <ProductDetail
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={handleCloseProductDetail}
          onAddToCart={handleAddToCart}
        />
        <CartNotification
          isVisible={showCartNotification}
          onClose={handleCloseCartNotification}
        />
        <SearchOverlay isOpen={searchOverlayOpen} onClose={handleCloseSearch} onProductClick={(product) => { handleCloseSearch(); setSelectedProduct(product); }} />
        <NewsletterPanel isOpen={newsletterPanelOpen} onClose={handleCloseNewsletter} />
      </>
    );
  }

  // Show Checkout page
  // Order Tracking
  if (showOrderTracking) {
    return (
      <OrderTracking
        orderId={trackingOrderId}
        onBack={() => setShowOrderTracking(false)}
        onLogoClick={() => { setShowOrderTracking(false); setCurrentPage(null); }}
        onCartClick={() => { setShowOrderTracking(false); setCartPanelOpen(true); }}
        onProfileClick={handleProfileClick}
        onSearchClick={() => { setShowOrderTracking(false); setSearchOverlayOpen(true); }}
        onMenuClick={() => { setShowOrderTracking(false); setMenuPanelOpen(true); }}
      />
    );
  }

  // Order Success
  if (showOrderSuccess) {
    return (
      <OrderSuccess
        orderId={trackingOrderId}
        onLogoClick={() => { setShowOrderSuccess(false); setCurrentPage(null); }}
        onTrackOrder={(id) => {
          setTrackingOrderId(id);
          setShowOrderSuccess(false);
          setShowOrderTracking(true);
        }}
        onContinueShopping={() => { setShowOrderSuccess(false); setCurrentPage(null); }}
      />
    );
  }

  // Wishlist Page
  if (showWishlist) {
    return (
      <WishlistPage
        onBack={() => setShowWishlist(false)}
        onLogoClick={() => { setShowWishlist(false); setCurrentPage(null); }}
        onCartClick={() => { setShowWishlist(false); setCartPanelOpen(true); }}
        onProfileClick={handleProfileClick}
        onSearchClick={() => { setShowWishlist(false); setSearchOverlayOpen(true); }}
        onMenuClick={() => { setShowWishlist(false); setMenuPanelOpen(true); }}
        onAddToCart={(product) => {
          setShowWishlist(false);
          // Add product to cart
          setCartItems(prev => {
            const existing = prev.find(i => i.id === product.id);
            if (existing) {
              return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...product, quantity: 1 }];
          });
          setShowCartNotification(true);
          setTimeout(() => setShowCartNotification(false), 3000);
        }}
      />
    );
  }

  // Admin Dashboard
  if (showAdmin) {
    return (
      <AdminDashboard
        onBack={() => setShowAdmin(false)}
        onLogoClick={() => { setShowAdmin(false); setCurrentPage(null); }}
      />
    );
  }

  // User Profile
  if (showProfile) {
    return (
      <UserProfile
        onBack={() => setShowProfile(false)}
        onLogoClick={() => { setShowProfile(false); setCurrentPage(null); }}
        onCartClick={() => { setShowProfile(false); setCartPanelOpen(true); }}
        onProfileClick={handleProfileClick}
        onSearchClick={() => { setShowProfile(false); setSearchOverlayOpen(true); }}
        onMenuClick={() => { setShowProfile(false); setMenuPanelOpen(true); }}
        onTrackOrder={(id) => {
          setTrackingOrderId(id);
          setShowProfile(false);
          setShowOrderTracking(true);
        }}
      />
    );
  }

  if (showCheckout) {
    return (
      <>
        <Checkout
          cartItems={cartItems}
          onBack={handleBackFromCheckout}
          onCompleteOrder={handleCompleteOrder}
          onCartClick={handleCartClick}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onProfileClick={handleProfileClick}
          onSearchClick={handleSearchClick}
          onMenuClick={handleMenuClick}
          onLogoClick={handleLogoClick}
        />
        {/* Panels - always render for navigation */}
        <ContactPanel isOpen={contactPanelOpen} onClose={handleCloseContact} />
        <MenuPanel isOpen={menuPanelOpen} onClose={handleCloseMenu} />
        <SearchOverlay isOpen={searchOverlayOpen} onClose={handleCloseSearch} onProductClick={(product) => { handleCloseSearch(); setSelectedProduct(product); }} />
        <NewsletterPanel
          isOpen={newsletterPanelOpen}
          onClose={handleCloseNewsletter}
        />
      </>
    );
  }

  // Render gender pages (Men/Women) - before product pages
  if (currentPage === 'men' || currentPage === 'women') {
    return (
      <>
        <GenderPage
          onBack={handleBackFromPage}
          gender={currentPage}
          onCartClick={handleCartClick}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onProfileClick={handleProfileClick}
          onSearchClick={handleSearchClick}
          onMenuClick={handleMenuClick}
          onLogoClick={handleLogoClick}
          onProductClick={handleProductClick}
          onAddToCart={handleAddToCart}
        />
        {/* Panels - always render for navigation */}
        <ContactPanel isOpen={contactPanelOpen} onClose={handleCloseContact} />
        <MenuPanel isOpen={menuPanelOpen} onClose={handleCloseMenu} />
        <CartPanel
          isOpen={cartPanelOpen}
          onClose={handleCloseCartPanel}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <ProductDetail
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={handleCloseProductDetail}
          onAddToCart={handleAddToCart}
        />
        <CartNotification
          isVisible={showCartNotification}
          onClose={handleCloseCartNotification}
        />
        <SearchOverlay isOpen={searchOverlayOpen} onClose={handleCloseSearch} onProductClick={(product) => { handleCloseSearch(); setSelectedProduct(product); }} />
        <NewsletterPanel
          isOpen={newsletterPanelOpen}
          onClose={handleCloseNewsletter}
        />
      </>
    );
  }

  // Render product pages
  let productPageContent = null;
  if (currentPage === 'womens-shoes') {
    productPageContent = (
      <ProductPage
        onBack={handleBackFromPage}
        productType="womens-shoes"
        heroImage={elegantNavyImage}
        heroTitle="Women's Shoes"
        heroDescription="Discover our exquisite collection of luxury women's footwear, crafted with precision and elegance."
        onCartClick={handleCartClick}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onProfileClick={handleProfileClick}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
        onLogoClick={handleLogoClick}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    );
  } else if (currentPage === 'mens-shoes') {
    productPageContent = (
      <ProductPage
        onBack={handleBackFromPage}
        productType="mens-shoes"
        heroImage={collection3}
        heroTitle="Men's Shoes"
        heroDescription="Explore our sophisticated range of men's footwear, combining timeless style with modern craftsmanship."
        onCartClick={handleCartClick}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onProfileClick={handleProfileClick}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
        onLogoClick={handleLogoClick}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    );
  } else if (currentPage === 'womens-handbags') {
    productPageContent = (
      <ProductPage
        onBack={handleBackFromPage}
        productType="womens-handbags"
        heroImage={collection2}
        heroTitle="Women's Handbags"
        heroDescription="Indulge in our curated selection of luxury handbags, designed for the modern woman."
        onCartClick={handleCartClick}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onProfileClick={handleProfileClick}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
        onLogoClick={handleLogoClick}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    );
  } else if (currentPage === 'mens-handbags') {
    productPageContent = (
      <ProductPage
        onBack={handleBackFromPage}
        productType="mens-handbags"
        heroImage={collection1}
        heroTitle="Men's Handbags"
        heroDescription="Discover our premium collection of men's bags, combining functionality with refined elegance."
        onCartClick={handleCartClick}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onProfileClick={handleProfileClick}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
        onLogoClick={handleLogoClick}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    );
  } else if (currentPage === 'jewelry') {
    productPageContent = (
      <ProductPage
        onBack={handleBackFromPage}
        productType="jewelry"
        heroImage={jewelryImage}
        heroTitle="Fashion Jewelry"
        heroDescription="Adorn yourself with our exquisite jewelry collection, featuring timeless pieces of exceptional quality."
        onCartClick={handleCartClick}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onProfileClick={handleProfileClick}
        onSearchClick={handleSearchClick}
        onMenuClick={handleMenuClick}
        onLogoClick={handleLogoClick}
        onProductClick={handleProductClick}
        onAddToCart={handleAddToCart}
      />
    );
  }

  // If on a product page, return it with panels
  if (productPageContent) {
    return (
      <>
        {productPageContent}
        {/* Panels - always render for navigation */}
        <ContactPanel isOpen={contactPanelOpen} onClose={handleCloseContact} />
        <MenuPanel isOpen={menuPanelOpen} onClose={handleCloseMenu} />
        <CartPanel
          isOpen={cartPanelOpen}
          onClose={handleCloseCartPanel}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <ProductDetail
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={handleCloseProductDetail}
          onAddToCart={handleAddToCart}
        />
        <CartNotification
          isVisible={showCartNotification}
          onClose={handleCloseCartNotification}
        />
        <SearchOverlay isOpen={searchOverlayOpen} onClose={handleCloseSearch} onProductClick={(product) => { handleCloseSearch(); setSelectedProduct(product); }} />
        <NewsletterPanel
          isOpen={newsletterPanelOpen}
          onClose={handleCloseNewsletter}
        />
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-white">
        <Header
          isScrolled={isScrolled}
          onContactClick={handleContactClick}
          onMenuClick={handleMenuClick}
          onCartClick={handleCartClick}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          onProfileClick={handleProfileClick}
          onSearchClick={handleSearchClick}
          onWishlistClick={() => setShowWishlist(true)}
          logoRef={headerRef}
          mobileLogoRef={mobileLogoRef}
        />

        <div ref={heroRef}>
          <Hero
            onMenClick={handleMenClick}
            onWomenClick={handleWomenClick}
          />
        </div>

        {/* Sample content to enable scrolling */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-4xl font-light tracking-wider uppercase text-center">
              Luxury Collections
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  id: 1,
                  image: collection1,
                  hoverImage: collection1Hover,
                  title: 'Minimalist Tote Bags',
                  label: "Women's Handbag",
                  onClick: handleWomensHandbagClick,
                },
                {
                  id: 2,
                  image: collection2,
                  hoverImage: collection2Hover,
                  title: 'Black Leather Handbag',
                  label: "Men's Handbag",
                  onClick: handleMensHandbagClick,
                },
                {
                  id: 3,
                  image: collection3,
                  hoverImage: collection3Hover,
                  title: 'Stylish Loafers',
                  label: "Men's Shoes",
                  onClick: handleMensShoeClick,
                },
                {
                  id: 4,
                  image: collection4,
                  hoverImage: collection4Hover,
                  title: 'High-Heeled Shoes',
                  label: "Women's Shoe",
                  onClick: handleWomenShoeClick,
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer"
                  onClick={item.onClick}
                  onMouseEnter={() => setHoveredImageId(item.id)}
                  onMouseLeave={() => setHoveredImageId(null)}
                >
                  <div className="aspect-square overflow-hidden bg-gray-100 mb-3 relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-500 luxury-ease ${hoveredImageId === item.id ? 'opacity-0' : 'opacity-100'
                        }`}
                    />
                    <img
                      src={item.hoverImage}
                      alt={`${item.title} - Hover`}
                      className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-500 luxury-ease ${hoveredImageId === item.id ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                  </div>
                  <p className="text-sm font-medium tracking-wider uppercase text-center text-black">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fashion Jewelry Section */}
        <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={jewelryImage}
              alt="Fashion Jewelry"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          {/* Content */}
          <div className="relative h-full flex flex-col items-center justify-center px-6">
            {/* Small Women Button at Top */}
            <div className="absolute top-6 left-6">
              <button className="px-4 py-2 text-xs font-medium tracking-wider uppercase border border-white text-white hover:bg-white hover:text-black transition-colors luxury-ease">
                Women
              </button>
            </div>

            {/* SHOP NOW Button and FASHION JEWELRY Text */}
            <div className="flex flex-col items-center gap-6">
              <button
                onClick={handleJewelryClick}
                className="px-8 py-3 text-sm font-medium tracking-wider uppercase border-2 border-white text-white hover:bg-white hover:text-black transition-colors luxury-ease"
              >
                SHOP NOW
              </button>
              <h2 className="text-5xl md:text-7xl font-light tracking-widest uppercase text-white text-center">
                FASHION JEWELRY
              </h2>
            </div>
          </div>
        </section>

        {/* Givenchy SERVICES Section */}
        <section className="py-32 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light tracking-wider uppercase text-center mb-16">
              Givenchy SERVICES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  id: 1,
                  video: video1,
                  title: 'Book an Appointment',
                  description:
                    'Enjoy priority access to the boutique of your choice, scheduled at a time and date that suits you. Upon arrival, a dedicated Client Advisor will present a curated selection of pieces for you to try, style, and explore.',
                  link: 'Book an In-Store Appointment',
                  linkHref: '#appointment',
                },
                {
                  id: 2,
                  video: video2,
                  title: 'Personalisation',
                  description:
                    'Add a personal touch by embossing select bags, luggage, belts, leather accessories, and items from the pet collection with your initials, creating a truly one-of-a-kind piece.',
                  link: 'Complimentary Shipping',
                  linkHref: '#shipping',
                },
                {
                  id: 3,
                  video: video3,
                  title: 'Shipping & Returns',
                  description:
                    'Experience fast delivery within 1–2 business days, extended holiday returns, and effortless exchanges—always at no additional cost.',
                  link: 'Discover the Collection',
                  linkHref: '#collection',
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="group cursor-pointer flex flex-col h-full"
                >
                  <div className="relative overflow-hidden bg-black mb-4">
                    <video
                      src={item.video}
                      className="w-full h-full object-cover aspect-square"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 luxury-ease"></div>
                  </div>
                  <h3 className="text-lg font-medium tracking-wider uppercase text-black mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed text-center mb-4 flex-grow">
                    {item.description}
                  </p>
                  <a
                    href={item.linkHref}
                    className="block text-center text-sm font-medium tracking-wider uppercase text-black hover:underline transition-all luxury-ease mt-auto"
                  >
                    {item.link}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup Section with Footer */}
        <section className="bg-gray-50">
          {/* Newsletter Section */}
          <div className="py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-light tracking-wider uppercase text-black mb-4">
                SIGN UP FOR GIVENCHY UPDATES
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-8 max-w-2xl mx-auto">
                Get exclusive updates on the collection's launch, personalised
                communication and the House's latest news.
              </p>
              <button
                onClick={handleNewsletterClick}
                className="px-8 py-3 text-sm font-medium tracking-wider uppercase border-2 border-black text-black hover:bg-black hover:text-white transition-colors luxury-ease"
              >
                + Subscribe
              </button>
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </section>

        <ContactPanel isOpen={contactPanelOpen} onClose={handleCloseContact} />

        <MenuPanel isOpen={menuPanelOpen} onClose={handleCloseMenu} />

        <CartNotification
          isVisible={showCartNotification}
          onClose={handleCloseCartNotification}
        />

        <SearchOverlay isOpen={searchOverlayOpen} onClose={handleCloseSearch} onProductClick={(product) => { handleCloseSearch(); setSelectedProduct(product); }} />

        <NewsletterPanel
          isOpen={newsletterPanelOpen}
          onClose={handleCloseNewsletter}
        />
        <CartPanel
          isOpen={cartPanelOpen}
          onClose={handleCloseCartPanel}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
        <ProductDetail
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={handleCloseProductDetail}
          onAddToCart={handleAddToCart}
        />
      </div>
    </>
  );
}

export default App;