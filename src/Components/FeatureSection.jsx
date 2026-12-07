import { motion } from 'framer-motion';
import { Cpu, Activity, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-8 h-8 text-teal-400" />,
    title: "AI Prescriptive Maintenance",
    desc: "Don't just predict failures. Our AI auto-generates work orders, reserves spare parts, and drafts safety protocols before the machine stops."
  },
  {
    icon: <Activity className="w-8 h-8 text-teal-400" />,
    title: "Live Digital Twin",
    desc: "Visualize real-time IoT telemetry directly on interactive 3D models. See exactly which bearing is overheating, instantly."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-teal-400" />,
    title: "Food-Tech Compliance",
    desc: "Unique hygiene correlator that flags mechanical anomalies posing direct food safety risks, ensuring 100% audit readiness."
  }
];

export default function FeatureSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent"
        >
          Engineered for Industry 4.0
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-gray-900/50 border border-gray-800 hover:border-teal-500/50 transition-all duration-300 group"
            >
              <div className="mb-6 p-4 bg-gray-800/50 rounded-2xl w-fit group-hover:bg-teal-500/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}