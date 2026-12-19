import { Expand, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import candidPhoto from "@/assets/jeannette-portrait-blackandwhite.jpg";
import meetingRoomPhoto from "@/assets/JeanetteMills-Finals-52.jpg";
import polytechnicPhoto from "@/assets/jeannette-baltimore-polytech.jpg";
import plaquePhoto from "@/assets/JeanetteMills-Finals-8.jpg";
import gardenPhoto from "@/assets/JeanetteMills-Finals-97.jpg";
import executivePortrait from "@/assets/jeannette-exec-portrait-2.jpg";

type GalleryItem = {
  src: string;
  description: string;
  caption?: string;
} & ({ kind: "photo" } | { kind: "video"; poster: string; captions?: string });

const galleryItems: GalleryItem[] = [
  {
    kind: "photo",
    src: candidPhoto,
    description: "Jeannette smiling at someone in a school hallway",
    caption: "Jeannette Mills, leadership speaker and trainer",
  },
  {
    kind: "photo",
    src: meetingRoomPhoto,
    description: "Jeannette standing beside a conference table",
    caption: "Leadership training grounded in firsthand executive experience",
  },
  {
    kind: "photo",
    src: polytechnicPhoto,
    description:
      "Jeannette behind the sign for Baltimore Polytechnic Institute",
    caption: "At her alma mater, Baltimore Polytechnic Institute",
  },
  {
    kind: "photo",
    src: plaquePhoto,
    description: "Jeannette looking at the wall of honorees at her alma mater",
    caption: "Recognized as an executive leader and advocate, class of ’84",
  },
  {
    kind: "photo",
    src: gardenPhoto,
    description: "Jeannette sitting among flowers in a garden",
    caption: "Author of the memoir Tomme’s Girl",
  },
  {
    kind: "photo",
    src: executivePortrait,
    description: "Jeannette smiling in glasses and a white shirt",
    caption: "Creator of the LEAD BOLDLY™ Leadership Workbook",
  },
];

export default function WorkGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  function openItem(item: GalleryItem) {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  }

  return (
    <section
      className="detail-section work-gallery"
      aria-labelledby="work-gallery-title"
    >
      <p className="eyebrow">Gallery</p>
      <h2 id="work-gallery-title">
        Jeannette <em>in action.</em>
      </h2>
      <ul className="work-gallery-grid">
        {galleryItems.map((item) => (
          <li key={item.src}>
            <figure>
              <button
                className="work-gallery-tile"
                type="button"
                aria-label={`View ${item.kind}: ${item.description}`}
                aria-haspopup="dialog"
                onClick={() => openItem(item)}
              >
                <img
                  src={item.kind === "photo" ? item.src : item.poster}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-gallery-icon" aria-hidden="true">
                  {item.kind === "photo" ? (
                    <Expand size={18} />
                  ) : (
                    <Play size={18} />
                  )}
                </span>
              </button>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        className="work-gallery-dialog"
        ref={dialogRef}
        aria-label="Gallery preview"
        onClose={(event) => {
          if (!event.currentTarget.open) {
            setSelectedItem(null);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="work-gallery-preview">
          <button
            className="work-gallery-close"
            type="button"
            aria-label="Close preview"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={22} aria-hidden="true" />
          </button>
          {selectedItem && (
            <figure>
              {selectedItem.kind === "photo" ? (
                <img src={selectedItem.src} alt={selectedItem.description} />
              ) : (
                <video
                  aria-label={selectedItem.description}
                  src={selectedItem.src}
                  poster={selectedItem.poster}
                  controls
                  playsInline
                  preload="metadata"
                >
                  {selectedItem.captions && (
                    <track
                      kind="captions"
                      src={selectedItem.captions}
                      srcLang="en"
                      label="English"
                    />
                  )}
                </video>
              )}
              {selectedItem.caption && (
                <figcaption>{selectedItem.caption}</figcaption>
              )}
            </figure>
          )}
        </div>
      </dialog>
    </section>
  );
}
