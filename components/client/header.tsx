'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-xl font-bold">StoryShort AI</div>
        <nav className="flex space-x-6">
          <a href="#features" className="hover:text-gray-400">Features</a>
          <a href="#pricing" className="hover:text-gray-400">Pricing</a>
          <a href="#examples" className="hover:text-gray-400">Examples</a>
          <a href="#login" className="hover:text-gray-400">Login</a>
        </nav>
        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full">
          Get Started
        </Button>
      </div>
    </header>
  );
};

export default Header;
