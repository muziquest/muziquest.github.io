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
          <div className="modal-box card p-0">
            <figure className="not-prose">
              <Image
                src={`/musicbrainz/${selected.id}/front-500`}
                alt={`${selected.artist} - ${selected.title}`}
                width={500}
                height={500}
              />
            </figure>
            <div className="card-body pt-0">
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
