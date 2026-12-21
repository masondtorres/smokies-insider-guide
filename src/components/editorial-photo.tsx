import Image from "next/image";
import Link from "next/link";
import type { EditorialPhoto as Photo } from "@/data/editorial-photos";

export function EditorialPhoto({ photo }: { photo: Photo }) {
  return (
    <figure className="editorial-photo" data-photo={photo.file}>
      <div className="editorial-photo-frame">
        <Image src={`/images/photos/${photo.file}.webp`} alt="" fill
          sizes="(max-width: 767px) 94vw, (max-width: 1260px) 42vw, 35rem" />
      </div>
      <figcaption>
        {photo.caption} <span aria-hidden="true">·</span> <Link href="/photo-credits">{photo.credit}</Link>
      </figcaption>
    </figure>
  );
}
