import type { IconType } from 'react-icons';
import type { Technology } from '@/types/repository/technology';

import {
  FaAws,
  FaCss3Alt,
  FaDocker,
  FaHtml5,
  FaJava,
  FaLinux,
  FaNodeJs,
  FaPython,
  FaReact,
  FaUbuntu,
} from 'react-icons/fa';
import {
  SiC,
  SiCplusplus,
  SiExpo,
  SiExpress,
  SiFastify,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiSpring,
  SiSqlite,
  SiStyledcomponents,
  SiSwagger,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { DiRedis } from 'react-icons/di';
import { GrArchlinux } from 'react-icons/gr';
import { RiNextjsFill } from 'react-icons/ri';
import { AiFillAndroid } from 'react-icons/ai';
import { IoLogoElectron, IoLogoFirebase } from 'react-icons/io5';

type TechnologyData = {
  name: string;
  Icon: IconType;
};

export const TECHNOLOGIES_DATA: Record<Technology, TechnologyData> = {
  React: { name: 'React', Icon: FaReact },
  NodeJs: { name: 'Node.js', Icon: FaNodeJs },
  Spring: { name: 'Spring', Icon: SiSpring },
  ReactNative: { name: 'React Native', Icon: FaReact },
  Electron: { name: 'Electron', Icon: IoLogoElectron },
  NextJs: { name: 'Next.js', Icon: RiNextjsFill },
  Vite: { name: 'Vite', Icon: SiVite },
  Expo: { name: 'Expo', Icon: SiExpo },
  NestJs: { name: 'Nest.js', Icon: SiNestjs },
  Express: { name: 'Express', Icon: SiExpress },
  Fastify: { name: 'Fastify', Icon: SiFastify },
  JavaScript: { name: 'JavaScript', Icon: SiJavascript },
  TypeScript: { name: 'TypeScript', Icon: SiTypescript },
  Java: { name: 'Java', Icon: FaJava },
  C: { name: 'C', Icon: SiC },
  'C++': { name: 'C++', Icon: SiCplusplus },
  Python: { name: 'Python', Icon: FaPython },
  Docker: { name: 'Docker', Icon: FaDocker },
  Android: { name: 'Android', Icon: AiFillAndroid },
  Linux: { name: 'Linux', Icon: FaLinux },
  Arch: { name: 'Arch Linux', Icon: GrArchlinux },
  Ubuntu: { name: 'Ubuntu', Icon: FaUbuntu },
  Swagger: { name: 'Swagger', Icon: SiSwagger },
  Jest: { name: 'Jest', Icon: SiJest },
  AWS: { name: 'AWS', Icon: FaAws },
  Firebase: { name: 'Firebase', Icon: IoLogoFirebase },
  StyledComponents: { name: 'Styled Components', Icon: SiStyledcomponents },
  TailwindCSS: { name: 'Tailwind CSS', Icon: SiTailwindcss },
  TypeORM: { name: 'TypeORM', Icon: SiTypeorm },
  Prisma: { name: 'Prisma', Icon: SiPrisma },
  PostgreSQL: { name: 'PostgreSQL', Icon: SiPostgresql },
  MongoDB: { name: 'MongoDB', Icon: SiMongodb },
  Redis: { name: 'Redis', Icon: DiRedis },
  SQLite: { name: 'SQLite', Icon: SiSqlite },
  HTML: { name: 'HTML', Icon: FaHtml5 },
  CSS: { name: 'CSS', Icon: FaCss3Alt },
} as const;
