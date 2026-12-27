
import React from "react";
import {
  HomeIcon,
  UserIcon,
  CodeIcon,
  FolderIcon,
  MailIcon,
  GithubIcon,
  LinkedinIcon,
  ArrowUpIcon
} from "./Icons";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="avs-footer">
      <div className="footer-glow"></div>

      <div className="footer-content">

        {/* Brand */}
        <div className="footer-brand-section">
          <h2>AVS<span>.</span></h2>
          <p>Building digital experiences with code & creativity.</p>
          <p className="footer-role">
            Full Stack Developer | Software Developer
          </p>
        </div>

        {/* Explore Links */}
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home"><HomeIcon /> </a>
          <a href="#about"><UserIcon /></a>
          <a href="#skills"><CodeIcon /> </a>
          <a href="#projects"><FolderIcon /> </a>
          <a href="#contact"><MailIcon /></a>
        </div>

        {/* Social Links */}
        <div className="footer-social">
          <h1>Connect With Me</h1>

          <a
            href="https://github.com/Abdulvahafsafir"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/abdul-vahaf-safir/"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon /> LinkedIn
          </a>

          <a href="mailto:abdulvahafsafir@gmail.com">
            <MailIcon /> Email
          </a>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="footer-logo">AVS.</span>
          All rights reserved.
        </p>

        <p className="footer-tagline">
          Designed & Developed with <span>♥</span> by AVS
        </p>

        <a href="#home" className="back-to-top" aria-label="Back to top">
          <ArrowUpIcon />
        </a>
      </div>

    </footer>
  );
}
