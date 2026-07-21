import cn from "cnfast";
import { type Component, type ComponentProps, splitProps } from "solid-js";

type Props = ComponentProps<"button"> & {
  tooltip?: string;
};

export const IconButton: Component<Props> = (props) => {
  const [local, buttonProps] = splitProps(props, [
    "class",
    "children",
    "tooltip",
  ]);

  return (
    <button
      class={cn(
        ` text-neutral-300 text-base bg-neutral-950/50 hover:bg-neutral-900/50 outline-2 outline-white/0 focus-visible:outline-white/25 rounded-full cursor-pointer duration-200`,
        local.class,
      )}
      {...buttonProps}
    >
      <div
        class="tooltip tooltip-bottom size-12 flex flex-wrap items-center justify-center"
        data-tip={local.tooltip}
      >
        {local.children}
      </div>
    </button>
  );
};
