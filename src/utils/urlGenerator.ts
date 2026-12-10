import type { RepositoryShowcase } from '@/types/repository';

import { USER_DATA } from '@/constants/userData';
import { GITHUB_URLS } from '@/constants/githubURLs';

export const URL_GENERATOR = {
  showcase(repositoryName: string) {
    return `${GITHUB_URLS.content}/${USER_DATA.login}/${repositoryName}/main/.portfolio/showcase.json`;
  },

  repositoryPage(repositoryName: string) {
    return `${GITHUB_URLS.default}/${USER_DATA.login}/${repositoryName}`;
  },

  repositoryImage({ imageId, attachmentsUrl }: RepositoryShowcase) {
    if (attachmentsUrl) return `${GITHUB_URLS.attachments}/${imageId}`;
    return `${GITHUB_URLS.images}/${USER_DATA.id}/${imageId}`;
  },
};
