"use client";
import { useEffect, useState } from "react";
import UploadImage from "@/components/UploadImage";
import RecentUploads from "@/components/RecentUploads";
import { AiOutlineCloudUpload } from "react-icons/ai";
import { IoClose } from "react-icons/io5";

function Hero() {
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [model, setModel] = useState<boolean>(false);
  // Fetch previous images from Cloudinary folder on mount
  useEffect(() => {
    async function fetchPhotos() {
      try {
        const res = await fetch("/api/get-photos");
        const data = await res.json();
        if (data.urls) setUploadedUrls(data.urls);
      } catch (err) {
        console.error("Failed to fetch previous photos", err);
      }
    }
    fetchPhotos();
  }, []);

  return (
    <div className="bg-[url('/img/hero.jpeg')] bg-cover bg-center bg-fixed">
      {/* hero */}
      <div className="h-screen relative">
        {/* <img
          src="img/minecraft.png"
          alt="hero"
          className="w-full h-full object-cover object-top"
        /> */}
        <div
          className="absolute z-10 top-28 left-1/2 -translate-x-1/2 text-7xl text-black/10 backdrop-bl ur-sm uppercase font-bold [--w:rgba(10,10,10,20)] 
    [-webkit-text-stroke:2px_var(--w)]"
        >
          Moe Paing Lwin
        </div>
        <div className="absolute bottom-0 left-0 z-20 w-full h-60 bg-linear-to-t from-black/70 via-70% via-black/20"></div>
      </div>

      <div className="min-h-screen bg-black/70">
        <div className="fixed z-50 top-5 right-5 bg-black text-white size-10 rounded-full border-2 border-white">
          <button
            className="size-full cursor-pointer rounded-full flex items-center justify-center"
            onClick={() => setModel(!model)}
          >
            <IoClose className={`text-2xl ${!model && "hidden"}`} />
            <AiOutlineCloudUpload className={`text-2xl ${model && "hidden"}`} />
          </button>
        </div>
        <div
          className="fixed inset-0 bg-black/20 z-40 flex items-center justify-center backdrop-blur-sm transition-opacity duration-300"
          style={{
            opacity: model ? 1 : 0,
            pointerEvents: model ? "auto" : "none",
          }}
        >
          <UploadImage onUpload={(urls) => setUploadedUrls(urls)} />
        </div>
        <RecentUploads urls={uploadedUrls} />
      </div>
    </div>
  );
}

export default Hero;
