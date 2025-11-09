const IndustriesServed = () => {
  return (
    <div className="w-full mt-10 sm:mt-20">
      <h2 className="text-[#0d151b] dark:text-slate-50 text-[22px] font-bold leading-tight tracking-[-0.015em] px-0 pb-3 pt-5">Industries We Serve</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">directions_car</span>
          <h3 className="text-lg font-bold text-[#0d151b] dark:text-slate-50">Automotive</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-2">Precision lubricants and cleaners for automotive manufacturing and maintenance workshops.</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">train</span>
          <h3 className="text-lg font-bold text-[#0d151b] dark:text-slate-50">Railways</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-2">Durable solutions engineered for the demanding conditions of the railway industry.</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">precision_manufacturing</span>
          <h3 className="text-lg font-bold text-[#0d151b] dark:text-slate-50">Engineering</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-2">High-performance chemicals for heavy machinery and precision engineering plants.</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">gavel</span>
          <h3 className="text-lg font-bold text-[#0d151b] dark:text-slate-50">Government</h3>
          <p className="text-[#4c779a] dark:text-slate-400 text-sm mt-2">Trusted supplier for government tenders, PSUs, and public sector requirements.</p>
        </div>
      </div>
    </div>
  );
};

export default IndustriesServed;
