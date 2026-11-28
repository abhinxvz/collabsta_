'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

export interface CreatorCategorySlide {
  id: string
  tag: string
  category: string
  title: string
  metric: string
  image: string
  x: number
  y: number
}

export const creatorCategorySlides: CreatorCategorySlide[] = [
  {
    id: 'collaboration',
    tag: '#Collaboration',
    category: 'All',
    title: 'Brand Deals',
    metric: '593K Views',
    image: '/showcase/collaboration.jpg',
    x: 50,
    y: 12,
  },
  {
    id: 'creator',
    tag: '#Creator',
    category: 'Lifestyle',
    title: 'Original Voices',
    metric: 'Media Kits',
    image: '/showcase/creator.jpg',
    x: 19,
    y: 22,
  },
  {
    id: 'fashion',
    tag: '#Fashion',
    category: 'Fashion',
    title: 'Lookbooks',
    metric: '3.1M Likes',
    image: '/showcase/fashion.jpg',
    x: 81,
    y: 22,
  },
  {
    id: 'beauty',
    tag: '#Beauty',
    category: 'Beauty',
    title: 'Skincare',
    metric: '98.3K Views',
    image: '/showcase/beauty.jpg',
    x: 11,
    y: 52,
  },
  {
    id: 'art',
    tag: '#Art',
    category: 'Lifestyle',
    title: 'Visual Art',
    metric: '137K Views',
    image: '/showcase/art.png',
    x: 89,
    y: 52,
  },
  {
    id: 'retail',
    tag: '#Retail',
    category: 'Fashion',
    title: 'Unboxings',
    metric: 'Drops',
    image: '/showcase/retail.jpg',
    x: 31,
    y: 69,
  },
  {
    id: 'education',
    tag: '#Education',
    category: 'Education',
    title: 'EdTech',
    metric: '54.4K Likes',
    image: '/showcase/education.jpg',
    x: 69,
    y: 69,
  },
  {
    id: 'teen',
    tag: '#Teen',
    category: 'Lifestyle',
    title: 'Campus Trends',
    metric: '250K Likes',
    image: '/showcase/teen.jpg',
    x: 16,
    y: 87,
  },
  {
    id: 'dance',
    tag: '#Dance',
    category: 'Lifestyle',
    title: 'Viral Hooks',
    metric: 'Music & Reels',
    image: '/showcase/dance.jpg',
    x: 84,
    y: 87,
  },
]

