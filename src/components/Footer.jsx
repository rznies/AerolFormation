const Footer = () => {
  return (
    <footer className="w-full bg-slate-100 dark:bg-slate-900 text-[#4c779a] dark:text-slate-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-[#0d151b] dark:text-slate-50 mb-4">Aerol Formulations</h3>
            <p className="text-sm">Your trusted partner in advanced industrial chemical solutions. Proudly serving India since 1989.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0d151b] dark:text-slate-200 tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-primary dark:hover:text-primary" href="#">Products</a></li>
              <li><a className="hover:text-primary dark:hover:text-primary" href="#">About Us</a></li>
              <li><a className="hover:text-primary dark:hover:text-primary" href="#">Contact</a></li>
              <li><a className="hover:text-primary dark:hover:text-primary" href="#">Resources</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0d151b] dark:text-slate-200 tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start"><span className="material-symbols-outlined text-base mr-2 mt-0.5">location_on</span><span>123 Industrial Area, New Delhi, India</span></li>
              <li className="flex items-center"><span className="material-symbols-outlined text-base mr-2">mail</span><a className="hover:text-primary dark:hover:text-primary" href="mailto:info@aerol.com">info@aerol.com</a></li>
              <li className="flex items-center"><span className="material-symbols-outlined text-base mr-2">call</span><a className="hover:text-primary dark:hover:text-primary" href="tel:+911234567890">+91 123 456 7890</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#0d151b] dark:text-slate-200 tracking-wider uppercase mb-4">Newsletter</h3>
            <p className="text-sm mb-3">Stay updated with our latest products and industry news.</p>
            <form className="flex">
              <input className="w-full rounded-l-md border-slate-300 dark:border-slate-600 dark:bg-slate-800 text-sm focus:ring-primary focus:border-primary" placeholder="Your email" type="email" />
              <button className="bg-primary text-white px-4 rounded-r-md hover:bg-primary/90 transition-colors">Sign Up</button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2024 Aerol Formulations Pvt Ltd. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a className="hover:text-primary dark:hover:text-primary" href="#">Privacy Policy</a>
            <a className="hover:text-primary dark:hover:text-primary" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
