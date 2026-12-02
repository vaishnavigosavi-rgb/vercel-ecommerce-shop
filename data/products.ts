export const availableSizes = ["XS", "SM", "MD", "LG", "XL"] as const;

export const products = [
  {
    slug: "apexflow-tee-womens-4a39db",
    name: "ApexFlow Tee",
    price: 48,
    image: "/products/apexflow-tee-womens-4a39db-main-white.webp",
    color: "White",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "Crafted for women who move with intention, the ApexFlow Tee has a clean silhouette and featherlight construction that transitions effortlessly from studio to street.",
    href: "/products/apexflow-tee-womens-4a39db?Color=White&Size=XS",
  },
  {
    slug: "peakdrive-tee-mens-c8e348",
    name: "PeakDrive Tee",
    price: 48,
    image: "/products/frametrack-long-tee-mens-31c065-main-black.webp",
    color: "Red",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "Built for the grind, the PeakDrive Tee delivers a clean, streamlined silhouette for training or downtime. Available in red, grey, and blue, each colorway is designed to move with you. Minimal by design, free of logos and clutter, so the focus stays on your performance.",
    href: "/products/peakdrive-tee-mens-c8e348?Color=Red&Size=XS",
  },
  {
    slug: "swiftedge-jacket-youth-059d0c",
    name: "SwiftEdge Jacket",
    price: 168,
    image: "/products/orbitstructure-jacket-youth-21e051-main-pink.webp",
    color: "Purple",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "A lightweight layer built for active days, with a streamlined fit and easy movement from warm-up to everyday wear.",
    href: "/products/swiftedge-jacket-youth-059d0c?Color=Purple&Size=XS",
  },
  {
    slug: "peakdrift-hoodie-mens-3f384a",
    name: "PeakDrift Hoodie",
    price: 118,
    image: "/products/axismark-hoodie-womens-3dcc03-main-brown.webp",
    color: "Black",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "A soft everyday hoodie with a relaxed feel and comfortable warmth for training, travel, and downtime.",
    href: "/products/peakdrift-hoodie-mens-3f384a?Color=Black&Size=XS",
  },
  {
    slug: "paceshift-sweatshirt-youth-d605ec",
    name: "PaceShift Sweatshirt",
    price: 98,
    image: "/products/vitalmode-sweatshirt-womens-3f2c60-main-red.webp",
    color: "Orange",
    defaultSize: "XL",
    sizes: availableSizes,
    description:
      "A comfortable midweight sweatshirt designed for easy layering and all-day movement.",
    href: "/products/paceshift-sweatshirt-youth-d605ec?Color=Orange&Size=XL",
  },
  {
    slug: "swiftedge-jacket-womens-9c6581",
    name: "SwiftEdge Jacket",
    price: 168,
    image: "/products/summitstretch-jacket-womens-b9d85f-main-orange.webp",
    color: "Red",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "A lightweight performance jacket with a clean shape, comfortable movement, and versatile everyday coverage.",
    href: "/products/swiftedge-jacket-womens-9c6581?Color=Red&Size=XS",
  },
  {
    slug: "pivotprime-tee-mens-320aba",
    name: "PivotPrime Tee",
    price: 48,
    image: "/products/orbitsphere-tee-mens-d59abf-main-black.webp",
    color: "Black",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "A versatile training tee with a comfortable fit and simple design for workouts and everyday wear.",
    href: "/products/pivotprime-tee-mens-320aba?Color=Black&Size=XS",
  },
  {
    slug: "haloline-hoodie-mens-4f8675",
    name: "HaloLine Hoodie",
    price: 118,
    image: "/products/pulsechannel-hoodie-womens-1d0c68-main-pink.webp",
    color: "Blue",
    defaultSize: "XS",
    sizes: availableSizes,
    description:
      "A cozy, easy-fit hoodie made for layering before and after training or relaxing on the go.",
    href: "/products/haloline-hoodie-mens-4f8675?Color=Blue&Size=XS",
  },
] as const;

export type Product = (typeof products)[number];
