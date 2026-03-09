import { createContext } from "react";

export let loaninputcontext = createContext({
  labelTitle: "",
  handleChange: null,
  inputValue: null,
  id: "",
  placeholder: null,
  title: null,
});