const partnerChannels = [
  {
    name: 'YouTube',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  {
    name: 'Instagram Reels',
    path: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
  {
    name: 'TikTok',
    path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  },
  {
    name: 'Twitch',
    path: 'M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z',
  },
  {
    name: 'Snapchat',
    path: 'M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z',
  },
  {
    name: 'Kick',
    path: 'M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z',
  },
  {
    name: 'Shopify',
    path: 'M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z',
  },
  {
    name: 'Razorpay',
    path: 'M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z',
  },
  {
    name: 'Nemotron 3.5',
    path: 'M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z',
  },
]

export function HeroCenterpieceVisual() {
  return (
    <div className="relative mx-auto mt-8 sm:mt-12 w-full max-w-5xl px-0 sm:px-4 select-none">
      {/* Ambient violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 h-56 w-72 sm:h-72 sm:w-[440px] rounded-full bg-[#7c3aed]/35 blur-[95px]"
      />

      <div className="mx-auto max-w-2xl">
        <svg
          viewBox="0 0 640 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-full h-auto block"
          role="img"
          aria-label="Collabsta 3D creator and brand marketplace centerpiece"
        >
          <defs>
            <linearGradient id="pedestalMainTop" x1="230" y1="155" x2="410" y2="235" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="55%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="pedestalMainLeft" x1="220" y1="190" x2="320" y2="335" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5b21b6" />
              <stop offset="100%" stopColor="#14092d" />
            </linearGradient>
            <linearGradient id="pedestalMainRight" x1="320" y1="190" x2="420" y2="335" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#220d4a" />
            </linearGradient>

            <linearGradient id="pedestalLeftTop" x1="110" y1="220" x2="250" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="pedestalLeftSide" x1="115" y1="245" x2="205" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b0764" />
              <stop offset="100%" stopColor="#0f0722" />
            </linearGradient>

            <linearGradient id="pedestalRightTop" x1="390" y1="220" x2="530" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#111018" />
            </linearGradient>
            <linearGradient id="pedestalRightSide" x1="430" y1="245" x2="525" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1f1d2b" />
              <stop offset="100%" stopColor="#090710" />
            </linearGradient>

            <linearGradient id="badgeTopGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22193f" />
              <stop offset="100%" stopColor="#0d0a18" />
            </linearGradient>
            <linearGradient id="badgeDarkGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            <linearGradient id="emblemFill" x1="-35" y1="-35" x2="35" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#ddd6fe" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="glassCubeStroke" x1="250" y1="35" x2="390" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="pedestalHighlight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle connection arcs linking Creator -> Collabsta <- Brand */}
          <path
            d="M178 212 Q245 140 302 152"
            stroke="#a78bfa"
            strokeOpacity="0.38"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M462 212 Q395 140 338 152"
            stroke="#a78bfa"
            strokeOpacity="0.38"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Center Tall Purple Collabsta Pedestal */}
          <g>
            <polygon points="320,156 414,201 320,246 226,201" fill="url(#pedestalMainTop)" />
            <polygon points="226,201 320,246 320,340 226,295" fill="url(#pedestalMainLeft)" />
            <polygon points="414,201 320,246 320,340 414,295" fill="url(#pedestalMainRight)" />
            <polyline points="226,201 320,246 414,201" stroke="#ddd6fe" strokeOpacity="0.55" strokeWidth="1.2" fill="none" />
            <ellipse cx="320" cy="201" rx="72" ry="27" fill="url(#pedestalHighlight)" />
          </g>

          {/* Left Pedestal: Creator Studio & Video Reels Card */}
          <g>
            <polygon points="178,220 252,256 178,292 104,256" fill="url(#pedestalLeftTop)" />
            <polygon points="104,256 178,292 178,340 104,304" fill="url(#pedestalLeftSide)" />
            <polygon points="252,256 178,292 178,340 252,304" fill="#4c1d95" fillOpacity="0.75" />
            <polyline points="104,256 178,292 252,256" stroke="#c4b5fd" strokeOpacity="0.45" strokeWidth="1" fill="none" />

            {/* Floating Creator Storefront Isometric Badge */}
            <g>
              <rect x="122" y="180" width="112" height="62" rx="14" fill="url(#badgeTopGlass)" stroke="#a78bfa" strokeOpacity="0.55" strokeWidth="1.3" />
              <circle cx="145" cy="205" r="11" fill="#7c3aed" fillOpacity="0.35" stroke="#c4b5fd" strokeOpacity="0.6" strokeWidth="1" />
              <polygon points="142,200 151,205 142,210" fill="#ffffff" />
              <text x="163" y="203" fill="#ffffff" fontSize="10.5" fontWeight="600">Creator</text>
              <text x="163" y="216" fill="#c4b5fd" fontSize="8.5">@collabsta.bio</text>
              <rect x="134" y="226" width="88" height="6" rx="3" fill="#8b5cf6" fillOpacity="0.28" />
              <rect x="134" y="226" width="54" height="6" rx="3" fill="#a78bfa" />
            </g>
          </g>

          {/* Right Pedestal: Brand Campaign & Escrow Card */}
          <g>
            <polygon points="462,220 536,256 462,292 388,256" fill="url(#pedestalRightTop)" />
            <polygon points="388,256 462,292 462,340 388,304" fill="url(#pedestalRightSide)" />
            <polygon points="536,256 462,292 462,340 536,304" fill="#09080f" />
            <polyline points="388,256 462,292 536,256" stroke="#a78bfa" strokeOpacity="0.28" strokeWidth="1" fill="none" />

            {/* Floating Brand Brief & Escrow Isometric Badge */}
            <g>
              <rect x="406" y="180" width="112" height="62" rx="14" fill="url(#badgeDarkGlass)" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="1.3" />
              <circle cx="429" cy="205" r="11" fill="#10b981" fillOpacity="0.2" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1" />
              <path d="M424 205 l3.5 3.5 l6.5-7" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <text x="447" y="203" fill="#ffffff" fontSize="10.5" fontWeight="600">Brand Deal</text>
              <text x="447" y="216" fill="#34d399" fontSize="8.5">Escrow Protected</text>
              <rect x="418" y="226" width="88" height="6" rx="3" fill="#ffffff" fillOpacity="0.1" />
              <rect x="418" y="226" width="70" height="6" rx="3" fill="#8b5cf6" />
            </g>
          </g>

          {/* Translucent Glass Cube Housing Authentic Collabsta Twin-Wing Crest */}
          <g>
            <polyline points="320,34 320,114 250,148" stroke="#8b5cf6" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
            <line x1="320" y1="114" x2="390" y2="148" stroke="#8b5cf6" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 3" />
            <polygon points="320,34 390,68 320,102 250,68" fill="#a78bfa" fillOpacity="0.1" />
            <polygon points="250,68 320,102 320,182 250,148" fill="#7c3aed" fillOpacity="0.12" />
            <polygon points="390,68 320,102 320,182 390,148" fill="#c4b5fd" fillOpacity="0.08" />

            {/* Authentic Collabsta Twin-Wing Emblem */}
            <g transform="translate(320, 108) scale(0.9)">
              <path
                d="M-34 -34 L-20 -34 L-13 -24 L-13 -2 L0 6 L13 -2 L13 -24 L20 -34 L34 -34 L34 -17 L20 -2 L20 9 L0 21 L-20 9 L-20 -2 L-34 -17 Z"
                fill="url(#emblemFill)"
              />
              <path
                d="M0 22 L17 32 L17 41 L0 31 L-17 41 L-17 32 Z"
                fill="url(#emblemFill)"
              />
            </g>

            <polygon points="320,34 390,68 390,148 320,182 250,148 250,68" stroke="url(#glassCubeStroke)" strokeWidth="1.5" fill="none" />
            <polyline points="250,68 320,102 390,68" stroke="url(#glassCubeStroke)" strokeWidth="1.4" fill="none" />
            <line x1="320" y1="102" x2="320" y2="182" stroke="url(#glassCubeStroke)" strokeWidth="1.4" />
          </g>
        </svg>
      </div>

      {/* Trusted Channels & Tech Logo Bar with Official Monochrome Brand Logos */}
      <div className="mx-auto mt-6 sm:mt-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:gap-x-7 sm:gap-y-3 text-xs sm:text-sm font-medium text-zinc-300/90">
          {partnerChannels.map(({ name, path }) => (
            <span
              key={name}
              className="group inline-flex items-center gap-2 text-zinc-300/90 hover:text-white transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-4 w-4 text-zinc-200/85 group-hover:text-violet-300 shrink-0 transition-colors"
              >
                <path d={path} />
              </svg>
              <span>{name}</span>
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-zinc-500">
          Creators and growth teams worldwide trust <span className="text-zinc-200">Collabsta</span> for transparent storefronts and escrow-protected deals.
        </p>
      </div>
    </div>
  )
}

export function CategorySlideshowSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const activeItem = creatorCategorySlides.find((item) => item.id === hoveredId)

  const webRings = [15, 27, 40]
  const webSpokes = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324]

  return (
    <section id="categories" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <div className="pill-badge mb-4">
            <span className="violet-dot" />
            <span>Categories</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
            Creator <span className="text-violet-400">Category Web</span>
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto">
            Click any connected creator niche node to explore storefronts tailored to that vertical.
          </p>
        </div>

        {/* Desktop Interactive Spider-Web Constellation (borderless seamless blend) */}
        <div className="hidden lg:block relative h-[760px] w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.22)_0%,rgba(76,29,149,0.08)_38%,transparent_70%)]"
          />

          {/* Concentric Spider Web Rings & Radial Silk Threads with soft radial edge fade */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_88%)]"
            aria-hidden="true"
          >
            {/* Outer silk spokes (deterministic fixed-precision coordinates prevent SSR hydration drift) */}
            {webSpokes.map((deg) => {
              const rad = (deg * Math.PI) / 180
              const x2 = (50 + 54 * Math.cos(rad)).toFixed(2)
              const y2 = (50 + 54 * Math.sin(rad)).toFixed(2)
              return (
                <line
                  key={deg}
                  x1="50"
                  y1="50"
                  x2={x2}
                  y2={y2}
                  stroke="rgba(167,139,250,0.1)"
                  strokeWidth="0.16"
                />
              )
            })}

            {/* Concentric web rings */}
            {webRings.map((r) => (
              <ellipse
                key={r}
                cx="50"
                cy="50"
                rx={r * 1.05}
                ry={r}
                fill="none"
                stroke="rgba(167,139,250,0.15)"
                strokeWidth="0.18"
                strokeDasharray="0.8 0.7"
              />
            ))}

            {/* Cross-linked web ring connecting adjacent category cards */}
            <polygon
              points="50,12 81,22 89,52 84,87 69,69 31,69 16,87 11,52 19,22"
              fill="none"
              stroke="rgba(139,92,246,0.18)"
              strokeWidth="0.2"
            />

            {/* Direct silk strands from Center Hub to each Category Box */}
            {creatorCategorySlides.map((item) => {
              const isHighlighted = hoveredId === item.id
              return (
                <line
                  key={item.id}
                  x1="50"
                  y1="50"
                  x2={item.x}
                  y2={item.y}
                  stroke={isHighlighted ? '#c4b5fd' : 'rgba(139,92,246,0.34)'}
                  strokeWidth={isHighlighted ? '0.42' : '0.22'}
                />
              )
            })}
          </svg>

          {/* Glowing Center Spider-Web Hub */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center text-center">
            <div className="pulse-purple flex h-24 w-24 flex-col items-center justify-center rounded-full border border-violet-400/50 bg-[#120b24]/95 px-2 shadow-[0_0_40px_rgba(124,58,237,0.55)] backdrop-blur-xl">
              <span className="font-display text-[10px] font-bold tracking-wider text-white">
                {activeItem ? activeItem.tag : 'COLLABSTA'}
              </span>
              <span className="mt-1 text-[9px] text-violet-300 truncate max-w-[78px]">
                {activeItem ? activeItem.metric : '9 Niches'}
              </span>
            </div>
          </div>

          {/* 9 Small Compact Category Image Boxes Pinned to the Web */}
          {creatorCategorySlides.map((item) => {
            const isHighlighted = hoveredId === item.id
            return (
              <Link
                key={item.id}
                href={`/explore?category=${encodeURIComponent(item.category)}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className={`bento-card group absolute -translate-x-1/2 -translate-y-1/2 z-20 w-36 xl:w-44 overflow-hidden rounded-2xl backdrop-blur-md transition-all duration-300 ${
                  isHighlighted
                    ? 'scale-105 border-violet-400 shadow-[0_0_32px_rgba(139,92,246,0.55)] z-30'
                    : 'shadow-[0_14px_34px_rgba(0,0,0,0.65)] hover:border-violet-400/70'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={`${item.tag} - ${item.title}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b0816] via-transparent to-transparent opacity-60"
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5 px-2.5 py-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-white truncate">{item.tag}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{item.title}</p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Mobile / Tablet Responsive Spider-Web Compact Card Grid */}
        <div className="lg:hidden relative py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(124,58,237,0.18)_0%,transparent_70%)]"
          />
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {creatorCategorySlides.map((item) => (
              <Link
                key={item.id}
                href={`/explore?category=${encodeURIComponent(item.category)}`}
                className="bento-card group overflow-hidden rounded-xl transition-all"
              >
                <div className="aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={item.image}
                    alt={`${item.tag} - ${item.title}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-1 px-2.5 py-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-white truncate">{item.tag}</p>
                    <p className="text-[10px] text-zinc-400 truncate">{item.title}</p>
                  </div>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-violet-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function SpotlightShowcasePanel() {
  return (
    <section className="relative py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="violet-mesh-panel relative overflow-hidden rounded-2xl sm:rounded-[28px] p-5 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            <div className="min-w-0 lg:col-span-5 space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-widest text-violet-200/80">
                Direct Creator Infrastructure
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-tight leading-[1.15] text-white">
                Creator deals that are{' '}
                <span className="text-violet-200/80">always vetted</span> and{' '}
                <span className="text-violet-200/80">escrow-safe</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300/85 leading-relaxed">
                Replace scattered DMs and unverified rate cards with packaged creator storefronts, structured briefs, and milestone payouts powered by Razorpay and Nemotron AI.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link href="/auth/signup" className="pill-btn-white px-5 py-2.5 text-xs">
                  Launch Storefront
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-4 py-2.5 text-xs font-medium text-white hover:border-violet-300/50 transition-colors"
                >
                  Browse Creators <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              {/* Storefront checkout mockup card (clean vector/gradient preview without category artwork) */}
              <div className="min-w-0 sm:col-span-5 rounded-2xl border border-white/15 bg-white text-zinc-950 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
                      <CheckCircle2 className="h-3 w-3" /> Verified
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">@riyastudio</span>
                  </div>
                  <div className="mt-3 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-700 to-zinc-950 p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                        RK
                      </span>
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px]">
                        420K Reach
                      </span>
                    </div>
                    <p className="mt-4 text-xs font-semibold">Creator Storefront</p>
                    <p className="text-[10px] text-violet-200">collabsta.bio/riya</p>
                  </div>
                  <p className="mt-3 text-xs font-bold text-zinc-900">Reel + Story Takeover</p>
                  <p className="text-[11px] text-zinc-500">4 days turnaround · 2 revisions</p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-zinc-500">Package</p>
                    <p className="text-sm font-bold text-zinc-950">₹14,999</p>
                  </div>
                  <Link
                    href="/explore?category=Fashion"
                    className="rounded-full bg-zinc-950 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-violet-700 transition-colors"
                  >
                    Book Escrowed
                  </Link>
                </div>
              </div>

              {/* Dark glass structured deal telemetry card */}
              <div className="min-w-0 sm:col-span-7 rounded-2xl border border-white/12 bg-[#090714]/90 backdrop-blur-xl p-4 sm:p-5 font-mono text-[10px] sm:text-[11px] text-zinc-300 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      <span className="ml-2 text-[10px] text-zinc-400">deal-pipeline.json</span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] text-violet-200">
                      <Sparkles className="h-2.5 w-2.5" /> Nemotron
                    </span>
                  </div>

                  <pre className="overflow-x-auto leading-relaxed text-[11px] text-zinc-300">
{`{
  "creator": "collabsta.bio/riya",
  "niche": "#Fashion",
  "matchScore": 0.96,
  "deliverables": [
    "1x 45s IG Reel",
    "2x Story Frames"
  ],
  "escrow": {
    "provider": "razorpay",
    "status": "LOCKED_UNTIL_APPROVED"
  }
}`}
                  </pre>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] font-sans">
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" /> 100% Milestone Escrow
                  </span>
                  <span className="text-zinc-400">10% Platform Fee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const showcaseSlides = [
  {
    title: 'Creator Network',
    subtitle: 'Find support and launch deals across the Collabsta creator ecosystem.',
    links: [
      { label: 'Creator Storefronts', href: '/explore' },
      { label: 'AI Brand Matching', href: '/dashboard/brand' },
      { label: 'Verified Niches', href: '/explore' },
      { label: 'Instant Booking', href: '/auth/signup' },
      { label: 'Escrow Payouts', href: '/auth/signup' },
      { label: 'Live Analytics', href: '/dashboard/influencer' },
    ],
  },
  {
    title: 'Brand Campaigns',
    subtitle: 'Streamline deliverables, brief approvals, and tracked payouts in one hub.',
    links: [
      { label: 'Discover Influencers', href: '/explore' },
      { label: 'Fixed Packages', href: '/explore' },
      { label: 'Escrow Protection', href: '/auth/signup' },
      { label: 'Campaign Workspace', href: '/dashboard/brand' },
      { label: 'Order Tracking', href: '/dashboard/brand' },
      { label: 'Razorpay Checkout', href: '/#pricing' },
    ],
  },
]

export function EcosystemHorizonShowcase() {
  const [slideIndex, setSlideIndex] = useState(0)
  const slide = showcaseSlides[slideIndex]

  return (
    <div className="violet-mesh-panel relative mx-auto max-w-5xl overflow-hidden rounded-2xl sm:rounded-3xl px-4 py-7 sm:px-10 sm:py-14">
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => setSlideIndex((prev) => (prev === 0 ? showcaseSlides.length - 1 : prev - 1))}
          aria-label="Previous showcase slide"
          className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/45 text-zinc-200 hover:border-violet-300/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="bento-card w-full max-w-xl rounded-2xl backdrop-blur-xl p-5 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/15 text-violet-200">
              <Users className="h-4 w-4" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white">{slide.title}</h3>
            <p className="mt-1 max-w-sm text-xs text-zinc-300/85 leading-relaxed">
              {slide.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {slide.links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex min-h-[42px] items-center justify-between rounded-xl border border-violet-400/15 bg-[#120d22]/90 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200 hover:border-violet-400/50 hover:bg-[#1a1332] transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]" />
                  <span className="font-medium">{item.label}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-violet-300 transition-colors" />
              </Link>
            ))}
          </div>

          {/* Mobile slide controls */}
          <div className="mt-5 flex sm:hidden items-center justify-between gap-2 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev === 0 ? showcaseSlides.length - 1 : prev - 1))}
              aria-label="Previous showcase slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-zinc-200"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {showcaseSlides.map((s, idx) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Show ${s.title}`}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                    idx === slideIndex
                      ? 'bg-violet-600/35 text-white border border-violet-400/40'
                      : 'text-zinc-400 border border-white/10'
                  }`}
                >
                  {s.title.split(' ')[0]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % showcaseSlides.length)}
              aria-label="Next showcase slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/45 text-zinc-200"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSlideIndex((prev) => (prev + 1) % showcaseSlides.length)}
          aria-label="Next showcase slide"
          className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/12 bg-black/40 text-zinc-300 hover:border-violet-400/50 hover:text-white transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
