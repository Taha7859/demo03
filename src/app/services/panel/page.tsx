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

// ✅ Panels ke liye headings (sirf static)
const priceList = [ "Premium ", "Standard ","Basic "];

export default function PanelPage() {
  const [items, setItems] = useState<GraphicItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GraphicItem | null>(null);

  useEffect(() => {
    const fetchPanels = async () => {
      setLoading(true);
      const query = `*[_type=="streamgraphics" &&
        lower(category) == "panel" &&
        lower(subType) == "static"
      ] | order(_createdAt asc){
        _id,
        title,
        "imageUrl": image.asset->url,
        subType
      }`;

      const data = await client.fetch(query);
      setItems(data);
      setLoading(false);
    };

    fetchPanels();
  }, []);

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
        {/* Grid Section */}
        {loading ? (
          <p className="text-center text-gray-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-500">No panels found</p>
        ) : (
          <div>
            {chunkArray(items, 3).map((group, groupIndex) => (
              <div key={groupIndex} className="mb-10">
                {priceList[groupIndex] && (
                  <h2 className="text-xl font-semibold text-center mb-4">
                    {priceList[groupIndex]}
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
                        className="w-full h-48 sm:h-56 lg:h-64 xl:h-80 object-cover"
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

      {/* Modal Section */}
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
