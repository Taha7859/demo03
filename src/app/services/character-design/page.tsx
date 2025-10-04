"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import { X } from "lucide-react";
import Link from "next/link";
import GraphicButem from "@/component/style/button";
import CharacterCategoriesNav from "@/component/CharacterCategoriesNav";

type CharacterItem = {
  _id: string;
  title: string;
  imageUrl: string;
  category: string;
};

// ✅ Static price list (agar tu chaahe categorize kare to)
const priceList = ["Premium", "Standard", "Basic"];

export default function AnimePage() {
  const [items, setItems] = useState<CharacterItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<CharacterItem | null>(null);

  useEffect(() => {
    const fetchAnime = async () => {
      setLoading(true);
      const query = `*[_type=="characterDesign" && lower(category) == "anime"]
        | order(_createdAt asc){
          _id,
          title,
          "imageUrl": image.asset->url,
          category
        }`;
      const data = await client.fetch(query);
      setItems(data);
      setLoading(false);
    };

    fetchAnime();
  }, []);

  const chunkArray = (arr: CharacterItem[], size: number) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  return (
    <div className="min-h-screen bg-white">
      <CharacterCategoriesNav />

      <div className="p-6 pt-28">
        {/* Grid */}
        {loading ? (
          <p className="text-center text-gray-500">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-center text-gray-500">No Anime characters found</p>
        ) : (
          <div>
            {chunkArray(items, 3).map((group, index) => (
              <div key={index} className="mb-10">
                {priceList[index] && (
                  <h2 className="text-xl font-semibold text-center mb-4">
                    {priceList[index]}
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
