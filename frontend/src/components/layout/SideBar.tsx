import { For } from "solid-js";
import Logo from "../ui/Logo";
import SecondaryButton from "../ui/SecondaryButton";
import { useUserContext } from "../../contexts/UserContext";

const links = [
  { href: "/logs", label: "Logs" },
  { href: "/servers", label: "Servers" },
  { href: "/log-files", label: "Log files" },
  { href: "/keywords", label: "Keywords" },
];

export default function SideBar() {
  const user = useUserContext();
  return (
    <div class="min-h-screen w-55 bg-surface px-3 py-4 flex flex-col justify-between border-l border-line">
      <div>
        <div class="flex items-center gap-2 px-1">
          <Logo />
          <span class="text-ink font-semibold">Log Monitor</span>
        </div>
        <nav class="mt-5">
          <ul class="flex flex-col gap-1">
            <For each={links}>
              {(link) => (
                <li>
                  <a
                    href={link.href}
                    class="flex h-9 items-center rounded-md px-3 text-sm text-ink hover:bg-hover focus-visible:outline-2 focus-visible:outline-accent data-active:bg-selected data-active:font-semibold data-active:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              )}
            </For>
          </ul>
        </nav>
      </div>
      <div class="flex items-center justify-between gap-2 border-line border-t px-1 pt-4">
        <div class="min-w-0">
          <p class="truncate text-sm text-ink font-semibold">{user().username}</p>
          <p class="text-ink-secondary text-xs">{user().admin ? "Admin" : "User"}</p>
        </div>
        <SecondaryButton type="button">Sign out</SecondaryButton>
      </div>
    </div>
  );
}
