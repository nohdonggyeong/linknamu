import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1 shadow-[0_12px_30px_-8px_rgba(160,90,50,0.35)]">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={112}
          height={112}
          priority
          unoptimized
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-stone-800">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 [word-break:keep-all]">
        {profile.bio}
      </p>
    </header>
  );
}
