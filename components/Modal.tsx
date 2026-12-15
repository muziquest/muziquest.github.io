import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ReleaseGroup } from "@/components/Card";
import Rating from "@/components/Rating";

interface Props {
  selected: ReleaseGroup | null;
  onClose: () => void;
}

export default function Modal({ selected, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elem = ref.current;
    if (!elem) return;

    if (selected) {
      if (!elem.open) {
        elem.showModal();
        elem.focus();
      }
    } else {
      elem.close();
    }
  }, [selected]);

  return (
    <dialog ref={ref} onClose={onClose} className="modal">
      {selected && (
        <>
          <div className="modal-box card flex flex-col overflow-hidden p-0">
            <div className="not-prose shrink-0">
              <figure>
                <Image
                  src={`/musicbrainz/${selected.id}/front-500`}
                  alt={`${selected.artist} - ${selected.title}`}
                  width={500}
                  height={500}
                  className="h-auto w-full max-h-[70vh] object-contain"
                />
              </figure>
            </div>
            <div className="card-body pt-0 min-h-0 overflow-y-auto">
              <h2 className="card-title">
                {selected.artist}
                <span className="text-neutral-content">-</span>
                <Link href={`https://listenbrainz.org/album/${selected.id}/`}>
                  {selected.title}
                </Link>
              </h2>
              <div className="mb-4 flex flex-start items-center text-center">
                <span className="mr-2 text-lg">{selected.rating} / 10</span>
                <Rating rating={selected.rating} />
              </div>
              {selected.tags.map((tag, i) => (
                <div key={i} className="badge badge-neutral">
                  {tag}
                </div>
              ))}
              {selected.note && selected.note.length > 0 && (
                <article className="prose mt-4 max-w-none">
                  {selected.note.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </article>
              )}
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button>close</button>
          </form>
        </>
      )}
    </dialog>
  );
}
