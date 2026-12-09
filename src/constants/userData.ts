import type { SocialData } from '@/types/socialData';
import type { Technology } from '@/types/repository/technology';

import { GITHUB_URLS } from './githubURLs';
import { MdEmail } from 'react-icons/md';
import { TbFileCv } from 'react-icons/tb';
import { FaGithub, FaWhatsapp, FaLinkedin } from 'react-icons/fa';

type UserData = {
  id: number;
  role: string;
  login: string;
  fullName: string;
  avatar: `${typeof GITHUB_URLS.avatar}/${number}?v=4`;
  mainStack: Technology[];
  socials: SocialData[];
};

export const USER_DATA: UserData = {
  id: 69125013,
  role: 'Full Stack Developer',
  login: 'RiadOliveira',
  fullName: 'Ríad Oliveira de Morais',
  avatar: `${GITHUB_URLS.avatar}/69125013?v=4`,
  mainStack: ['React', 'NextJs', 'Expo', 'NodeJs', 'Java', 'Spring'],
  socials: [
    {
      Icon: TbFileCv,
      name: 'CV',
      href: 'https://drive.google.com/file/d/1UsKq6PGbjTbgeK2aUvhPzoCNKlDdSBoC/view?usp=sharing',
      colorStyles:
        'hover:bg-red-500/60 hover:border-red-300/60 active:bg-red-500/60 active:border-red-300/60',
    },
    {
      Icon: FaGithub,
      name: 'Github',
      href: `${GITHUB_URLS.default}/RiadOliveira`,
      colorStyles:
        'hover:bg-gray-500/60 hover:border-gray-300/60 active:bg-gray-500/60 active:border-gray-300/60',
    },
    {
      Icon: FaLinkedin,
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ríad-oliveira',
      colorStyles:
        'hover:bg-blue-500/60 hover:border-blue-300/60 active:bg-blue-500/60 active:border-blue-300/60',
    },
    {
      Icon: MdEmail,
      name: 'E-mail',
      href: 'mailto:riad.oliveira@hotmail.com',
      colorStyles:
        'hover:bg-orange-500/60 hover:border-orange-300/60 active:bg-orange-500/60 active:border-orange-300/60',
    },
    {
      Icon: FaWhatsapp,
      name: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=5584988845152',
      colorStyles:
        'hover:bg-green-500/60 hover:border-green-300/60 active:bg-green-500/60 active:border-green-300/60',
    },
  ],
} as const;
