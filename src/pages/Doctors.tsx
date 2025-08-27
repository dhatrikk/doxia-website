import { motion } from 'framer-motion';

const doctors = [
  {
    name: "Dr. Vibekanand Kumar",
    specialty: "",
    image: "/img/doctor.png",
    description: "Director Incharge"
  }
];

export function Doctors() {
  return (
    <div className="pt-16">
      <div className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-6"
          >
            Our Medical Team
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-center max-w-3xl mx-auto"
          >
            Meet our team of experienced and dedicated healthcare professionals
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {doctors.map((doctor, index) => (
    <motion.div
      key={doctor.name}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 * index }}
      className="bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <img 
        src={doctor.image} 
        alt={doctor.name}
        className="w-full h-64 object-cover object-top"  // 👈 Added object-top
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{doctor.name}</h3>
        <p className="text-blue-600 font-medium mb-3">{doctor.specialty}</p>
        <p className="text-gray-600">{doctor.description}</p>
      </div>
    </motion.div>
  ))}
</div>

      </div>
    </div>
  );
}