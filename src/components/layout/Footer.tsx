import { ArrowUp, Heart } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <a href="#home" className="back-to-top">Back to top <ArrowUp size={15} /></a>
        <p className="footer-made">Designed with care <Heart size={13} /></p>
      </div>
    </footer>
  );
}