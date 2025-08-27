import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Brain, Scan } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: ShieldCheck, // ICU & Emergency
    name: "ICU & Emergency",
    description: "Critical care for life-threatening injuries, emergencies, and intensive monitoring."
  },
  {
    icon: Heart, // Cardiology
    name: "Cardiology (ICCU)",
    description: "Advanced heart care for cardiovascular diseases and emergencies."
  },
  {
    icon: Brain, // Neurology & Neurosurgery
    name: "Neurology & Neurosurgery",
    description: "Expert treatment for brain and nervous system conditions."
  },
  {
    icon: Scan, // Radiology
    name: "Radiology (X-Ray, USG, CT Scan)",
    description: "High-precision imaging for accurate disease detection and diagnosis."
  }
];

export function FeaturedServices() {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Featured Services</h2>
          <p className="mt-4 text-xl text-gray-600">
            Providing exceptional healthcare services with a focus on patient comfort
          </p>
        </motion.div>

        <div className="mt-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
  {services.map((service, index) => (
    <motion.div
      key={service.name}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="relative group"
    >
      <div className="relative bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="text-blue-600 mb-4">
          <service.icon className="h-12 w-12" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
        <p className="text-gray-600 flex-grow">{service.description}</p>
      </div>
    </motion.div>
  ))}
</div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-300"
            >
              View All Services
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}