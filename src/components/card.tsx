import cn from 'cnfast';
import { type Component, type ComponentProps, splitProps } from 'solid-js';

type Props = ComponentProps<'div'>;

export const Card: Component<Props> = (props) => {
  const [local, rest] = splitProps(props, ['class']);

  return (
    <div
      class={cn(
        `rounded-xl backdrop-blur-xs bg-neutral-950/50 duration-750`,
        local.class,
      )}
      {...rest}
    />
  );
};
