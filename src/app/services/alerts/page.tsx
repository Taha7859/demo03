"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import CategoriesNav from "@/component/CategoriesNav";
import { X } from "lucide-react";
import Link from "next/link";
import GraphicButem from "@/component/style/button";

type GraphicItem = {
  _id: string;
  title: string;
  imageUrl: string;
  subType: string;
};

// ✅ Alerts ke liye headings
const priceMap: Record<"static" | "animated", string[]> = {
  static: ["Premium ", "Standard ","Basic " ],
  animated: ["Premium Animated ", "Standard Animated ","Basic Animated " ],
};

export default function AlertsPage() {
  const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
  const [items, setItems] = useState<GraphicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GraphicItem | null>(null);

  useEffect(() => {
    setLoading(true);
    const query = `*[_type=="streamgraphics" &&
      lower(category) == "alerts" &&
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
        {/* Toggle Buttons */}
        <div className="flex justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveSub("static")}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              activeSub === "static"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Static Alerts
          </button>

          <button
            onClick={() => setActiveSub("animated")}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              activeSub === "animated"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Animated Alerts
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <p className="text-center text-gray-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-500">No {activeSub} alerts found</p>
        ) : (
          <div>
            {chunkArray(items, 3).map((group, groupIndex) => (
              <div key={groupIndex} className="mb-10">
                {priceMap[activeSub][groupIndex] && (
                  <h2 className="text-xl font-semibold text-center mb-4">
                    {priceMap[activeSub][groupIndex]}
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {group.map((item) => (
                    <div
                      key={item._id}
                      onClick={() => setSelectedImage(item)}
                      className="border rounded-lg overflow-hidden shadow hover:scale-105 transition cursor-pointer"
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        width={600}
                        height={400}
                        className="w-full h-48 sm:h-56 lg:h-64 object-cover xl:h-80"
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
