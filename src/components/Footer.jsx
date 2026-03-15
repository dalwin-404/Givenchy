import React from 'react';
import logoImage from '../asset/Givenchy SA_id1NNdwJGB_0.svg';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1 */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#contact" className="hover:opacity-70 transition-opacity luxury-ease">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#shipping" className="hover:opacity-70 transition-opacity luxury-ease">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:opacity-70 transition-opacity luxury-ease">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">
              About
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:opacity-70 transition-opacity luxury-ease">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:opacity-70 transition-opacity luxury-ease">
                  Careers
                </a>
              </li>
              <li>
                <a href="#sustainability" className="hover:opacity-70 transition-opacity luxury-ease">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">
              Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#privacy" className="hover:opacity-70 transition-opacity luxury-ease">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:opacity-70 transition-opacity luxury-ease">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:opacity-70 transition-opacity luxury-ease">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-sm font-medium tracking-wider uppercase mb-4">
              Follow Us
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#instagram" className="hover:opacity-70 transition-opacity luxury-ease">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#facebook" className="hover:opacity-70 transition-opacity luxury-ease">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#twitter" className="hover:opacity-70 transition-opacity luxury-ease">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Givenchy. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-gray-400">
              <a href="#legal" className="hover:opacity-70 transition-opacity luxury-ease">
                Legal
              </a>
              <a href="#accessibility" className="hover:opacity-70 transition-opacity luxury-ease">
                Accessibility
              </a>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="border-t border-gray-800 pt-12 mt-8 flex justify-center">
          <img
            src={logoImage}
            alt="Givenchy"
            className="w-auto h-16 md:h-20 lg:h-24 object-contain filter brightness-0 invert"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

