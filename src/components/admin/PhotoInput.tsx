"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MAX_PHOTOS } from "@/lib/project-input";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { PHOTO_BASE_URL, PHOTO_BUCKET } from "@/lib/supabase/config";
import type { Project } from "@/lib/types";

type Gallery = Project["gallery"];

type PhotoInputProps = {
  photos: Gallery;
  onChange: (update: (photos: Gallery) => Gallery) => void;
  onBusyChange: (busy: boolean) => void;
};

const MAX_EDGE = 2000;

/** Shrinks a phone photo to a web-friendly JPEG before it leaves the device. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("no canvas");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("no blob"))),
      "image/jpeg",
      0.82,
    ),
  );
}

export function PhotoInput({
  photos,
  onChange,
  onBusyChange,
}: PhotoInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<string>();
  const [error, setError] = useState<string>();

  const upload = async (files: File[]) => {
    const room = MAX_PHOTOS - photos.length;
    const batch = files.slice(0, room);
    const failed: string[] = [];
    setError(undefined);
    onBusyChange(true);
    const bucket = createBrowserSupabase().storage.from(PHOTO_BUCKET);

    for (const [i, file] of batch.entries()) {
      setProgress(`Uploading photo ${i + 1} of ${batch.length}…`);
      try {
        const path = `${crypto.randomUUID()}.jpg`;
        const { error: uploadError } = await bucket.upload(
          path,
          await shrink(file),
          { contentType: "image/jpeg", cacheControl: "31536000" },
        );
        if (uploadError) throw uploadError;
        onChange((all) => [...all, { src: PHOTO_BASE_URL + path, alt: "" }]);
      } catch {
        failed.push(file.name);
      }
    }

    setProgress(undefined);
    onBusyChange(false);
    if (failed.length)
      setError(
        `Couldn't upload ${failed.join(", ")}. Use JPG or PNG photos and try again.`,
      );
    else if (files.length > room)
      setError(`Only ${MAX_PHOTOS} photos fit, so the rest were skipped.`);
  };

  return (
    <div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-label="Choose photos"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (files.length) void upload(files);
        }}
      />
      {photos.length > 0 && (
        <ul className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo, i) => (
            <li
              key={photo.src}
              className="overflow-hidden rounded-lg border border-line"
            >
              <div className="relative aspect-[8/5] bg-ash">
                <Image
                  src={photo.src}
                  alt={`Photo ${i + 1}`}
                  fill
                  sizes="16rem"
                  className="object-cover"
                />
                {i === 0 && (
                  <span className="absolute left-2 top-2 rounded bg-ember px-2 py-0.5 text-sm font-semibold text-white">
                    Main
                  </span>
                )}
              </div>
              <div className="flex justify-between px-1 text-sm font-semibold">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() =>
                    onChange((all) => [
                      photo,
                      ...all.filter((p) => p.src !== photo.src),
                    ])
                  }
                  className="min-h-11 px-2 disabled:invisible"
                >
                  Make main
                </button>
                <button
                  type="button"
                  aria-label={`Remove photo ${i + 1}`}
                  onClick={() =>
                    onChange((all) => all.filter((p) => p.src !== photo.src))
                  }
                  className="min-h-11 px-2 text-red-700"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        disabled={Boolean(progress) || photos.length >= MAX_PHOTOS}
        onClick={() => input.current?.click()}
        className="btn btn-line w-full disabled:opacity-50 sm:w-auto"
      >
        {progress ?? (photos.length ? "Add more photos" : "Choose photos")}
      </button>
      <p
        role="alert"
        className="mt-2 text-sm font-medium text-red-700 empty:hidden"
      >
        {error}
      </p>
    </div>
  );
}
