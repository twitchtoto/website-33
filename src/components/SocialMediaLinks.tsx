'use client';

import { ExternalLink } from 'lucide-react';

interface SocialLink {
  name: string;
  url: string;
  icon: string;
  bgColor: string;
  hoverColor: string;
}

// Default social media links - easily editable
const defaultSocialLinks: SocialLink[] = [
  {
    name: "Telegram",
    url: "https://t.me/yourgroup", // Edit this URL
    icon: "M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.55-1.1.55-.72 0-.6-.27-.84-.95L6.3 13.7l-5.45-1.7c-1.18-.35-1.19-1.16.26-1.75l21.26-8.2c.97-.43 1.9.24 1.53 1.73z",
    bgColor: "bg-[#26A5E4]",
    hoverColor: "hover:bg-[#1d8bc4]"
  },
  {
    name: "Discord",
    url: "https://discord.gg/yourserver", // Edit this URL
    icon: "M19.54 5.34A17.5 17.5 0 0 0 15.89 4l-.18.32c1.76.54 2.7 1.34 2.7 1.34-1.18-.61-2.32-.93-3.41-1.05a12.38 12.38 0 0 0-2.32 0C11.6 4.04 10.46 4.36 9.28 4.97c0 0 .94-.8 2.7-1.34L11.8 4A17.5 17.5 0 0 0 8.16 5.34C4.9 10.06 5.7 14.65 5.7 14.65a9.1 9.1 0 0 0 3.2 1.6l.66-.9c-1.16-.35-2.03-1.08-2.03-1.08l.32.18c.02.01.03.02.05.03 0 0 .02 0 .02.02 1.28.71 2.68 1.14 4.19 1.14s2.91-.43 4.19-1.14h.02l.07-.05s-.86.74-2.03 1.08l.66.9a9.1 9.1 0 0 0 3.2-1.6s.8-4.59-2.46-9.31ZM9.85 12.8c-.65 0-1.19-.6-1.19-1.33 0-.73.52-1.33 1.19-1.33.67 0 1.21.6 1.19 1.33 0 .73-.52 1.33-1.19 1.33Zm4.3 0c-.65 0-1.19-.6-1.19-1.33 0-.73.52-1.33 1.19-1.33s1.19.6 1.19 1.33c0 .73-.52 1.33-1.19 1.33Z",
    bgColor: "bg-[#5865F2]",
    hoverColor: "hover:bg-[#4752c4]"
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@yourchannel", // Edit this URL
    icon: "M23.5 6.2s-.23-1.62-.94-2.34c-.9-.94-1.9-.95-2.37-1C16.9 2.5 12 2.5 12 2.5h-.01s-4.9 0-8.19.36c-.47.05-1.47.06-2.37 1C-.23 4.58 0 6.2 0 6.2S.23 7.82.94 8.54c.9.94 2.1.91 2.63 1.01C5.3 9.78 12 9.82 12 9.82s4.9 0 8.19-.36c.47-.05 1.47-.06 2.37-1 .71-.72.94-2.34.94-2.34s.23-1.62-.94-2.34c-.9-.94-1.9-.95-2.37-1C16.9 8.3 12 8.3 12 8.3s-6.7-.04-8.43.33c-.53.1-1.73.07-2.63 1.01C-.23 10.4 0 12.02 0 12.02ZM9.55 7.33V4.9l3.81 1.22-3.81 1.21Z",
    bgColor: "bg-[#FF0000]",
    hoverColor: "hover:bg-[#cc0000]"
  },
  {
    name: "Facebook",
    url: "https://facebook.com/yourpage", // Edit this URL
    icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    bgColor: "bg-[#1877F2]",
    hoverColor: "hover:bg-[#166fe5]"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/youraccount", // Edit this URL
    icon: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z",
    bgColor: "bg-[#1DA1F2]",
    hoverColor: "hover:bg-[#1a91da]"
  },
  {
    name: "Instagram",
    url: "https://instagram.com/youraccount", // Edit this URL
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    bgColor: "bg-gradient-to-r from-[#405DE6] via-[#5851DB] via-[#833AB4] via-[#C13584] via-[#E1306C] to-[#FD1D1D]",
    hoverColor: "hover:scale-105"
  }
];

interface SocialMediaLinksProps {
  links?: SocialLink[];
  showLabels?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function SocialMediaLinks({ 
  links = defaultSocialLinks, 
  showLabels = false,
  size = 'md',
  className = ""
}: SocialMediaLinksProps) {
  
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map((social) => (
        <div key={social.name} className="flex flex-col items-center gap-2">
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`
              ${sizeClasses[size]} 
              ${social.bgColor} 
              ${social.hoverColor}
              rounded-full 
              flex 
              items-center 
              justify-center 
              transition-all 
              duration-200 
              group
              shadow-lg
              hover:shadow-xl
              hover:-translate-y-0.5
            `}
            aria-label={`Visit our ${social.name}`}
          >
            <svg 
              className={`${iconSizes[size]} text-white fill-current`} 
              viewBox="0 0 24 24"
            >
              <path d={social.icon} />
            </svg>
            <ExternalLink className="w-2 h-2 text-white/70 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          {showLabels && (
            <span className="text-xs text-neutral-300 dark:text-neutral-400 font-medium">
              {social.name}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

// Export the default links for easy editing
export { defaultSocialLinks };
export type { SocialLink };
