import "./i18n";
import content from "./content.json";

function getText(key) {
  const value = key.split(".").reduce((entry, segment) => entry?.[segment], content);
  if (typeof value === "string") return value;
  return typeof value?.en === "string" ? value.en : "";
}

export function useT() {
  return getText;
}

export default useT;
