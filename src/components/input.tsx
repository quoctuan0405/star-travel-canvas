import cn from 'cnfast';
import { type ComponentProps, splitProps, type VoidComponent } from 'solid-js';

type Props = ComponentProps<'input'>;

export const Input: VoidComponent<Props> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <input
      class={cn(
        'w-full text-neutral-300 outline-2 outline-white/10 hover:outline-white/15 focus-visible:outline-white/25 text-base px-5 py-3 rounded-2xl duration-200',
        local.class,
      )}
      {...rest}
    />
  );
};
