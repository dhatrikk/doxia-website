import { motion } from 'framer-motion';
import { Award, Clock, UserCheck, Shield } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: "Expert Doctors",
    description: "Our team consists of highly qualified and experienced medical professionals"
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock medical support for emergencies and patient care"
  },
  {
    icon: UserCheck,
    title: "Personal Care",
    description: "Individualized attention and care for every patient"
  },
  {
    icon: Shield,
    title: "Modern Technology",
    description: "State-of-the-art medical equipment and facilities"
  }
];

export function WhyChooseUs() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why Choose Us</h2>
          <p className="mt-4 text-xl text-gray-600">
            Delivering excellence in healthcare through our commitment to quality and patient care
          </p>
        </motion.div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}