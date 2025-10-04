"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const charactercategories = [
  { name: "Anime", path: "/services/character-design" },
  { name: "Character Art", path: "/services/character-art" },
  { name: "DND", path: "/services/dnd" },
  { name: "Fury Art", path: "/services/fury-art" },
];

export default function CategoriesNav() {
  const pathname = usePathname();

  return (
    <div className="w-full   sticky top-20  ">
      <div className="flex flex-wrap justify-center gap-3 p-4">
        {charactercategories.map((cat) => (
          <Link
            key={cat.path}
            href={cat.path}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
              pathname === cat.path
                ? "bg-black text-white"
                : "bg-white text-black border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
