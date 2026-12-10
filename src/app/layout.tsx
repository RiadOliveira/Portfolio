import './globals.css';

import type { SocialData } from '@/types/socialData';
import type { Technology } from '@/types/repository/technology';
import type { DefaultProps } from '@/types/defaultProps';

export { metadata } from '@/constants/metadata';
import { USER_DATA } from '@/constants/userData';
import { TECHNOLOGIES_DATA } from '@/constants/technologiesData';
import { POPPINS, SPACE_GROTESK } from '@/constants/fonts';
import { cn } from 'cn';

import ThemeButton from '@/components/button/theme';
import ExternalLink from '@/components/externalLink';
import ImageContainer from '@/components/imageContainer';

export default function RootLayout({ children }: DefaultProps) {
  return (
    <html lang="en" className={`${POPPINS} ${SPACE_GROTESK}`}>
      <body className="antialiased">
        <div className="app-background flex h-dvh p-2.5 max-sm:flex-col sm:items-center sm:justify-center sm:gap-6 md:p-3.5 lg:gap-20 lg:p-6 xl:gap-8 2xl:gap-24">
          <HeaderContainer />

          <main className="bg-light/10 dark:bg-light/8 border-light/10 relative flex flex-1 flex-col overflow-y-hidden rounded-lg border px-4 shadow-lg shadow-black/10 transition-colors duration-300 sm:h-full sm:max-h-100 sm:max-w-[54%] md:max-h-11/12 lg:max-w-122 lg:px-6 xl:max-w-220.5 2xl:max-w-222.5">
            <div className="border-light/20 absolute left-4 flex h-14 w-[calc(100%-2rem)] items-center justify-end border-b pt-0.5 sm:h-12 md:h-14 lg:left-6 lg:h-15.5 lg:w-[calc(100%-3rem)]">
              <ThemeButton />
            </div>

            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function HeaderContainer() {
  return (
    <header className="flex justify-center gap-5 max-sm:pt-3 max-sm:pb-6.5 sm:w-2/5 sm:flex-col sm:items-center sm:gap-3 lg:w-73 2xl:w-88">
      <ImageContainer
        src={USER_DATA.avatar}
        alt={USER_DATA.fullName}
        sizes={{
          defaultSize: '12rem',
          widthThreshholds: {
            sm: '6.5rem',
            md: '7.5rem',
            lg: '8.5rem',
            '2xl': '10rem',
          },
        }}
        loading="eager"
        fetchPriority="high"
        className="from-light/60 via-light/35 to-light/10 size-26 overflow-hidden rounded-2xl rounded-br-4xl border-2 border-transparent bg-linear-to-br bg-origin-border shadow-xl shadow-black/25 sm:size-30 md:size-34 lg:size-40 lg:border-3 2xl:size-48 2xl:border-4"
      />

      <div className="flex flex-col py-1 max-sm:justify-between sm:gap-3 sm:py-2 lg:w-full lg:items-center lg:gap-10 lg:pt-3">
        <section className="flex flex-col sm:items-center sm:text-center lg:gap-1">
          <h1 className="m-0 text-lg leading-tight font-bold tracking-tight text-balance md:text-xl lg:text-[26px] 2xl:text-3xl">
            {USER_DATA.fullName}
          </h1>

          <p className="text-light/85 text-base font-medium md:text-lg 2xl:text-xl">
            {USER_DATA.role}
          </p>

          <ul
            aria-label="Main technologies"
            className="border-light/35 bg-light/10 mt-3 flex w-fit items-center justify-center gap-3 rounded-full border px-4 py-2.5 shadow-md max-lg:hidden lg:gap-3.5 2xl:gap-4 2xl:px-5"
          >
            {USER_DATA.mainStack.map((technology) => (
              <TechnologyItem key={technology} technology={technology} />
            ))}
          </ul>
        </section>

        <section className="flex gap-1.5 max-sm:justify-between sm:w-full sm:flex-wrap sm:gap-2.5 md:gap-3 lg:justify-center lg:gap-4">
          {USER_DATA.socials.map(SocialLink)}
        </section>
      </div>
    </header>
  );
}

function TechnologyItem({ technology }: { technology: Technology }) {
  const { name, Icon } = TECHNOLOGIES_DATA[technology];

  return (
    <li>
      <Icon
        title={name}
        className="size-6 text-white/85 transition-colors duration-200 hover:text-white lg:size-7"
      />
    </li>
  );
}

function SocialLink({ Icon, name, href, colorStyles }: SocialData) {
  return (
    <ExternalLink
      key={name}
      href={href}
      aria-label={name}
      className={cn(
        'group border-light/15 bg-dark/15 flex size-9.25 flex-col items-center justify-center gap-2 rounded-lg border bg-clip-padding p-1 transition duration-300 sm:size-9.5 md:size-11.5 lg:size-21 lg:shadow-md lg:shadow-black/15 2xl:size-26',
        colorStyles,
      )}
    >
      <Icon
        aria-hidden
        className="size-full lg:size-9 lg:group-hover:scale-105 lg:group-active:scale-105 2xl:size-12"
      />

      <span className="text-sm font-semibold max-lg:hidden">{name}</span>
    </ExternalLink>
  );
}
