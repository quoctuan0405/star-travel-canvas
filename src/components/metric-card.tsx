import type { JSX, VoidComponent } from 'solid-js';
import { Card } from './card';

type Props = {
  icon?: JSX.Element;
  title?: JSX.Element;
  value?: JSX.Element;
  change?: JSX.Element;
};

export const MetricCard: VoidComponent<Props> = (props) => {
  return (
    <Card class="flex-1 px-7 py-5">
      <div class="flex flex-row flex-wrap items-center gap-7">
        <div class="text-neutral-500">{props.icon}</div>
        <div>
          <p class="text-sm text-neutral-400">{props.title}</p>
          <p class="text-base text-neutral-200 font-semibold">{props.value}</p>
        </div>
      </div>
    </Card>
  );
};
