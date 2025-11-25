"use client";

export default function RecentUploads({ urls }: { urls: string[] }) {
  if (!urls.length) return null;

  return (
    <div className="grid md:grid-cols-2 gap-2 p-2">
      {urls.map((url, i) =>
        url ? (
          <div key={i} className="rounded-lg overflow-hidden">
            <img src={url} alt={`Uploaded ${i + 1}`} className="size-full object-cover object-bottom hover:scale-110 duration-700 ease-out" />
          </div>
        ) : null
      )}
    </div>
  );
}
