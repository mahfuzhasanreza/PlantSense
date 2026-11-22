import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Camera, Cpu, Radio, Database, CheckCircle, Bell, Monitor, Activity } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Camera,
    title: 'Button Pressed',
    description: 'Press the button to initiate the plant leaf image capture process',
    detail: 'ESP32-CAM activates and prepares to capture high-resolution image',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    number: '02',
    icon: Bell,
    title: 'Buzzer Alerts',
    description: 'Buzzer sounds to indicate image capture has started',
    detail: 'Audio feedback confirms the system is actively capturing',
    color: 'from-yellow-500 to-yellow-600',
    bgColor: 'bg-yellow-50',
    iconColor: 'text-yellow-600'
  },
  {
    number: '03',
    icon: Monitor,
    title: 'LCD: Capturing Image',
    description: 'LCD display shows "Capturing Image" status message',
    detail: 'Real-time visual feedback on the device screen',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    number: '04',
    icon: Radio,
    title: 'Image Transfer',
    description: 'Captured image is sent from ESP32-CAM to ESP32 microcontroller',
    detail: 'Wireless transmission ensures quick data transfer',
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
    iconColor: 'text-cyan-600'
  },
  {
    number: '05',
    icon: Cpu,
    title: 'AI Processing',
    description: 'ResNet50 TFLite model runs disease detection on ESP32',
    detail: 'LCD displays "Running Disease Detection" during AI inference',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    number: '06',
    icon: Database,
    title: 'Cloud Storage',
    description: 'Detection result sent to MongoDB via Node.js server on Vercel',
    detail: 'LCD shows "Saving to Database" during POST operation',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600'
  },
  {
    number: '07',
    icon: CheckCircle,
    title: 'Result Display',
    description: 'LCD shows final result: "Healthy" or "Diseased"',
    detail: 'Green LED blinks for healthy, Red LED blinks for diseased',
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600'
  },
  {
    number: '08',
    icon: Activity,
    title: 'Web Dashboard',
    description: 'React.js dashboard retrieves and displays all detection history',
    detail: 'Access results remotely via Firebase-hosted web/mobile interface',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    iconColor: 'text-pink-600'
  }
];

const STEP_DURATION = 3500;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const reduceMotion = useReducedMotion();

  // Auto-advance only while the section is visible and not hovered
  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION);
    return () => clearTimeout(timer);
  }, [activeStep, inView, paused, reduceMotion]);

  const progress = (activeStep / (steps.length - 1)) * 100;

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center space-x-2 bg-green-100 border border-green-300 rounded-full px-4 py-2">
            <Activity className="w-4 h-4 text-green-600" />
            <span className="text-green-700 text-sm font-semibold">Complete Process Flow</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            How
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600"> Plant Sense </span>
            Works
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From image capture to cloud dashboard - experience seamless plant disease detection in 8 simple steps
          </p>
        </motion.div>

        {/* Desktop: progress stepper + step grid */}
        <div
          className="hidden lg:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Stepper */}
          <div className="relative mb-12 px-4">
            <div className="absolute top-1/2 left-4 right-4 h-0.5 -translate-y-1/2 bg-gray-200" />
            <div className="absolute top-1/2 left-4 right-4 h-0.5 -translate-y-1/2">
              <motion.div
                className="h-full bg-green-500 origin-left"
                initial={false}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
            </div>

            <div className="relative flex justify-between">
              {steps.map((step, index) => {
                const done = index < activeStep;
                const active = index === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    aria-current={active ? 'step' : undefined}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors duration-300 cursor-pointer ${
                      active
                        ? 'bg-green-600 border-green-600 text-white'
                        : done
                        ? 'bg-green-50 border-green-500 text-green-700'
                        : 'bg-white border-gray-300 text-gray-500 hover:border-green-400'
                    }`}
                  >
                    {done ? <CheckCircle className="w-5 h-5" /> : step.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step cards */}
          <motion.div
            className="grid grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {steps.map((step, index) => {
              const active = index === activeStep;
              return (
                <motion.div
                  key={step.number}
                  variants={itemVariants}
                  onClick={() => setActiveStep(index)}
                  className={`relative bg-white rounded-xl p-6 border shadow-sm cursor-pointer transition-[border-color,box-shadow] duration-300 ${
                    active ? 'border-green-500 shadow-md' : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${step.bgColor} w-12 h-12 rounded-lg flex items-center justify-center`}>
                      <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                    </div>
                    <span className={`text-sm font-semibold ${active ? 'text-green-600' : 'text-gray-400'}`}>
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>

                  <motion.div
                    initial={false}
                    animate={{ height: active ? 'auto' : 0, opacity: active ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="text-xs text-green-700 font-medium pt-3 mt-3 border-t border-gray-100">
                      {step.detail}
                    </p>
                  </motion.div>

                  {/* Per-step timer bar */}
                  {active && !paused && !reduceMotion && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-xl overflow-hidden">
                      <motion.div
                        key={`timer-${activeStep}`}
                        className="h-full bg-green-500 origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: inView ? 1 : 0 }}
                        transition={{ duration: STEP_DURATION / 1000, ease: 'linear' }}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Mobile/Tablet: vertical timeline */}
        <ol className="lg:hidden relative border-l-2 border-gray-200 ml-5 space-y-8">
          {steps.map((step) => (
            <motion.li
              key={step.number}
              className="relative pl-8"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <span className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-white border-2 border-green-500 text-green-700 text-sm font-semibold flex items-center justify-center">
                {step.number}
              </span>

              <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`${step.bgColor} p-2 rounded-lg`}>
                    <step.icon className={`w-5 h-5 ${step.iconColor}`} />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-2">{step.description}</p>
                <p className="text-xs text-gray-500">{step.detail}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Bottom Info Panel */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="text-center text-white space-y-4">
            <div className="text-3xl font-bold">Complete Process in Under 2 Seconds</div>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              From button press to dashboard update, Plant Sense delivers lightning-fast disease detection with real-time feedback at every stage
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Fully Automated</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                <Activity className="w-5 h-5" />
                <span className="font-semibold">Real-time Processing</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
                <Database className="w-5 h-5" />
                <span className="font-semibold">Cloud Synchronized</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
