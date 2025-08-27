import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Heart, 
  Brain, 
  Bone, 
  Baby, 
  Eye, 
  Pill, 
  FlaskConical as Pathology, 
  ShieldCheck as ICU, 
  ShieldCheck as Cancer, 
  Syringe, 
  Cloud as Stomach, 
  User as Woman, 
  Scan as XRay, 
  Hand as Physiotherapy, 
  Sun as Skin, 
  Syringe as Surgery 
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    name: "General Medicine",
    description: "Comprehensive healthcare for all general medical conditions"
  },
  {
    icon: Heart,
    name: "Cardiology (ICCU)",
    description: "Expert care for heart diseases and intensive cardiac care"
  },
  {
    icon: Brain,
    name: "Neurology",
    description: "Specialized treatment for neurological disorders"
  },
  {
    icon: Bone,
    name: "Orthopedics",
    description: "Advanced care for bone, joint, and muscle conditions"
  },
  {
    icon: Baby,
    name: "Pediatrics (NICU & PICU)",
    description: "Specialized neonatal and pediatric intensive care"
  },
  {
    icon: Stomach,
    name: "Gastroenterology",
    description: "Comprehensive treatment for digestive diseases"
  },
  {
    icon: ICU,
    name: "ICU & Emergency",
    description: "Advanced intensive care and emergency medical services"
  },
  {
    icon: Cancer,
    name: "Oncology",
    description: "Expert cancer diagnosis, treatment, and care"
  },
  {
    icon: Woman,
    name: "Gynecology & Obstetrics",
    description: "Complete women’s health and maternity care"
  },
  {
    icon: Pill,
    name: "Dental Care",
    description: "Professional dental services for all age groups"
  },
  {
    icon: Surgery,
    name: "Surgery",
    description: "General and specialized surgical treatments"
  },
  {
    icon: Eye,
    name: "Ophthalmology",
    description: "Advanced eye care and vision treatment"
  },
  {
    icon: XRay,
    name: "Radiology (X-Ray, USG, CT Scan)",
    description: "Advanced imaging and diagnostic services"
  },
  {
    icon: Physiotherapy,
    name: "Physiotherapy",
    description: "Rehabilitation and therapy for mobility and pain relief"
  },
  {
    icon: Skin,
    name: "Dermatology",
    description: "Expert skin, hair, and nail treatment"
  },
  {
    icon: Syringe,
    name: "Neurosurgery",
    description: "Surgical treatment of brain and nervous system disorders"
  },
  {
    icon: Pathology,
    name: "Pathology & Laboratory",
    description: "Comprehensive diagnostic testing and analysis"
  }
];




export function Services() {
  return (
    <div className="pt-16">
      <div className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-center max-w-3xl mx-auto"
          >
            Comprehensive healthcare services tailored to your needs
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index }}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-blue-600 mb-4">
                <service.icon className="h-12 w-12" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.name}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}