import productLubricants from '../assets/images/product-lubricants.png';
import productRustPreventives from '../assets/images/product-rust-preventives.png';
import productCoolants from '../assets/images/product-coolants.png';
import productCleaningSolutions from '../assets/images/product-cleaning-solutions.png';

const ProductCategories = () => {
  return (
    <div className="w-full mt-10 sm:mt-20">
      <h2 className="text-[#0d151b] dark:text-slate-50 text-[22px] font-bold leading-tight tracking-[-0.015em] px-0 pb-3 pt-5">Our Product Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-0">
        <div className="flex flex-col gap-3 pb-3">
          <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style={{ backgroundImage: `url(${productLubricants})` }}></div>
          <div>
            <p className="text-[#0d151b] dark:text-slate-50 text-base font-medium leading-normal">High-Performance Lubricants</p>
            <p className="text-[#4c779a] dark:text-slate-400 text-sm font-normal leading-normal">Engineered for maximum efficiency and equipment longevity.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pb-3">
          <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style={{ backgroundImage: `url(${productRustPreventives})` }}></div>
          <div>
            <p className="text-[#0d151b] dark:text-slate-50 text-base font-medium leading-normal">Advanced Rust Preventives</p>
            <p className="text-[#4c779a] dark:text-slate-400 text-sm font-normal leading-normal">Protecting your valuable assets from corrosion and wear.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pb-3">
          <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style={{ backgroundImage: `url(${productCoolants})` }}></div>
          <div>
            <p className="text-[#0d151b] dark:text-slate-50 text-base font-medium leading-normal">Efficient Industrial Coolants</p>
            <p className="text-[#4c779a] dark:text-slate-400 text-sm font-normal leading-normal">Optimizing machinery performance with superior heat management.</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 pb-3">
          <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg" style={{ backgroundImage: `url(${productCleaningSolutions})` }}></div>
          <div>
            <p className="text-[#0d151b] dark:text-slate-50 text-base font-medium leading-normal">Powerful Cleaning Solutions</p>
            <p className="text-[#4c779a] dark:text-slate-400 text-sm font-normal leading-normal">Specialized formulas to tackle the toughest industrial grime.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCategories;
