import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-blue-600">DOXIA</h3>
            <p className="text-gray-600">
              Providing world-class healthcare services with a focus on patient
              comfort and recovery.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/doctors"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-600">ICU & Emergency</li>
              <li className="text-gray-600">Cardiology (ICCU)</li>
              <li className="text-gray-600">Neurology & Neurosurgery</li>
              <li className="text-gray-600">Oncology (Cancer Care)</li>
              <li className="text-gray-600">Radiology (X-Ray, USG, CT Scan)</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <span className="text-gray-800 font-medium">
                  Ramdhanpur Pandooi Kothi, Near Bairagimore, Gaya 823002
                </span>
              </li>

              <li className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-800 font-medium">
                    +91 7488581857
                  </span>
                  <span className="text-gray-800 font-medium">
                    +91 9199025362
                  </span>
                </div>
              </li>

              <li className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <span className="text-gray-800 font-medium">
                  doxiamultispecialityhospital@gmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500">
            © {new Date().getFullYear()} DOXIA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
