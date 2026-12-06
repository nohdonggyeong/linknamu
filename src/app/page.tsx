import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-16 pt-20 sm:pt-24">
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
    </main>
  );
}
