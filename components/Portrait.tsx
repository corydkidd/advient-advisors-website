import Image from 'next/image';
// To swap the portrait: replace public/images/cory-kidd-headshot.jpg with the new
// photo (same filename). Width and height are read from the file automatically,
// so any straight, uncropped portrait works without code changes.
import portrait from '@/public/images/cory-kidd-headshot.jpg';

export default function Portrait() {
  return (
    <figure>
      <Image
        src={portrait}
        alt="Portrait of Cory Kidd"
        sizes="(min-width: 1024px) 420px, 100vw"
        className="w-full h-auto"
        priority
      />
      <figcaption className="mt-3 font-ui text-web-caption text-slate">
        Cory Kidd, Ph.D. · Principal, Advient Advisors
      </figcaption>
    </figure>
  );
}
