import { Link, useLocation } from "react-router-dom";
import { LANG_SWITCH_LABEL, langFromPath, switchTarget } from "@/i18n/paths";
import { cn } from "@/lib/utils";

const LanguageSwitch = ({ className }: { className?: string }) => {
  const { pathname, search } = useLocation();
  const lang = langFromPath(pathname);
  const item = (l: "pl" | "nl") => {
    const active = l === lang;
    return (
      <Link
        to={active ? pathname + search : switchTarget(pathname, l)}
        hrefLang={l}
        lang={l}
        aria-current={active ? "true" : undefined}
        className={cn("px-1.5 py-2 min-w-[2rem] text-center transition-colors", active ? "text-primary font-bold" : "hover:text-primary")}
      >
        {l.toUpperCase()}
      </Link>
    );
  };
  return (
    <nav aria-label={LANG_SWITCH_LABEL} className={cn("flex items-center text-sm font-heading uppercase tracking-wider", className)}>
      {item("pl")}
      <span aria-hidden="true">|</span>
      {item("nl")}
    </nav>
  );
};

export default LanguageSwitch;

