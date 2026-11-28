import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaPlay,
  FaBookOpen,
  FaCode,
  FaDownload,
  FaReact,
  FaYoutube,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";

const VdoTutorial = () => {
  const navigate = useNavigate();

  const copyCommand = () => {
    navigator.clipboard.writeText("npm install virtual-ui-kit");
  };

  return (
    <div className="min-h-screen bg-[#120d08] text-white p-5 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-7 px-4 py-2.5 rounded-lg border border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white transition-all duration-300"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-orange-400 mb-3">
            <FaYoutube size={22} />
            <span className="text-sm font-semibold tracking-widest">
              LEARNING CENTER
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">
            Learn Vui-Kit
          </h1>

          <p className="text-gray-400 mt-3 max-w-2xl">
            Watch our introduction video to understand how Vui-Kit
            works and how to use reusable UI components in your
            React applications.
          </p>
        </div>

        {/* Main Video */}
        <div className="bg-[#1c140e] border border-orange-500/20 rounded-2xl overflow-hidden">

          <div className="aspect-video bg-black">
            <iframe
              src="https://drive.google.com/file/d/1OvcTy5JlfPA-tqgLtdcXuDTvMdCevh4C/preview"
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Introduction to Vui-Kit"
            />
          </div>

          <div className="p-5 md:p-7">

            <div className="flex items-center gap-2 text-orange-400 text-sm mb-3">
              <FaPlay />
              <span>INTRODUCTION VIDEO</span>
            </div>

            <h2 className="text-2xl font-bold">
              Introduction to Vui-Kit
            </h2>

            <p className="text-gray-400 mt-3 leading-7">
              Vui-Kit is a reusable React UI component library
              designed to help developers create modern web
              applications easily. It provides ready-to-use
              components that developers can explore, preview,
              customize and reuse in their projects.
            </p>

            <div className="flex flex-wrap gap-5 mt-6 text-sm text-gray-400">

              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500" />
                Beginner Friendly
              </div>

              <div className="flex items-center gap-2">
                <FaReact className="text-orange-400" />
                React Library
              </div>

              <div className="flex items-center gap-2">
                <FaBookOpen className="text-orange-400" />
                Complete Introduction
              </div>

            </div>
          </div>
        </div>

        {/* What You Will Learn */}
        <div className="mt-8">

          <h2 className="text-2xl font-bold mb-5">
            What You Will Learn
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            <div className="bg-[#1c140e] border border-orange-500/20 rounded-xl p-5">
              <FaBookOpen className="text-orange-400 text-2xl mb-4" />
              <h3 className="font-semibold">About Vui-Kit</h3>
              <p className="text-sm text-gray-400 mt-2">
                Understand the purpose and features of the library.
              </p>
            </div>

            <div className="bg-[#1c140e] border border-orange-500/20 rounded-xl p-5">
              <FaDownload className="text-orange-400 text-2xl mb-4" />
              <h3 className="font-semibold">Installation</h3>
              <p className="text-sm text-gray-400 mt-2">
                Learn how to install Vui-Kit using npm.
              </p>
            </div>

            <div className="bg-[#1c140e] border border-orange-500/20 rounded-xl p-5">
              <FaCode className="text-orange-400 text-2xl mb-4" />
              <h3 className="font-semibold">Using Components</h3>
              <p className="text-sm text-gray-400 mt-2">
                Learn how to import and use components in React.
              </p>
            </div>

          </div>
        </div>

        {/* Installation */}
        <div className="mt-8 bg-[#1c140e] border border-orange-500/20 rounded-2xl p-5 md:p-7">

          <h2 className="text-2xl font-bold mb-3">
            Get Started with Vui-Kit
          </h2>

          <p className="text-gray-400 text-sm mb-5">
            Install the package in your React project using the
            following command.
          </p>

          <div className="bg-black rounded-lg p-4 flex items-center justify-between gap-3">

            <code className="text-orange-400 text-sm">
              npm install virtual-ui-kit
            </code>

            <button
              onClick={copyCommand}
              className="text-orange-400 hover:text-white text-sm"
            >
              Copy
            </button>

          </div>

          <p className="text-gray-500 text-xs mt-4">
            Start building modern React applications with reusable
            UI components.
          </p>

        </div>

      </div>
    </div>
  );
};

export default VdoTutorial;
