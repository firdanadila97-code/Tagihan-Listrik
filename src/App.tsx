import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EnergyTips from './components/EnergyTips';
import RenewableEnergy from './components/RenewableEnergy';
import SavingsCalculator from './components/SavingsCalculator';
import ProductCatalog from './components/ProductCatalog';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import EcoChatbot from './components/EcoChatbot';
import type { ProductItem } from './data/ecoData';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [modalMode, setModalMode] = useState<'detail' | 'order'>('detail');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  const handleOpenProduct = (
    product: ProductItem,
    initialMode: 'detail' | 'order'
  ) => {
    setSelectedProduct(product);
    setModalMode(initialMode);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900">
      <Navbar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      <div
        className={`min-h-screen flex flex-col transition-[padding-left] duration-200 ease-out ${
          sidebarCollapsed ? 'lg:pl-[80px]' : 'lg:pl-[264px]'
        }`}
      >
        <main className="flex-1">
          <Hero />
          <EnergyTips />
          <RenewableEnergy />
          <SavingsCalculator />
          <ProductCatalog onOpenProduct={handleOpenProduct} />
        </main>

        <Footer />
      </div>

      <ProductModal
        product={selectedProduct}
        initialMode={modalMode}
        onClose={handleCloseModal}
      />

      <EcoChatbot />
    </div>
  );
}
