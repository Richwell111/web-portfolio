import Image from "next/image";
import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="mt-20">
      {/* Logo & Contact Info */}
      <div className="text-center">
        <Image
          src={assets.logo}
          alt="Richwell Logo"
          className="w-36 mx-auto mb-2"
        />
        <div className="w-max flex items-center gap-2 mx-auto">
          <Image src={assets.mail_icon} alt="Mail Icon" className="w-6" />
          <span>richman5253@gmail.com</span>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] py-6 mt-12">
        <p>© {new Date().getFullYear()} Richwell Antwi. All rights reserved.</p>
        <ul className="flex justify-center gap-4 mt-4 sm:mt-0">
          <li>
            <a target="_blank" href="#" className="hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a target="_blank" href="#" className="hover:underline">
              LinkedIn
            </a>
          </li>
          <li>
            <a target="_blank" href="#" className="hover:underline">
              Twitter
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
