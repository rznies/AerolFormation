import logoMsme from '../assets/images/logo-msme.png';
import logoIso from '../assets/images/logo-iso.png';
import logoMakeInIndia from '../assets/images/logo-make-in-india.png';
import logoGem from '../assets/images/logo-gem.png';

const TrustCredibility = () => {
  return (
    <div className="w-full mt-10 sm:mt-20 p-8 bg-white dark:bg-slate-800 rounded-lg">
      <h2 className="text-center text-[#0d151b] dark:text-slate-50 text-[22px] font-bold leading-tight tracking-[-0.015em] mb-8">Committed to Quality and Excellence</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-4xl mb-3">verified</span>
          <h3 className="font-bold text-lg text-[#0d151b] dark:text-slate-50">Certified Quality</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-1">An ISO 9001:2015 certified company, ensuring the highest standards in every product.</p>
        </div>
        <div className="flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-4xl mb-3">science</span>
          <h3 className="font-bold text-lg text-[#0d151b] dark:text-slate-50">Continuous Innovation</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-1">Our in-house R&D lab pioneers new formulations to meet evolving industry needs.</p>
        </div>
        <div className="flex flex-col items-center">
          <span className="material-symbols-outlined text-primary text-4xl mb-3">support_agent</span>
          <h3 className="font-bold text-lg text-[#0d151b] dark:text-slate-50">Expert Support</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-1">Dedicated technical consultation to help you find the perfect solution for your application.</p>
        </div>
      </div>
      <div className="mt-12 flex justify-center items-center gap-8 flex-wrap">
        <img alt="MSME Certified Logo" className="h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" src={logoMsme} />
        <img alt="ISO 9001 Certified Logo" className="h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" src={logoIso} />
        <img alt="Make in India Logo" className="h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" src={logoMakeInIndia} />
        <img alt="Government e Marketplace Partner Logo" className="h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all" src={logoGem} />
      </div>
    </div>
  );
};

export default TrustCredibility;
