// 더미 데이터입니다. 실제 내용은 나중에 이 파일만 수정하면 됩니다.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export const profile: Profile = {
  name: "노개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에관심이 많아요",
  imageUrl: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/nohdonggyeong",
    emoji: "🐙",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/nohdonggyeong/",
    emoji: "💼",
  },
  {
    id: "email",
    title: "Email",
    url: "mailto:ehdrud1129@icloud.com",
    emoji: "✉️",
  },
];
