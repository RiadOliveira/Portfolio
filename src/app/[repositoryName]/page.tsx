import type { Technology } from '@/types/repository/technology';
import type { RepositoryPageParams } from '@/types/repository/pageParams';

import { COLORS_DATA } from '@/constants/colorsData';
import { URL_GENERATOR } from '@/utils/urlGenerator';
import { TECHNOLOGIES_DATA } from '@/constants/technologiesData';
import { IoReader } from 'react-icons/io5';
import { FaGithub } from 'react-icons/fa';
import { MdArrowBackIosNew } from 'react-icons/md';
import { cn } from 'cn';
import { redirect } from 'next/navigation';
import { findRepositoryFromParams } from '@/utils/findRepositoryFromParams';

import Link from 'next/link';
import MainTitle from '@/components/mainTitle';
import ExternalLink from '@/components/externalLink';
import ImageContainer from '@/components/imageContainer';
import ToggleModalButton from '@/components/button/toggleModal';
import RepositoryFeatures from './_features';

export default async function Page(params: RepositoryPageParams) {
  const repository = await findRepositoryFromParams(params);
  if (!repository) return redirect('/');

  const { name, showcase } = repository;
  const { container, icon } = COLORS_DATA[showcase.highlightColor];

  return (
    <>
      <MainTitle>{showcase.title}</MainTitle>

      <section className="no-scrollbar scroll-fade relative mt-1 flex flex-1 flex-col items-center justify-between gap-5 overflow-y-scroll p-2.5 pb-8.5 xl:gap-10">
        <div className="space-y-5">
          <p className="text-base text-pretty lg:text-lg">
            {showcase.extendedDescription}
          </p>

          <div className="max-xl:space-y-4 xl:grid xl:grid-cols-3 xl:gap-4">
            <div
              className={cn(
                container,
                'border-light/25 bg-dark/25 flex w-full flex-col overflow-hidden rounded-lg border bg-linear-to-t bg-clip-padding shadow-md shadow-black/15 xl:col-span-2',
              )}
            >
              <ImageContainer
                src={URL_GENERATOR.repositoryImage(showcase)}
                alt={name}
                sizes={{
                  defaultSize: '550px',
                  widthThreshholds: { sm: '90vw', lg: '50vw', xl: '440px' },
                }}
                loading="eager"
                fetchPriority="high"
                className="aspect-video overflow-hidden rounded-br-4xl shadow"
              />

              <TechnologyChips technologies={showcase.technologies} />
            </div>

            <RepositoryFeatures
              features={showcase.features}
              iconStyles={icon}
            />
          </div>
        </div>

        <ActionButtons repositoryName={name} />
      </section>
    </>
  );
}

function TechnologyChips({ technologies }: { technologies: Technology[] }) {
  return (
    <ul
      aria-label="Technologies"
      className="flex flex-wrap content-center justify-center gap-2 p-3 xl:min-h-27 2xl:gap-2.5 2xl:p-4"
    >
      {technologies.map((technology) => {
        const { name, Icon } = TECHNOLOGIES_DATA[technology];

        return (
          <li
            key={technology}
            className="border-light/20 bg-light/8 flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium"
          >
            <Icon aria-hidden className="size-4 text-white/90" />
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

function ActionButtons({ repositoryName }: { repositoryName: string }) {
  return (
    <div className="flex w-full justify-between">
      <Link
        href="/"
        className="hover:bg-light/30 active:bg-light/30 size-10.5 rounded-md p-2 transition-normal duration-200 hover:scale-106 active:scale-106 xl:size-12"
      >
        <MdArrowBackIosNew className="size-6 xl:size-7.5" />
      </Link>

      <div className="flex gap-4 md:gap-5">
        <ToggleModalButton
          action="open"
          className="bg-primary/90 flex h-10.5 items-center justify-center gap-2 rounded-md px-3 shadow transition-normal duration-200 hover:scale-106 active:scale-106 xl:h-12 xl:px-4"
        >
          <IoReader className="size-6 xl:size-7" />

          <span className="text-base font-semibold xl:-mt-0.5 xl:text-lg">
            Preview
          </span>
        </ToggleModalButton>

        <ExternalLink
          href={URL_GENERATOR.repositoryPage(repositoryName)}
          className="flex h-10.5 items-center justify-center gap-2 rounded-md bg-gray-800/90 px-3 shadow transition-normal duration-200 hover:scale-106 active:scale-106 xl:h-12 xl:px-4"
        >
          <FaGithub className="size-6 xl:size-7.5" />
          <span className="text-base font-semibold xl:text-lg">Github</span>
        </ExternalLink>
      </div>
    </div>
  );
}
