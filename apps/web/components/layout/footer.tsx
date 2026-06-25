import Link from "next/link";
import { Car, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  product: [
    { name: "Browse Cars", href: "/cars" },
    { name: "List Your Car", href: "/register?role=owner" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Pricing", href: "/pricing" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Terms of Service", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Cancellation Policy", href: "/cancellation" },
    { name: "Insurance", href: "/insurance" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary shadow-md">
                <Car className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">TC</span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              India&apos;s trusted self-drive car rental marketplace. Rent from verified owners in your city.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="mailto:support@tc.in" className="flex items-center gap-2 hover:text-primary-500 transition-colors">
                <Mail className="h-4 w-4" />
                support@tc.in
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-2 hover:text-primary-500 transition-colors">
                <Phone className="h-4 w-4" />
                +91 12345 67890
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Available in 10+ cities
              </span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-light-border dark:border-dark-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} TC. All rights reserved.
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Made with ❤️ in India
          </p>
        </div>
      </div>
    </footer>
  );
}
