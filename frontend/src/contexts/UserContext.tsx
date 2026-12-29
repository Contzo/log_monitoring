import { type Accessor, createContext, createMemo, type ParentProps, useContext } from "solid-js";
import { getCurrentUser, User } from "../data/user";

const UserContext = createContext<Accessor<User>>();

export function UserProvider(props: ParentProps) {
  const user = createMemo(() => getCurrentUser());

  return <UserContext value={user}>{props.children}</UserContext>;
}

export function useUserContext() {
  return useContext(UserContext);
}
