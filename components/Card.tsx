import Image from "next/image";

export interface ReleaseGroup {
  id: string;
  artist: string;
  title: string;
  rating: number;
  tags: string[];
  note?: string[];
}

interface Props {
  item: ReleaseGroup;
  setSelected: (item: ReleaseGroup | null) => void;
}

export default function Card({ item, setSelected }: Props) {
  return (
    <div className="hover-3d px-1" onClick={() => setSelected(item)}>
      <figure className="w-40 lg:w-50 rounded-2xl shadow-sm">
        <Image
          src={`/musicbrainz/${item.id}/front-250`}
          alt={`${item.artist} - ${item.title}`}
          width={250}
          height={250}
        />
      </figure>

      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
}
