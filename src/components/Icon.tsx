import React from "react";

interface IconProps {
  image: string;
  url: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-5 sm:h-6 md:h-7",
  md: "h-7 sm:h-8 md:h-9",
  lg: "h-8 sm:h-9 md:h-10 lg:h-11",
};

const Icon: React.FC<IconProps> = ({ image, url, size = "md" }) => {
  const platformName = url.includes("facebook") ? "Facebook"
    : url.includes("whatsapp") ? "WhatsApp"
    : url.includes("instagram") ? "Instagram"
    : url.includes("github") ? "GitHub"
    : "red social";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="p-1 border-0 bg-transparent cursor-pointer hover:opacity-70 hover:scale-110 transition-all duration-200 flex items-center justify-center"
      aria-label={`Visitar ${platformName}`}
      title={platformName}
    >
      <img
        src={image}
        alt={`Logo de ${platformName}`}
        className={`${sizeClasses[size]} w-auto object-contain`}
        loading="lazy"
      />
    </a>
  );
};

export default Icon;
