import { requireSubscriber } from "@/lib/guards";
import GalleryClient from "@/components/gallery/GalleryClient";

export default async function GalleryPage() {
  await requireSubscriber();

  return <GalleryClient />;
}
