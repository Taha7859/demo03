"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import CategoriesNav from "@/component/CategoriesNav";
import { X } from "lucide-react";
import Link from "next/link"; // ✅ Link import
import GraphicButem from "@/component/style/button";

type GraphicItem = {
  _id: string;
  title: string;
  imageUrl: string;
  subType: string;
};

const priceMap: Record<"static" | "animated", string[]> = {
  static: ["Premium ", "Standard ", "Basic "],
  animated: [  "Premium Animated ","Standard Animated ","Basic Animated "],
};

export default function LogoPage() {
  const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
  const [items, setItems] = useState<GraphicItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState<GraphicItem | null>(null);

  useEffect(() => {
    setLoading(true);
    const query = `*[_type=="streamgraphics" &&
      lower(category) == "logo" &&
      lower(subType) == lower($sub)
    ] | order(_createdAt asc){
      _id,
      title,
      "imageUrl": image.asset->url,
      subType
    }`;

    client.fetch(query, { sub: activeSub }).then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, [activeSub]);

  const chunkArray = (arr: GraphicItem[], size: number) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  return (
    <div className="min-h-screen bg-white">
      <CategoriesNav />

      <div className="p-6 pt-28">
        {/* Toggle */}
        <div className="flex justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveSub("static")}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              activeSub === "static"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Static Logos
          </button>

          <button
            onClick={() => setActiveSub("animated")}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              activeSub === "animated"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Animated Logos
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <p className="text-center text-gray-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-500">No {activeSub} logos found</p>
        ) : (
          <div>
            {chunkArray(items, 3).map((group, groupIndex) => (
              <div key={groupIndex} className="mb-10">
                {priceMap[activeSub][groupIndex] && (
                  <h2 className="text-xl font-bold text-center mb-4">
                    {priceMap[activeSub][groupIndex]}
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {group.map((item) => (
                     <div
                                          key={item._id}
                                          onClick={() => setSelectedImage(item)}
                                          className="relative aspect-[16/10] overflow-hidden rounded-lg shadow hover:scale-105 transition cursor-pointer"
                                        >
                                          <Image
                                            src={item.imageUrl}
                                            alt={item.title}
                                            width={600}
                                            height={400}
                                            className="w-full h-auto object-contain rounded-lg"
                                            unoptimized
                                            priority
                                            />
                    
                                        </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {/* ✅ Fixed & Improved Modal */}
{selectedImage && (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
    <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl">
      
      {/* ✅ Close Button */}
      <button
        onClick={() => setSelectedImage(null)}
        className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white rounded-full p-2 transition"
      >
        <X size={26} />
      </button>

      {/* ✅ Image Display */}
      <div className="w-full flex justify-center items-center">
        <Image
          src={selectedImage.imageUrl}
          alt={selectedImage.title}
          width={1000}
          height={700}
          className="w-full h-auto max-h-[80vh] object-contain rounded-t-2xl"
          unoptimized
        />
      </div>

      {/* ✅ Customize Button */}
      <div className="text-center py-6 bg-gray-50">
        <Link href="/recuirment" className="flex justify-center">
          <GraphicButem />
        </Link>
      </div>
    </div>
  </div>
)}
    </div>
  );
}


// using dynamic page 

// "use client";
// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { client } from "@/sanity/lib/client";
// import GraphicButem from "@/component/style/button";

// type GraphicItem = {
//   _id: string;
//   title: string;
//   imageUrl: string;
//   price: number;
//   category: string;
//   subType: string;
// };

// // ✅ Categories list
// const categories = [
//   "Logo",
//   "Banners",
//   "Emotes",
//   "Panel",
//   "Sub Badges",
//   "Alerts",
//   "Overlay",
//   "V Tuber",
//   "PNG Tuber",
//   "VR Chat",
//   "Stream Pack",
// ];

// // ✅ Prices for all categories (static + animated where available)
// const priceMap: Record<string, Partial<Record<"static" | "animated", string[]>>> = {
//   Logo: {
//     static: ["Premium Logo ($75)", "Basic Logo ($25)", "Standard Logo ($50)"],
//     animated: [
//       "Premium Animated Logo ($120)",
//       "Basic Animated Logo ($40)",
//       "Standard Animated Logo ($80)",
//     ],
//   },
//   Banners: {
//     static: ["Basic Banner ($15)", "Standard Banner ($30)", "Premium Banner ($50)"],
//     // ❌ animated removed
//   },
//   Emotes: {
//     static: ["Basic Emotes ($5)", "Standard Emotes ($10)", "Premium Emotes ($20)"],
//     animated: [
//       "Basic Animated Emotes ($10)",
//       "Standard Animated Emotes ($20)",
//       "Premium Animated Emotes ($35)",
//     ],
//   },
//   Panel: {
//     static: ["Basic Panel ($15)", "Standard Panel ($25)", "Premium Panel ($40)"],
//     animated: [
//       "Basic Animated Panel ($25)",
//       "Standard Animated Panel ($40)",
//       "Premium Animated Panel ($60)",
//     ],
//   },
//   "Sub Badges": {
//     static: ["Basic Sub Badge ($10)", "Standard Sub Badge ($20)", "Premium Sub Badge ($30)"],
//     // ❌ animated removed
//   },
//   Alerts: {
//     static: ["Basic Alert ($10)", "Standard Alert ($20)", "Premium Alert ($35)"],
//     animated: [
//       "Basic Animated Alert ($20)",
//       "Standard Animated Alert ($40)",
//       "Premium Animated Alert ($70)",
//     ],
//   },
//   Overlay: {
//     static: ["Basic Overlay ($20)", "Standard Overlay ($40)", "Premium Overlay ($70)"],
//     animated: [
//       "Basic Animated Overlay ($35)",
//       "Standard Animated Overlay ($60)",
//       "Premium Animated Overlay ($100)",
//     ],
//   },
//   "V Tuber": {
//     static: ["Basic V Tuber ($50)", "Standard V Tuber ($100)", "Premium V Tuber ($150)"],
//     animated: [
//       "Basic Animated V Tuber ($70)",
//       "Standard Animated V Tuber ($130)",
//       "Premium Animated V Tuber ($200)",
//     ],
//   },
//   "PNG Tuber": {
//     static: ["Basic PNG Tuber ($30)", "Standard PNG Tuber ($60)", "Premium PNG Tuber ($90)"],
//     animated: [
//       "Basic Animated PNG Tuber ($50)",
//       "Standard Animated PNG Tuber ($90)",
//       "Premium Animated PNG Tuber ($140)",
//     ],
//   },
//   "VR Chat": {
//     static: ["Basic VR Chat ($70)", "Standard VR Chat ($120)", "Premium VR Chat ($180)"],
//     animated: [
//       "Basic Animated VR Chat ($100)",
//       "Standard Animated VR Chat ($160)",
//       "Premium Animated VR Chat ($250)",
//     ],
//   },
//   "Stream Pack": {
//     static: ["Basic Stream Pack ($40)", "Standard Stream Pack ($70)", "Premium Stream Pack ($100)"],
//     animated: [
//     "Basic Animated Stream Pack ($60)",
//     "Standard Animated Stream Pack ($90)",
//     "Premium Animated Stream Pack ($130)",
//   ],

//   },
// };

// export default function GraphicsPage() {
//   const [activeCategory, setActiveCategory] = useState("Logo");
//   const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
//   const [items, setItems] = useState<GraphicItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     const query = `*[_type=="streamgraphics" &&
//   lower(category) == lower($cat) &&
//   lower(subType) == lower($sub)
// ] | order(_createdAt asc){
//   _id,
//   title,
//   "imageUrl": image.asset->url,
//   price,
//   category,
//   subType,
//   slug
// }`;
// ;

//     client
//       .fetch(query, { cat: activeCategory, sub: activeSub })
//       .then((data) => {
//         setItems(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Sanity fetch error:", err);
//         setLoading(false);
//       });
//   }, [activeCategory, activeSub]);

//   const handleCategoryClick = (cat: string) => {
//     setActiveCategory(cat);
//     setActiveSub("static");
//   };

//   // ✅ Split into groups of 3
//   const chunkArray = (arr: GraphicItem[], size: number) => {
//     const chunks = [];
//     for (let i = 0; i < arr.length; i += size) {
//       chunks.push(arr.slice(i, i + size));
//     }
//     return chunks;
//   };

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-4">Stream Graphics</h1>

//       {/* Categories */}
//       <div className="flex flex-wrap justify-center gap-3 mb-6">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => handleCategoryClick(cat)}
//             className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
//               activeCategory === cat
//                 ? "bg-black text-white"
//                 : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Sub-type buttons (only where animated supported) */}
//       {priceMap[activeCategory] && (
//         <div className="flex justify-center gap-3 mb-10">
//           {/* Static Button - Always show */}
//           <button
//             onClick={() => setActiveSub("static")}
//             className={`px-3 py-1 rounded-md border text-sm transition ${
//               activeSub === "static"
//                 ? "bg-black text-white"
//                 : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//             }`}
//           >
//             Static {activeCategory}
//           </button>

//           {/* Animated Button - Only show if category has animated prices */}
//           {priceMap[activeCategory].animated && (
//             <button
//               onClick={() => setActiveSub("animated")}
//               className={`px-3 py-1 rounded-md border text-sm transition ${
//                 activeSub === "animated"
//                   ? "bg-black text-white"
//                   : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//               }`}
//             >
//               Animated {activeCategory}
//             </button>
//           )}
//         </div>
//       )}

//       {/* Data display */}
//       {loading ? (
//         <p className="text-center text-gray-500">Loading…</p>
//       ) : items.length === 0 ? (
//         <p className="col-span-full text-center text-gray-500">
//           No {activeSub} {activeCategory} found
//         </p>
//       ) : (
//         <div>
//           {chunkArray(items, 3).map((group, groupIndex) => (
//             <div key={groupIndex} className="mb-10">
//               {/* ✅ Price heading */}
//               {priceMap[activeCategory] &&
//                 priceMap[activeCategory][activeSub] &&
//                 priceMap[activeCategory][activeSub]![groupIndex] && (
//                   <h2 className="text-xl font-semibold text-center mb-4">
//                     {priceMap[activeCategory][activeSub]![groupIndex]}
//                   </h2>
//                 )}

//               {/* Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {group.map((item) => (
//                   <div
//                     key={item._id}
//                     className="border rounded-lg overflow-hidden shadow hover:scale-105 transition"
//                   >
//                     <Image
//                       src={item.imageUrl}
//                       alt={item.title}
//                       width={600}
//                       height={400}
//                       className="w-full h-48 sm:h-56 lg:h-64 object-cover xl:h-80"
//                       unoptimized
//                       priority
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Bottom Button */}
      // <div className="flex justify-center mt-16">
      //   <GraphicButem />
      // </div>
//     </div>
//   );
// }






// all set 


// "use client";
// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { client } from "@/sanity/lib/client";
// import GraphicButem from "@/component/style/button";

// type GraphicItem = {
//   _id: string;
//   title: string;
//   imageUrl: string;
//   price: number;
//   category: string;
//   subType: string;
// };

// const categories = ["Logo", "Banners", "Stream Pack", "Alerts", "emotes"];

// export default function GraphicsPage() {
//   const [activeCategory, setActiveCategory] = useState("Logo");
//   const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
//   const [items, setItems] = useState<GraphicItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     const query = `*[_type=="streamgraphics" &&
//       lower(category) == lower($cat) &&
//       lower(subType) == lower($sub)
//     ]{
//       _id,
//       title,
//       "imageUrl": image.asset->url,
//       price,
//       category,
//       subType,
//       slug
//     }`;

//     client
//       .fetch(query, { cat: activeCategory, sub: activeSub })
//       .then((data) => {
//         setItems(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Sanity fetch error:", err);
//         setLoading(false);
//       });
//   }, [activeCategory, activeSub]);

//   const handleCategoryClick = (cat: string) => {
//     setActiveCategory(cat);
//     setActiveSub("static");
//   };

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-4">Stream Graphics</h1>

//       <div className="flex flex-wrap justify-center gap-3 mb-6">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             onClick={() => handleCategoryClick(cat)}
//             className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
//               activeCategory === cat
//                 ? "bg-black text-white"
//                 : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//             }`}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {(activeCategory === "Logo" || activeCategory === "Stream Pack" || activeCategory == "Alerts" || activeCategory == "emotes") && (
//         <div className="flex justify-center gap-3 mb-10">
//           <button
//             onClick={() => setActiveSub("static")}
//             className={`px-3 py-1 rounded-md border text-sm transition ${
//               activeSub === "static"
//                 ? "bg-black text-white"
//                 : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//             }`}
//           >
//             Static {activeCategory}
//           </button>
//           <button
//             onClick={() => setActiveSub("animated")}
//             className={`px-3 py-1 rounded-md border text-sm transition ${
//               activeSub === "animated"
//                 ? "bg-black text-white"
//                 : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//             }`}
//           >
//             Animated {activeCategory}
//           </button>
//         </div>
//       )}

//       {loading ? (
//         <p className="text-center text-gray-500">Loading…</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {items.map((item) => (
//             <div
//               key={item._id}
//               className="border rounded-lg overflow-hidden shadow"
//             >
              
//               <Image
//                 src={item.imageUrl}
//                 alt={item.title}
//                 width={600}
//                 height={400}
//                 className="w-full h-48 sm:h-56 lg:h-64 object-cover xl:h-80"
//                 unoptimized        
//                 priority

//               />
              
//             </div>
//           ))}

//           {items.length === 0 && (
//             <p className="col-span-full text-center text-gray-500">
//               No {activeSub} {activeCategory} found
//             </p>
//           )}
//         </div>
//       )}
//       <div className="flex justify-center mt-16">
//       <GraphicButem></GraphicButem>
       
// </div>

//     </div>
//   );
// }


// "use client";
// import { useState } from "react";
// import GraphicsGallery from "./GraphicsGallery";
// import Link from "next/link";
// import { Pencil } from "lucide-react";

// const categories = [
//   "Logo",
//   "Banners",
//   "Stream Pack",
//   "Alerts",
//   "emotes",
// ];

// export default function Home() {
//   const [activeCategory, setActiveCategory] = useState("Banners");
//   const [showLogoDropdown, setShowLogoDropdown] = useState(false);

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-2">Stream Graphics</h1>
//       <p className="text-center text-gray-500 mb-6">
//         Eye-catching banners, overlays, and alerts to level up stream
//       </p>

//       {/* Category Buttons */}
//       <div className="flex flex-wrap justify-center gap-3 mb-10">
//         {categories.map((category) => {
//           const isLogo = category === "Logo";
//           return (
//             <div
//               key={category}
//               className="relative"
//               onMouseEnter={() => isLogo && setShowLogoDropdown(true)}
//               onMouseLeave={() => isLogo && setShowLogoDropdown(false)}
//             >
//               <button
//                 onClick={() => setActiveCategory(category)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
//                   activeCategory === category
//                     ? "bg-black text-white"
//                     : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 {category}
//               </button>

//               {/* Dropdown only for Logo */}
//               {isLogo && showLogoDropdown && (
//                 <div className="absolute left-0 mt-2 w-40 rounded-md border bg-white shadow-lg z-20">
//                   <Link
//                     href="/logo/animated"
//                     className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                   >
//                     Animated Logo
//                   </Link>
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </div>

//       {/* Gallery Component */}
//       <GraphicsGallery activeCategory={activeCategory} />

//       {/* Customize Button */}
      // <Link
      //   href="/recuirment"
      //   className="flex overflow-hidden items-center text-sm font-medium
      //              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
      //              disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
      //              hover:bg-black/90 h-9 px-4 py-2 max-w-60 whitespace-pre md:flex group relative w-full
      //              justify-center gap-2 rounded-md transition-all duration-300 ease-out
      //              hover:ring-2 hover:ring-black hover:ring-offset-2"
      // >
//         <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
//         <Pencil />
//         <span className="ml-1 font-semibold">Customize Your Own Design</span>
//       </Link>
//     </div>
//   );
// }


// "use client"
// import { useState } from 'react';
// import GraphicsGallery from './GraphicsGallery';
// import Link from 'next/link';
// import { Pencil } from 'lucide-react';



// const categories = [
//   'Logo',
//   'Banners',
//   'Stream Pack',
//   'Alerts',
//   'emotes'
// ];

// export default function Home() {
//   const [activeCategory, setActiveCategory] = useState('Banners');

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-2">Stream Graphics</h1>
//       <p className="text-center text-gray-500 mb-6">
//         Eye-catching banners, overlays, and alerts to level up stream
//       </p>

//       <div className="flex flex-wrap justify-center gap-3 mb-10">
//         {categories.map((category) => (
//           <button
//             key={category}
//             onClick={() => setActiveCategory(category)}
//             className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
//               activeCategory === category
//                 ? 'bg-black text-white'
//                 : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//       </div>
      

//       <GraphicsGallery activeCategory={activeCategory} />
      
      

//          <Link
//       href="/recuirment"
//       className="flex overflow-hidden items-center text-sm font-medium
//                  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
//                  disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
//                  hover:bg-black/90 h-9 px-4 py-2 max-w-60 whitespace-pre md:flex group relative w-full
//                  justify-center gap-2 rounded-md transition-all duration-300 ease-out
//                  hover:ring-2 hover:ring-black hover:ring-offset-2"
//     >
//       <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
//        <Pencil />
//       <span className="ml-1 font-semibold">Customize Your Own Design</span>
//     </Link>
//     </div>
//   );
// }


// src/app/logos/page.tsx  (agar aap app router use kar rahe ho)

// export default async function LogosPage() {
//   const logos = await client.fetch(`*[_type == "streamgraphics"]{
//   image,
//   price,
//   category,
//   "imageUrl": image.asset->url,
//   slug
// }`)


//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
//       {logos.map((item:any) => (
//         <div key={item.slug.current} className="border p-4 rounded">
//           <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover" />
//           <h2 className="text-xl font-semibold mt-2">{item.name}</h2>
//           <p className="text-gray-600">Price: ${item.price}</p>
//         </div>
//       ))}
      
//     </div>
//   )
// }
