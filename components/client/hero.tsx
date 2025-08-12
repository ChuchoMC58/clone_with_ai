'use client';

import React from "react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-black text-white h-[calc(100vh-4rem)] flex items-center">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
        <div className="text-center md:text-left space-y-6">
          <h1 className="text-5xl font-bold md:text-7xl">
            Create viral faceless videos on Auto-Pilot
          </h1>
          <p className="text-lg md:text-xl text-gray-400">
            Create AI Videos in minutes. Our AI creation tool creates viral AI videos for you.
          </p>
          <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-6 py-3 text-lg rounded-full">
            Get Started
          </Button>
          <p className="text-sm text-gray-400">Trusted by 27,000+ creators</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="group relative">
            <img
              src="/public/cleopatra-thumbnail.jpg"
              alt="The Cleopatre Effect"
              className="rounded-lg shadow-lg group-hover:scale-105 transition-transform w-full h-auto object-cover"
            />
            <p className="mt-2 text-white font-medium">The Cleopatre Effect</p>
          </div>
          <div className="group relative">
            <img
              src="/public/everest-thumbnail.jpg"
              alt="The saddest story on Everest"
              className="rounded-lg shadow-lg group-hover:scale-105 transition-transform w-full h-auto object-cover"
            />
            <p className="mt-2 text-white font-medium">The saddest story on Everest</p>
          </div>
          <div className="group relative">
            <img
              src="/public/apollo-thumbnail.jpg"
              alt="The day Apollo 11 landed on the moon"
              className="rounded-lg shadow-lg group-hover:scale-105 transition-transform w-full h-auto object-cover"
            />
            <p className="mt-2 text-white font-medium">The day Apollo 11 landed on the moon</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
