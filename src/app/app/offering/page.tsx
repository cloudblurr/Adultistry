import { requireSubscriber } from "@/lib/guards";
import ProfileClient from "@/components/profile/ProfileClient";

export default async function OfferingPage() {
  await requireSubscriber();

  return <ProfileClient />;
}
