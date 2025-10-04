"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const categories = [
  { name: "Logo", path: "/services/graphics" },
  { name: "Banners", path: "/services/banners" },
  { name: "Emotes", path: "/services/emotes" },
  { name: "Panel", path: "/services/panel" },
  { name: "Sub Badges", path: "/services/sub-badges" },
  { name: "Alerts", path: "/services/alerts" },
  { name: "Overlay", path: "/services/overlay" },
  { name: "V Tuber", path: "/services/v-tuber" },
  { name: "PNG Tuber", path: "/services/png-tuber" },
  { name: "VR Chat", path: "/services/vr-chat" },
  { name: "Stream Pack", path: "/services/stream-pack" },
];

export default function CategoriesNav() {
  const pathname = usePathname();

  return (
    <div className="w-full   sticky top-20  ">
      <div className="flex flex-wrap justify-center gap-3 p-4">
        {categories.map((cat) => (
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
