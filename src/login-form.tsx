import type { JSX, VoidComponent } from 'solid-js';
import { Button } from './components/button';
import { Card } from './components/card';
import { Input } from './components/input';

type Props = {
  class?: string;
  classList?: JSX.ClassList;
  onSubmit?: () => void;
};

export const LoginForm: VoidComponent<Props> = (props) => {
  return (
    <Card class={`w-125 p-10 ${props.class}`} classList={props.classList}>
      <div class="flex flex-col flex-wrap justify-center items-center mb-5 gap-1">
        <p class="text-neutral-300 text-2xl font-semibold">
          Press the login button
        </p>

        <p class="text-neutral-400 text-lg font-semibold">
          to see the awesome animation
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          props.onSubmit?.();
        }}
        class="space-y-5"
      >
        <Input type="text" placeholder="Username" value="username" autofocus />

        <Input type="password" placeholder="Password" value="password" />

        <div class="w-full aura aura-xs">
          <div class="bg-neutral-950 rounded-2xl">
            <Button type="submit">Login</Button>
          </div>
        </div>
      </form>
    </Card>
  );
};
