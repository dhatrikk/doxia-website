import { motion } from 'framer-motion';
import { Star, SquareUserRound  } from 'lucide-react';


const testimonials = [
  {
    name: "Naveen",
    role: "Patient",
    content: "I had a great experience at DOXIA Multispeciality Hospital. The doctors were professional, and the nursing staff was very caring and attentive throughout my stay."
  },
  {
    name: "Dhatrik",
    role: "Patient",
    content: "The hospital is well-maintained with modern facilities. My treatment went smoothly, and the doctors explained everything clearly and patiently."
  },
  {
    name: "Ram Ji",
    role: "Patient",
    content: "From admission to discharge, everything was well-managed. The staff was kind and professional, ensuring I felt comfortable at all times."
  }
];



export function Testimonials() {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">What Our Patients Say</h2>
          <p className="mt-4 text-xl text-gray-600">
            Real experiences from our valued patients
          </p>
        </motion.div>

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6">{testimonial.content}</p>
                <div className="flex items-center">
                <SquareUserRound className="h-12 w-12 text-gray-400" />
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}