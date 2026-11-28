import { Mail } from "lucide-react";
import GithubIcon from "./icons/Github";
import LinkedInIcon from "./icons/LinkedIn";
import { FaHackerrank } from "react-icons/fa";

import React from "react";

const BootDevIcon = ({ className }: { className: string }) => (
  <img
    src="https://www.boot.dev/favicon.ico"
    alt=""
    className={`${className} object-contain`}
    style={{
      filter:
        "grayscale(1) sepia(1) saturate(2) hue-rotate(220deg) brightness(0.9) contrast(1.2)",
    }}
  />
);

const SocialLinkIcon: React.FC<{
  to: string;
  icon: React.ElementType<{ className: string }>;
  label: string;
  iconClassName?: string;
}> = ({ to, icon: Icon, label, iconClassName = "" }) => (
  <a
    href={to}
    target={to.startsWith("mailto:") ? undefined : "_blank"}
    rel={to.startsWith("mailto:") ? undefined : "noopener noreferrer"}
    aria-label={label}
  >
    <Icon
      className={`h-10 w-10 text-[#6e5494] hover:scale-105 transition-all active:scale-90 active:brightness-100 hover:brightness-90 dark:hover:brightness-150 ${iconClassName}`}
    />
  </a>
);

export const SocialLinks: React.FC = () => (
  <footer className="flex gap-7">
    <SocialLinkIcon
      to="https://github.com/amine-develk"
      icon={GithubIcon}
      label="GitHub"
      iconClassName="fill-current"
    />
    <SocialLinkIcon
      to="https://www.linkedin.com/in/amine-el-kraiti/"
      icon={LinkedInIcon}
      label="LinkedIn"
      iconClassName="fill-current"
    />
    <SocialLinkIcon
      to="https://www.hackerrank.com/profile/elkraitia"
      icon={FaHackerrank}
      label="HackerRank"
    />
    <SocialLinkIcon
      to="https://www.boot.dev/u/boilingairport72"
      icon={BootDevIcon}
      label="Boot.dev"
    />
    <SocialLinkIcon
      to="mailto:work.elkraiti@gmail.com"
      icon={Mail}
      label="Email"
      iconClassName="fill-none stroke-current"
    />
  </footer>
);
