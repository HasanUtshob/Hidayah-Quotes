import React from "react";

const Footer = ({
  title = "Hidayah Quotes",
  description = "Spreading wisdom and guidance through the beautiful teachings of Islam",
  links = [
    { text: "About", href: "#" },
    { text: "Contact", href: "#" },
    { text: "Privacy Policy", href: "#" },
    { text: "Terms of Service", href: "#" },
  ],
  copyright = "© 2024 Hidayah Quotes. All rights reserved.",
}) => {
  return (
    <footer className="footer footer-center p-10 bg-gray-800 text-white">
      <div>
        <div className="text-2xl font-bold mb-4">{title}</div>
        <p className="max-w-md opacity-80">{description}</p>
      </div>
      <div>
        <div className="grid grid-flow-col gap-4">
          {links.map((link, index) => (
            <a key={index} href={link.href} className="link link-hover">
              {link.text}
            </a>
          ))}
        </div>
      </div>
      <div>
        <p className="opacity-60">{copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
