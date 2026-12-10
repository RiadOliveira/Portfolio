import type { Repository } from '@/types/repository';
import type { Technology } from '@/types/repository/technology';

import { COLORS_DATA } from '@/constants/colorsData';
import { URL_GENERATOR } from '@/utils/urlGenerator';
import { TECHNOLOGIES_DATA } from '@/constants/technologiesData';
import { cn } from 'cn';
import { getShowcasedRepositories } from '@/services/getShowcasedRepositories';

import Link from 'next/link';
import MainTitle from '@/components/mainTitle';
import ImageContainer from '@/components/imageContainer';

type RepositoryCardProps = {
  repository: Repository;
  isAboveTheFold: boolean;
};

const EAGER_LOADED_CARDS_COUNT = 4;

export default async function Page() {
  const repositories = await getShowcasedRepositories();

  return (
    <>
      <MainTitle>Portfolio Projects</MainTitle>

      <ul className="no-scrollbar scroll-fade mt-1 grid gap-5 overflow-y-scroll px-2.5 pt-3.5 pb-8.5 max-sm:snap-y max-sm:scroll-pt-3.5 xl:grid-cols-2">
        {repositories.map((repository, index) => (
          <RepositoryCard
            key={repository.id}
            repository={repository}
            isAboveTheFold={index < EAGER_LOADED_CARDS_COUNT}
          />
        ))}
      </ul>
    </>
  );
}

function RepositoryCard({ repository, isAboveTheFold }: RepositoryCardProps) {
  const { name, description, showcase } = repository;
  const { card } = COLORS_DATA[showcase.highlightColor];

  return (
    <li className="max-sm:snap-center">
      <Link
        href={`/${name}`}
        className={cn(
          card,
          'border-light/25 bg-dark/25 block space-y-2 overflow-hidden rounded-lg border bg-linear-to-t bg-clip-padding pb-4 shadow-md shadow-black/15 transition-transform duration-200 hover:scale-102 hover:shadow-lg active:scale-102 active:shadow-lg',
        )}
      >
        <ImageContainer
          src={URL_GENERATOR.repositoryImage(showcase)}
          alt={name}
          sizes={{
            defaultSize: '420px',
            widthThreshholds: { sm: '90vw', lg: '50vw' },
          }}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          className="aspect-video w-full overflow-hidden rounded-br-4xl shadow"
        />

        <div className="space-y-2 px-3">
          <div className="flex items-center justify-between">
            <h3 className="m-0 text-base font-semibold">{showcase.title}</h3>

            <TechnologyIcons technologies={showcase.technologies} />
          </div>

          <p className="text-[15px]/6 text-pretty">{description}</p>
        </div>
      </Link>
    </li>
  );
}

function TechnologyIcons({ technologies }: { technologies: Technology[] }) {
  return (
    <div className="flex gap-2">
      {Array.from({ length: 2 }).map((_, index) => {
        const technology = technologies[index];
        if (!technology) return undefined;

        const { Icon } = TECHNOLOGIES_DATA[technology];
        return (
          <Icon key={technology} className="size-6 rounded-xs text-white" />
        );
      })}
    </div>
  );
}
