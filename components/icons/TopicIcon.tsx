
import React from 'react';

export const TopicIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3-3-4" />
        <path d="M12 2a7 7 0 0 0-7 7c0 2 1 3 3 4" />
        <path d="M12 22V2" />
        <path d="M8 12H5" />
        <path d="M19 12h-3" />
    </svg>
);
