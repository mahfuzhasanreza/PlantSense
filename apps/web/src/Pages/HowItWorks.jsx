import React from 'react';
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

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700">
            Complete Process Flow
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            How <span className="text-green-600">PlantSense</span> Works
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From image capture to cloud dashboard - seamless plant disease detection in 8 simple steps
          </p>
        </div>

        {/* Steps */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <li
              key={step.number}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${step.bgColor} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                </div>
                <span className="text-sm font-semibold text-gray-400">Step {step.number}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              <p className="text-xs text-gray-500 pt-3 mt-3 border-t border-gray-100">{step.detail}</p>
            </li>
          ))}
        </ol>

        {/* Bottom Info Panel */}
        <div className="mt-16 bg-green-700 rounded-2xl p-8 md:p-10">
          <div className="text-center text-white space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold">Complete Process in Under 2 Seconds</h3>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              From button press to dashboard update, PlantSense delivers fast disease detection with real-time feedback at every stage
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {[
                { icon: CheckCircle, label: 'Fully Automated' },
                { icon: Activity, label: 'Real-time Processing' },
                { icon: Database, label: 'Cloud Synchronized' }
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
