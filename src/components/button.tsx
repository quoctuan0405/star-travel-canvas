import cn from 'cnfast';
import { type Component, type ComponentProps, splitProps } from 'solid-js';

type Props = ComponentProps<'button'>;

export const Button: Component<Props> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <button
      class={cn(
        `w-full text-neutral-300 text-base bg-neutral-950/50 hover:bg-neutral-900/50 outline-2 outline-white/0 focus-visible:outline-white/25 px-5 py-3 rounded-2xl cursor-pointer duration-200`,
        local.class,
      )}
      {...rest}
    />
  );
};
