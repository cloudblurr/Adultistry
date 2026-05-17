import { requireSubscriber } from "@/lib/guards";
import StoreClient from "@/components/store/StoreClient";

export default async function StorePage() {
  await requireSubscriber();

  return <StoreClient />;
}
