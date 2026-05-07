"use client";
import React, { useState } from 'react';
import Header from './Header';
import Link from 'next/link';
import { Mail, Phone, MapPin, X, User, Truck, ShieldCheck, FileText, Package, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { currentUser } = useAuth();
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (name) => setActiveModal(name);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F5F7FA' }}>
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Brand & Social Media */}
            <div>
              <h3 className="text-white font-bold text-lg mb-3">Gaab Solutions Ltd</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                Your trusted online store for electronics, computers, and accessories. Delivering quality products across Kenya.
              </p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/people/Gaab-solutions-LTD/61580876740265/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors" aria-label="Facebook">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="https://www.instagram.com/gaab_solutions_ltd" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors" aria-label="Instagram">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@gaabsolutions" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors" aria-label="TikTok">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                </a>
              </div>
            </div>

            {/* My Account */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">My Account</h3>
              {currentUser ? (
                <div className="space-y-3 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <User size={16} className="text-green-500 shrink-0" />
                    <div>
                      <p className="text-white font-medium">{currentUser.name || currentUser.displayName || 'User'}</p>
                      <p className="text-xs text-gray-500">{currentUser.email}</p>
                    </div>
                  </div>
                  <Link href="/" className="block hover:text-green-500 transition-colors text-sm">
                    My Orders
                  </Link>
                  <button onClick={() => openModal('track')} className="block hover:text-green-500 transition-colors text-sm text-left">
                    Track Order
                  </button>
                  <button onClick={() => openModal('returns')} className="block hover:text-green-500 transition-colors text-sm text-left">
                    Returns & Refunds
                  </button>
                  <button onClick={() => openModal('faqs')} className="block hover:text-green-500 transition-colors text-sm text-left">
                    FAQs
                  </button>
                </div>
              ) : (
                <div className="space-y-3 text-sm">
                  <p className="text-gray-400">Sign in to access your orders, track deliveries, and manage returns.</p>
                  <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors text-sm">
                    Sign In Now
                  </Link>
                </div>
              )}
            </div>

            {/* Customer Care Info */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Customer Care</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button onClick={() => openModal('returns')} className="hover:text-green-500 transition-colors text-left w-full">
                    Returns & Refunds Policy
                  </button>
                </li>
                <li>
                  <button onClick={() => openModal('track')} className="hover:text-green-500 transition-colors text-left w-full">
                    Track Your Order
                  </button>
                </li>
                <li>
                  <button onClick={() => openModal('faqs')} className="hover:text-green-500 transition-colors text-left w-full">
                    Frequently Asked Questions
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Contact Us</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="text-green-500 shrink-0 mt-0.5" />
                  <span className="text-gray-400">Jamia Plaza, Ground Floor – next to Jamia Mosque, Nairobi CBD</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-green-500 shrink-0" />
                  <a href="tel:+254704434364" className="text-gray-400 hover:text-green-500 transition-colors">+254 704 434 364</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} className="text-green-500 shrink-0" />
                  <a href="mailto:abdirizakarale3@gmail.com" className="text-gray-400 hover:text-green-500 transition-colors">abdirizakarale3@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <span>© {new Date().getFullYear()} Gaab Solutions Ltd. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Returns & Refunds Modal */}
      {activeModal === 'returns' && (
        <Modal onClose={closeModal}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-600/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="text-green-600" size={22} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Returns & Refunds Policy</h2>
          </div>
          <div className="space-y-4 text-sm text-gray-700">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                <ShieldCheck size={16} />
                Refund Timeline
              </h3>
              <p className="text-green-700">
                We process refunds within <strong>10 business days</strong> after the returned item has been received and inspected at our store. Once approved, your funds will be sent back to your original payment method.
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <Package size={16} />
                Return Window
              </h3>
              <p className="text-blue-700">
                Damaged or defective products may be returned within <strong>7 days</strong> of delivery. After this period, we are unable to accept returns for any reason.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
                <FileText size={16} />
                Important Conditions
              </h3>
              <ul className="text-amber-700 space-y-1.5 list-disc list-inside">
                <li>Products must be <strong>unused, unopened, and in original packaging</strong>.</li>
                <li>We <strong>do not accept returns</strong> if the product has been used or tampered with.</li>
                <li>Only <strong>internal hardware issues</strong> (defects, malfunctions) are eligible for return — not buyer's remorse or change of mind.</li>
                <li>Refunds are issued to the <strong>original payment method</strong> only.</li>
                <li>You will receive a confirmation email once your return is approved.</li>
                <li>Shipping costs for returns are the responsibility of the buyer unless the item arrived damaged.</li>
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-bold text-red-800 mb-2">⚠ Non-Returnable Items</h3>
              <ul className="text-red-700 space-y-1.5 list-disc list-inside">
                <li>Opened consumables (ink, toner, cables)</li>
                <li>Software licenses once activated</li>
                <li>Items with visible signs of use or wear</li>
                <li>Products returned without original receipt or order ID</li>
              </ul>
            </div>
          </div>
        </Modal>
      )}

      {/* Track Order Modal */}
      {activeModal === 'track' && (
        <Modal onClose={closeModal}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-600/10 rounded-full flex items-center justify-center">
              <Truck className="text-green-600" size={22} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Track Your Order</h2>
          </div>
          <div className="space-y-4 text-sm text-gray-700">
            <p>
              When you place an order, you will receive a unique <strong>Order Tracking ID</strong> via email. Use this ID below to check the status of your delivery in real-time.
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-2">How to find your Tracking ID:</h3>
              <ul className="space-y-1.5 list-disc list-inside text-gray-600">
                <li>Check your <strong>order confirmation email</strong></li>
                <li>Log in to your account and go to <strong>My Orders</strong></li>
                <li>The ID format looks like: <code className="bg-gray-200 px-1.5 py-0.5 rounded text-green-700 font-mono">GAB-2026-XXXXX</code></li>
              </ul>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Enter your Tracking ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. GAB-2026-00123"
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-600 focus:border-green-600 outline-none"
                />
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-2 rounded-md transition-colors text-sm">
                  Track
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              If you cannot find your Tracking ID, please contact us at <a href="tel:+254704434364" className="text-green-600 hover:underline">+254 704 434 364</a> with your order details.
            </p>
          </div>
        </Modal>
      )}

      {/* FAQs Modal */}
      {activeModal === 'faqs' && (
        <Modal onClose={closeModal}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-600/10 rounded-full flex items-center justify-center">
              <FileText className="text-green-600" size={22} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            <FAQItem question="How do I place an order?" answer="Browse our products, add items to your cart, and proceed to checkout. You can sign in or checkout as a guest. We accept various payment methods including M-Pesa." />
            <FAQItem question="How long does delivery take?" answer="Delivery within Nairobi CBD takes 1-2 business days. Other regions in Kenya may take 2-5 business days depending on location." />
            <FAQItem question="What is the Order Tracking ID?" answer="Every order placed with Gaab Solutions is assigned a unique tracking ID in the format GAB-2026-XXXXX. You'll receive this via email after purchase. Use it to monitor your delivery status." />
            <FAQItem question="Can I return a product?" answer="Yes, but only within 7 days of delivery and only if the product has an internal hardware defect. Products must be unused and in original packaging. We do not accept returns based on change of mind." />
            <FAQItem question="How do refunds work?" answer="Refunds are processed within 10 business days after we receive and inspect the returned item. Funds are sent back to your original payment method." />
            <FAQItem question="Do you offer warranty on products?" answer="Yes, all electronics come with the manufacturer's warranty. Warranty terms vary by product and brand. Contact us for specific warranty details." />
            <FAQItem question="How can I contact support?" answer="You can reach us via phone at +254 704 434 364, email at abdirizakarale3@gmail.com, or visit us at Jamia Plaza, Ground Floor, Nairobi CBD." />
          </div>
        </Modal>
      )}
    </div>
  );
};

/* Modal wrapper */
const Modal = ({ onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
    <div className="fixed inset-0 bg-black/50" />
    <div
      className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 z-10"
      onClick={(e) => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Close modal">
        <X size={22} />
      </button>
      {children}
    </div>
  </div>
);

/* FAQ accordion item */
const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 transition-colors text-sm"
      >
        <span>{question}</span>
        <svg className={`w-4 h-4 shrink-0 ml-3 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
          {answer}
        </div>
      )}
    </div>
  );
};

export default Layout;
