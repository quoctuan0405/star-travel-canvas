import { createEffect, createSignal, type VoidComponent } from 'solid-js';

type Props = {
  label: string;
  initialValue: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

export const PropertyControl: VoidComponent<Props> = (props) => {
  const [value, setValue] = createSignal<number>(props.initialValue);

  createEffect(function passValueToOutside() {
    props.onChange(value());
  });

  return (
    <div>
      <p>{props.label}</p>
      <div class="flex flex-row gap-3 items-center">
        <input
          type="range"
          min={props.min}
          max={props.max}
          value={`${value()}`}
          class="range range-xs"
          onInput={(e) => setValue(parseFloat(e.target.value))}
        />
        <input
          type="number"
          class="input bg-transparent outline-0 ring-0 w-14"
          value={value()}
          onBlur={(e) => setValue(parseFloat(e.currentTarget.value))}
        />
      </div>
    </div>
  );
};
