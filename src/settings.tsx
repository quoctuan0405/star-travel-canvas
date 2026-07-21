import { LogOut, Settings, SquareDashedText } from "lucide-solid";
import { Show, type VoidComponent } from "solid-js";
import {
  baseVelocity,
  fadeInSpeed,
  normalAcceleration,
  rotateSpeed,
  setBaseVelocity,
  setFadeInSpeed,
  setNormalAcceleration,
  setRotateSpeed,
  setStarCount,
  setTeleportAcceleration,
  setTeleportRotateSpeed,
  setTravelMode,
  starCount,
  teleportAcceleration,
  teleportRotateSpeed,
} from "./App";
import { Card } from "./components/card";
import { IconButton } from "./components/icon-button";
import { PropertyControl } from "./components/property-control";

type Props = {
  isShowLogoutButton?: boolean;
  onLogout?: () => void;
  onToggleShowContent?: () => void;
};

export const SettingsPanel: VoidComponent<Props> = (props) => {
  return (
    <div class="absolute top-9 right-20 z-30 flex gap-2">
      <Show when={props.isShowLogoutButton}>
        <IconButton onClick={props.onLogout} tooltip="Logout">
          <LogOut />
        </IconButton>
      </Show>

      <IconButton
        onClick={props.onToggleShowContent}
        tooltip="Show / hide content"
      >
        <SquareDashedText />
      </IconButton>

      <div class="dropdown dropdown-end">
        <IconButton tabIndex={0} tooltip="Settings">
          <Settings />
        </IconButton>

        <Card tabIndex="-1" class="dropdown-content z-1 mt-2 w-72 p-5">
          <div class="flex flex-col gap-3">
            <div class="flex flex-row flex-wrap gap-3 cursor-pointer pb-2">
              <label for="travel-mode" class="cursor-pointer">
                Teleport
              </label>
              <input
                id="travel-mode"
                type="checkbox"
                class="toggle toggle-xl"
                onInput={(e) => {
                  setTravelMode(
                    e.currentTarget.checked ? "teleport" : "normal",
                  );
                }}
              />
            </div>

            <PropertyControl
              label="Stars"
              initialValue={starCount()}
              min={0}
              max={3000}
              onChange={(value) => setStarCount(value)}
            />

            <PropertyControl
              label="Rotate speed"
              initialValue={rotateSpeed() * 1000}
              min={-400}
              max={400}
              onChange={(value) => setRotateSpeed(value / 1000)}
            />

            <PropertyControl
              label="Teleport rotate speed"
              initialValue={teleportRotateSpeed() * 1000}
              min={-400}
              max={400}
              onChange={(value) => setTeleportRotateSpeed(value / 1000)}
            />

            <PropertyControl
              label="Initial star's speed"
              initialValue={baseVelocity()}
              min={0}
              max={200}
              onChange={(value) => setBaseVelocity(value)}
            />

            <PropertyControl
              label="Star's fade in speed"
              initialValue={fadeInSpeed() * 1000}
              min={0}
              max={500}
              onChange={(value) => setFadeInSpeed(value / 1000)}
            />

            <PropertyControl
              label="Normal acceleration"
              initialValue={normalAcceleration() * 100}
              min={-0}
              max={500}
              onChange={(value) => setNormalAcceleration(value / 100)}
            />

            <PropertyControl
              label="Teleport acceleration"
              initialValue={teleportAcceleration() * 100}
              min={-0}
              max={500}
              onChange={(value) => setTeleportAcceleration(value / 100)}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};
