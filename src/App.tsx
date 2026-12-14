import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { Collection } from './pages/Collection';
import { ProductDetails } from './pages/ProductDetails';
import { OurStory } from './pages/OurStory';
import { Offers } from './pages/Offers';
import { Blog } from './pages/Blog';
import { BlogDetails } from './pages/BlogDetails';
import { Contact } from './pages/Contact';
import { Wishlist } from './pages/Wishlist';
import { Cart } from './pages/Cart';
import { PolicyPage } from './pages/PolicyPage';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#F1EEE4] text-[#292522]">
              <AnnouncementBar />
              <Navbar />
              <CartDrawer />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/collection/:slug" element={<Collection />} />
                  <Route path="/product/:slug" element={<ProductDetails />} />
                  <Route path="/our-story" element={<OurStory />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/journal" element={<Blog />} />
                  <Route path="/journal/:slug" element={<BlogDetails />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/policies/:slug" element={<PolicyPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
