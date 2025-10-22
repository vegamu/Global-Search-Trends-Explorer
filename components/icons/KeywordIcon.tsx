
import React from 'react';

export const KeywordIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="m3 21 5-5" />
    <path d="m11.5 6.5 5 5" />
    <path d="m12 12 1-1" />
    <path d="M3 11V9a4 4 0 0 1 4-4h2" />
    <path d="M13 3h6a2 2 0 0 1 2 2v6" />
    <path d="m21 13-5 5" />
    <path d="m11 21H5a2 2 0 0 1-2-2v-6" />
  </svg>
);
