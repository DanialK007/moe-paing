"use client"
import { useState } from "react";

interface UploadImageProps {
  onUpload: (urls: string[]) => void;
}

export default function UploadImage({ onUpload }: UploadImageProps) {
  const [urls, setUrls] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  async function upload(file: File) {
    const form = new FormData();
    form.append("file", file);

    setIsUploading(true);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      console.log("Upload response:", data);

      const fallbackUrl =
        data.secure_url ||
        data.url ||
        (data?.data && (data.data.secure_url || data.data.url));

      if (!fallbackUrl) {
        console.error("No URL returned from Cloudinary", data);
        setIsUploading(false);
        return;
      }

      const updatedUrls = [...urls, fallbackUrl];
      setUrls(updatedUrls);
      setUploadedUrl(fallbackUrl);

      // Call parent callback asynchronously and reload page
      setTimeout(() => {
        onUpload(updatedUrls);
        window.location.reload();
      }, 0);
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setIsUploading(false);
    }
  }

  function resetCard() {
    setSelectedFile(null);
    setUploadedUrl(null);
    setIsUploading(false);
  }

  return (
    <div className="max-w-sm mx-auto p-4 rounded-xl shadow-lg bg-white">
      {!selectedFile && !uploadedUrl && (
        <label className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">
          Choose File
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setSelectedFile(e.target.files![0])}
          />
        </label>
      )}

      {selectedFile && !uploadedUrl && (
        <div className="space-y-4 relative">
          <div className="relative w-full h-48 rounded-lg overflow-hidden group">
            <img
              src={URL.createObjectURL(selectedFile)}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <label className="absolute inset-0 flex items-center justify-center bg-white/70 cursor-pointer bg-opacity-50 opacity-0 group-hover:opacity-100 text-blue-700 font-semibold cursor-pointer transition">
              Change Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setSelectedFile(e.target.files![0])}
              />
            </label>
          </div>
          <button
            className="w-full py-2 cursor-pointer bg-blue-600 text-white rounded-md flex items-center justify-center space-x-2 hover:bg-blue-700"
            onClick={() => upload(selectedFile)}
            disabled={isUploading}
          >
            {isUploading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            <span>{isUploading ? "Uploading…" : "Upload Image"}</span>
          </button>
        </div>
      )}

      {/* {uploadedUrl && (
        <div className="space-y-4">
          <img
            src={uploadedUrl}
            alt="Uploaded"
            className="w-full h-48 object-cover rounded-lg border"
          />
          <button
            className="w-full cursor-pointer py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            onClick={resetCard}
          >
            Upload Another
          </button>
        </div>
      )} */}
    </div>
  );
}
