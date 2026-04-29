import { Coffee, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-coffee-950 text-coffee-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-6 h-6 text-coffee-400" />
              <span className="text-lg font-serif font-bold text-white">
                Bean & Brew
              </span>
            </div>
            <p className="text-coffee-400 text-sm leading-relaxed">
              Premium coffee beans sourced from the world's finest growing
              regions. Roasted to perfection for your daily cup.
            </p>
          </div>

          <div>
            <h3 className="text-white font-serif font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Shop All Coffee
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif font-semibold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-coffee-400" />
                hello@beanandbrew.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-coffee-400" />
                (555) 123-4567
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-coffee-400" />
                Portland, Oregon
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-800 mt-8 pt-8 text-center text-sm text-coffee-500">
          &copy; {new Date().getFullYear()} Bean & Brew. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
