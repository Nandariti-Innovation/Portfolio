import React, { useState } from "react";
import { tailwindMerge } from "../../Utils/tailwindMerge";
import supabase from "@/Superbase/client";
import { Loader2 } from "lucide-react";

export const ImageComponet: React.FC<propsType> = ({ source, alternative }) => {
  const [finishedUrl, setFinishedUrl] = useState<string | null>(null);
  const imageUrl = supabase.storage.from("portfolio").getPublicUrl(source).data.publicUrl || source;

  const imageLoaded = finishedUrl === imageUrl;
  return (
    <div className="relative h-full w-full">
      {!imageLoaded && (
        <div className="flex justify-center items-center h-full w-full animate-spin absolute top-0 left-0 bg-white">
          <Loader2 size={24} />
        </div>
      )}
      <img
        className={tailwindMerge(
          "h-full max-w-full object-cover transition-all",
          !imageLoaded && "blur-load",
        )}
        src={imageUrl}
        alt={alternative}
        onLoad={() => setFinishedUrl(imageUrl)}
        onError={() => setFinishedUrl(imageUrl)}
      />
    </div>
  );
};

interface propsType {
  source: string;
  alternative: string;
}
