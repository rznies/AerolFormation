import TopNavBar from './components/TopNavBar';
import HeroSection from './components/HeroSection';
import ProductCategories from './components/ProductCategories';
import IndustriesServed from './components/IndustriesServed';
import TrustCredibility from './components/TrustCredibility';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <TopNavBar />
        <main className="flex flex-col items-center w-full">
          <div className="layout-content-container flex flex-col max-w-6xl flex-1 px-4 py-5 sm:py-10">
            <HeroSection />
            <ProductCategories />
            <IndustriesServed />
            <TrustCredibility />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
