import { createSignal, Show } from 'solid-js';
import './App.css';
import cn from 'cnfast';
import { StarCanvas, type TravelMode } from './components/star-canvas';
import { Dashboard } from './dashboard';
import { LoginForm } from './login-form';
import { SettingsPanel } from './settings';

export const [travelMode, setTravelMode] = createSignal<TravelMode>('normal');
export const [rotateSpeed, setRotateSpeed] = createSignal<number>(0.04);
export const [teleportRotateSpeed, setTeleportRotateSpeed] =
  createSignal<number>(0.1);
export const [starCount, setStarCount] = createSignal<number>(600);
export const [baseVelocity, setBaseVelocity] = createSignal<number>(10);
export const [normalAcceleration, setNormalAcceleration] =
  createSignal<number>(0.15);
export const [teleportAcceleration, setTeleportAcceleration] =
  createSignal<number>(1);
export const [fadeInSpeed, setFadeInSpeed] = createSignal<number>(0.075);

const App = () => {
  // Show content
  const [isShowContent, setIsShowContent] = createSignal<boolean>(true);

  // Login form
  const [isShowLoginForm, setIsShowLoginForm] = createSignal<boolean>(true);
  const [isShowLoginFormBlur, setIsShowLoginFormBlur] =
    createSignal<boolean>(false);

  // Dashboard
  const [isShowDashboard, setIsShowDashboard] = createSignal<boolean>(false);
  const [isShowDashboardBlur, setIsShowDashboardBlur] =
    createSignal<boolean>(true);

  // Animation
  const loginAnimation = () => {
    setIsShowLoginFormBlur(true);
    setTravelMode('teleport');

    setTimeout(() => {
      setIsShowLoginForm(false);
    }, 750);

    setTimeout(() => {
      setIsShowDashboard(true);
      setIsShowDashboardBlur(true);
    }, 1200);

    setTimeout(() => {
      setIsShowDashboardBlur(false);
      setTravelMode('normal');
    }, 1500);
  };

  const onLogOut = () => {
    setIsShowLoginForm(true);
    setIsShowLoginFormBlur(false);
    setIsShowDashboard(false);
    setIsShowDashboardBlur(false);
  };

  return (
    <div class="relative w-screen h-screen">
      <StarCanvas travelMode={travelMode()} />

      <SettingsPanel
        onLogout={onLogOut}
        isShowLogoutButton={!isShowLoginForm() && isShowDashboard()}
        onToggleShowContent={() => setIsShowContent((prev) => !prev)}
      />

      <Show when={isShowContent()}>
        <Dashboard
          class={cn({
            'duration-500 ease-[cubic-bezier(0.56,-0.004,0.884,0.218)]': true,
            'opacity-0 scale-60 z-10': !isShowDashboard(),
            'z-20': isShowDashboard(),
            'blur-sm opacity-0 scale-80': isShowDashboardBlur(),
            'scale-100': isShowDashboard() && !isShowDashboardBlur(),
          })}
          isDisablePlayVideoOnHover={!isShowDashboard()}
          isPause={!isShowDashboard()}
        />

        <LoginForm
          class={cn({
            'absolute inset-0 m-auto h-max duration-500 ease-[cubic-bezier(0.56,-0.004,0.884,0.218)]': true,
            'z-20': isShowLoginForm(),
            'blur-lg scale-125 opacity-0': isShowLoginFormBlur(),
            'opacity-0 z-10': !isShowLoginForm(),
          })}
          onSubmit={loginAnimation}
        />
      </Show>
    </div>
  );
};

export default App;
