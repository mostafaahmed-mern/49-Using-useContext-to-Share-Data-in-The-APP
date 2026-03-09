import { createContext } from "react";

export let userContext = createContext({
  username: "",
  name: "",
  email: "",
});
