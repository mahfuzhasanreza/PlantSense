import React, { useState } from 'react';
import { Play, X, Leaf, CheckCircle, Activity, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const highlights = [
  { icon: Activity, text: 'Real-time Detection' },
  { icon: Leaf, text: 'AI-Powered Analysis' },
  { icon: CheckCircle, text: '99% Accuracy' }
];

const stats = [
  { value: '99%', label: 'Accuracy' },
  { value: '<2s', label: 'Detection Time' },
  { value: '24/7', label: 'Monitoring' }
];

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-gradient-to-b from-green-50 to-white">
      {/* Demo video modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-[90%] md:w-[700px] rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={22} />
            </button>
            <div className="aspect-video overflow-hidden rounded-lg">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/vgtTrY1KByk?si=NLcU6xW3-mOjH7ce"
                title="PlantSense demo video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
            <h3 className="mt-4 text-center text-lg font-semibold text-gray-700">
              PlantSense Demo — Detect. Protect. Grow.
            </h3>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="space-y-8">
            <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700">
              IoT-Powered Plant Health System
            </span>

            <div className="space-y-4">
              <h1 className="text-5xl font-bold leading-tight text-gray-900 md:text-6xl">
                Plant<span className="text-green-600">Sense</span>
              </h1>
              <p className="text-2xl font-semibold text-green-700 md:text-3xl">
                Detect. Protect. Grow.
              </p>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-gray-600">
              Advanced AI-powered plant disease detection system using ESP32, TensorFlow Lite, and real-time cloud monitoring. Protect your plants with instant disease detection and actionable insights.
            </p>

            <ul className="flex flex-wrap gap-3">
              {highlights.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2"
                >
                  <item.icon className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <NavLink
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-7 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-700"
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </NavLink>
              <button
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-7 py-3.5 font-semibold text-gray-800 transition-colors hover:border-green-500 hover:text-green-700"
              >
                <Play className="h-5 w-5 text-green-600" />
                Watch Demo
              </button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="hero-float rounded-2xl border border-green-100 bg-green-600 p-8 shadow-lg">
              <div className="rounded-xl bg-white p-6">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/628/628283.png"
                  alt="Plant monitoring"
                  className="h-auto w-full"
                />
              </div>
            </div>

            <div className="hero-float hero-float-delay-1 absolute -top-4 -right-4 rounded-lg border border-gray-200 bg-white p-4 shadow-md">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">Healthy</div>
                  <div className="text-xs text-gray-500">Last scan: 2m ago</div>
                </div>
              </div>
            </div>

            <div className="hero-float hero-float-delay-2 absolute -bottom-4 -left-4 rounded-lg border border-gray-200 bg-white p-4 shadow-md">
              <div className="flex items-center gap-2">
                <Activity className="h-6 w-6 text-green-600" />
                <div>
                  <div className="text-sm font-semibold text-gray-800">AI Analysis</div>
                  <div className="text-xs text-gray-500">On-device inference</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
