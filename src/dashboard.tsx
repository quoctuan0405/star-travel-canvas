import { ArrowDownToLine, Mail, TvMinimalPlay, View } from "lucide-solid";
import {
  createEffect,
  createSignal,
  type JSX,
  onCleanup,
  Show,
  type VoidComponent,
} from "solid-js";
import { Card } from "./components/card";
import { MetricCard } from "./components/metric-card";
import Orb from "./components/orb";

type Props = {
  class?: string;
  classList?: JSX.ClassList;
  isDisablePlayVideoOnHover?: boolean;
  isPause?: boolean;
};

export const Dashboard: VoidComponent<Props> = (props) => {
  // Set up YouTube Player
  let iframe!: HTMLIFrameElement;
  let player: YT.Player;

  createEffect(function setupYoutubePlayer() {
    const setupYouTubePlayer = () => {
      try {
        new YT.Player(iframe, {
          events: {
            onReady: (event) => {
              player = event.target;
            },
          },
        });
      } catch {}
    };

    setupYouTubePlayer();

    const intervalId = window.setInterval(() => {
      if (player) {
        clearInterval(intervalId);
      }

      setupYouTubePlayer();
    }, 500);

    onCleanup(() => {
      clearInterval(intervalId);
    });
  }, []);

  // Show youtube video
  const [isShowVideo, setIsShowVideo] = createSignal<boolean>(false);

  createEffect(function playVideoWhenShowVideo() {
    if (isShowVideo()) {
      player?.playVideo();

      // Just on the safe side, try again after 500ms
      setTimeout(() => {
        player?.playVideo();
      }, 500);
    }
  });

  return (
    <div
      class={`relative z-10 flex flex-col w-full h-full p-10 ${props.class}`}
      classList={props.classList}
    >
      <p class="text-neutral-300 text-3xl font-semibold pl-10">
        Agentic AI Dashboard
      </p>

      <div class="w-full flex flex-row gap-10 px-10 pt-10">
        <MetricCard
          icon={<TvMinimalPlay size={36} />}
          title="Video posted"
          value="50"
        />
        <MetricCard icon={<View size={32} />} title="Views" value="993" />
        <MetricCard icon={<Mail size={32} />} title="Emails" value="30" />
        <MetricCard
          icon={<ArrowDownToLine size={32} />}
          title="Downloads"
          value="2"
        />
      </div>

      <div class="w-full px-10 flex flex-row gap-10 mt-10 h-full">
        <Card class="flex-2 relative">
          <div class="absolute inset-0 m-auto size-max text-center text-2xl font-semibold text-neutral-200">
            <p>Yes,</p>
            <p class="mt-2">how can I help you sir?</p>
          </div>
          <div class="relative size-full">
            <Orb
              isPause={props.isPause}
              hoverIntensity={2}
              rotateOnHover
              onPointerEnter={() => {
                if (!props.isDisablePlayVideoOnHover) {
                  setIsShowVideo(true);
                }
              }}
            />
          </div>
        </Card>
        <Card class="flex-1">
          <div class="mockup-code bg-transparent">
            <pre data-prefix="$">
              <code>I'll admit...</code>
            </pre>
            <pre data-prefix=">" class="text-warning">
              <code>I didn't make that cool orb on my own</code>
            </pre>
            <pre data-prefix=">" class="text-success">
              <code>I "stole" it from</code>
            </pre>
            <pre data-prefix=" " class="text-success">
              <code>https://www.reactbits.dev/backgrounds/orb</code>
            </pre>
          </div>

          <div class="p-10">
            <Show when={!props.isDisablePlayVideoOnHover}>
              <iframe
                ref={iframe}
                src="https://www.youtube.com/embed/d_H9VuYD8IY?enablejsapi=1&amp;start=621"
                classList={{
                  "size-full duration-200 ease-in-out": true,
                  "opacity-0 translate-y-3": !isShowVideo(),
                  "opacity-100 translate-y-0": isShowVideo(),
                }}
                title="AI Agentic Cringe Lord"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              />
            </Show>
          </div>
        </Card>
      </div>
    </div>
  );
};
