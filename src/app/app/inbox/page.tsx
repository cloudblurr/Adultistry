import { requireSubscriber } from "@/lib/guards";
import InboxClient from "@/components/inbox/InboxClient";

export default async function InboxPage() {
  await requireSubscriber();

  return <InboxClient />;
}
