import type { ColorStyles } from '@/types/repository/colorStyles';
import type { Feature } from '@/types/repository/feature';
import type { HighlightColor } from '@/types/repository/highlightColor';

import { ICONS_DATA } from '@/constants/iconsData';
import { cn } from 'cn';

type Props<T extends HighlightColor> = {
  features: Feature[];
  iconStyles: ColorStyles<T>['icon'];
};

export default function RepositoryFeatures<T extends HighlightColor>({
  features,
  iconStyles: { background, color },
}: Props<T>) {
  return (
    <div className="flex flex-col justify-between gap-3 py-0.5">
      {features.map(({ name, description, icon }) => {
        const Icon = ICONS_DATA[icon];

        return (
          <div
            key={name}
            className="group border-light/20 bg-dark/20 hover:border-light/35 hover:bg-dark/10 flex items-start gap-4 rounded-lg border bg-clip-padding p-3 shadow-md shadow-black/15 transition-colors duration-300"
          >
            <div
              className={cn(
                background,
                'rounded-lg p-2 transition-colors duration-300',
              )}
            >
              <Icon className={cn(color, 'size-5')} />
            </div>

            <div className="space-y-1">
              <span className="text-base font-semibold">{name}</span>
              <p className="text-xs leading-relaxed lg:text-sm">
                {description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
