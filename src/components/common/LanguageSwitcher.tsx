import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";
import LanguageChangeLoader from "./LanguageChangeLoader";

type Language = "en" | "es";

type GTranslateApi = {
  translator?: {
    finished: boolean;
    libReady: boolean;
  };
};

type GTranslateSettings = {
  default_language: "en";
  languages: Language[];
  url_structure: "none";
  wrapper_selector: string;
  horizontal_position: "inline";
  native_language_names: false;
  select_language_label: string;
};

declare global {
  interface Window {
    gtranslateSettings?: GTranslateSettings;
    gt_translate_script?: HTMLScriptElement;
    __GT?: GTranslateApi;
  }
}

const widgetSelector = ".gtranslate_widget_engine";
const widgetScriptUrl =
  "https://cdn.gtranslate.net/widgets/latest/dropdown.js";

let widgetScriptPromise: Promise<void> | null = null;

const languages: {
  code: Language;
  label: string;
  flag: string;
}[] = [
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

function loadGTranslateWidget(): Promise<void> {
  if (widgetScriptPromise) return widgetScriptPromise;

  window.gtranslateSettings = {
    default_language: "en",
    languages: ["en", "es"],
    url_structure: "none",
    wrapper_selector: widgetSelector,
    horizontal_position: "inline",
    native_language_names: false,
    select_language_label: "Select language",
  };

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[src="${widgetScriptUrl}"]`,
  );
  if (existingScript) {
    if (document.querySelector(`${widgetSelector} .gt_selector`)) {
      widgetScriptPromise = Promise.resolve();
      return widgetScriptPromise;
    }

    widgetScriptPromise = new Promise((resolve, reject) => {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("The GTranslate widget script failed to load.")),
        { once: true },
      );
    });
    return widgetScriptPromise;
  }

  widgetScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = widgetScriptUrl;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      widgetScriptPromise = null;
      reject(new Error("The GTranslate widget script failed to load."));
    };
    document.head.appendChild(script);
  });

  return widgetScriptPromise;
}

function readWidgetLanguage(root: HTMLDivElement): Language {
  const value = root.querySelector<HTMLSelectElement>(".gt_selector")?.value;
  return value?.endsWith("|es") ? "es" : "en";
}

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState<Language>("en");
  const [isOpen, setIsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const translationTimerRef = useRef<number | null>(null);
  const translationScriptRef = useRef<HTMLScriptElement | null>(null);
  const translationErrorHandlerRef = useRef<(() => void) | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    let active = true;

    loadGTranslateWidget()
      .then(() => {
        if (!active || !rootRef.current) return;
        setLanguage(readWidgetLanguage(rootRef.current));
        setIsReady(true);
      })
      .catch((error: unknown) => {
        console.error("Unable to initialize the GTranslate widget.", error);
        if (active) setLoadError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    const root = rootRef.current;
    const select = root?.querySelector<HTMLSelectElement>(".gt_selector");
    if (!isReady || !root || !select) return;

    const syncSelectedLanguage = () => {
      setLanguage(readWidgetLanguage(root));
    };
    select.addEventListener("change", syncSelectedLanguage);

    return () => {
      select.removeEventListener("change", syncSelectedLanguage);
    };
  }, [isReady]);

  useEffect(
    () => () => {
      if (translationTimerRef.current !== null) {
        window.clearTimeout(translationTimerRef.current);
      }
      if (translationScriptRef.current && translationErrorHandlerRef.current) {
        translationScriptRef.current.removeEventListener(
          "error",
          translationErrorHandlerRef.current,
        );
      }
    },
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!isReady || !root || readWidgetLanguage(root) !== "es") return;

    let active = true;
    const translateCurrentPage = () => {
      if (!active) return;
      const select = root.querySelector<HTMLSelectElement>(".gt_selector");
      if (select?.value === "en|es") {
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };

    if (window.__GT) {
      translateCurrentPage();
      return () => {
        active = false;
      };
    }

    const translateScript = window.gt_translate_script;
    if (!translateScript) {
      console.error("The GTranslate translation engine is not available.");
      return;
    }

    const handleLoad = () => translateCurrentPage();
    const handleError = () => {
      console.error("The GTranslate translation engine failed to load.");
      if (active) setLoadError(true);
    };
    translateScript.addEventListener("load", handleLoad, { once: true });
    translateScript.addEventListener("error", handleError, { once: true });

    return () => {
      active = false;
      translateScript.removeEventListener("load", handleLoad);
      translateScript.removeEventListener("error", handleError);
    };
  }, [isReady, pathname]);

  const selectLanguage = (nextLanguage: Language) => {
    const root = rootRef.current;
    const select = root?.querySelector<HTMLSelectElement>(".gt_selector");
    if (!root || !select) {
      console.error("The GTranslate language selector is not available.");
      setLoadError(true);
      return;
    }

    const currentLanguage = readWidgetLanguage(root);
    if (nextLanguage === currentLanguage) {
      setLanguage(currentLanguage);
      setIsOpen(false);
      return;
    }

    const startedAt = Date.now();
    const minimumLoaderDuration = 1000;
    const maximumLoaderDuration = 12000;
    setIsTranslating(true);

    const clearTranslationErrorHandler = () => {
      if (translationScriptRef.current && translationErrorHandlerRef.current) {
        translationScriptRef.current.removeEventListener(
          "error",
          translationErrorHandlerRef.current,
        );
      }
      translationScriptRef.current = null;
      translationErrorHandlerRef.current = null;
    };

    if (translationTimerRef.current !== null) {
      window.clearTimeout(translationTimerRef.current);
    }
    clearTranslationErrorHandler();

    const finishWhenTranslated = () => {
      const elapsed = Date.now() - startedAt;
      const translationFinished =
        nextLanguage === "en" || window.__GT?.translator?.finished === true;

      if (elapsed >= minimumLoaderDuration && translationFinished) {
        setIsTranslating(false);
        translationTimerRef.current = null;
        clearTranslationErrorHandler();
        return;
      }

      if (elapsed >= maximumLoaderDuration) {
        console.error("GTranslate did not finish changing the language.");
        setIsTranslating(false);
        translationTimerRef.current = null;
        clearTranslationErrorHandler();
        return;
      }

      translationTimerRef.current = window.setTimeout(
        finishWhenTranslated,
        100,
      );
    };

    select.value = `en|${nextLanguage}`;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    const translationScript = window.gt_translate_script;
    if (
      translationScript &&
      !window.__GT?.translator?.libReady
    ) {
      const handleTranslationError = () => {
        console.error("The GTranslate translation engine failed to load.");
        setLoadError(true);
        setIsTranslating(false);
        if (translationTimerRef.current !== null) {
          window.clearTimeout(translationTimerRef.current);
          translationTimerRef.current = null;
        }
        clearTranslationErrorHandler();
      };
      translationScriptRef.current = translationScript;
      translationErrorHandlerRef.current = handleTranslationError;
      translationScript.addEventListener("error", handleTranslationError, {
        once: true,
      });
    }
    translationTimerRef.current = window.setTimeout(
      finishWhenTranslated,
      100,
    );
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitemradio"]',
      ),
    );
    const activeIndex = options.findIndex(
      (option) => option === document.activeElement,
    );
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") {
      nextIndex = (activeIndex + 1 + options.length) % options.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + options.length) % options.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      options[nextIndex]?.focus();
    }
  };

  const openMenuFromKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowDown" || isOpen) return;
    event.preventDefault();
    setIsOpen(true);
    window.requestAnimationFrame(() => {
      rootRef.current
        ?.querySelector<HTMLButtonElement>('[role="menuitemradio"]')
        ?.focus();
    });
  };

  const selectedLanguage = languages.find(
    ({ code }) => code === language,
  ) ?? languages[0];

  return (
    <div ref={rootRef} className="relative shrink-0">
      <div
        aria-hidden="true"
        className="gtranslate_widget_engine hidden"
      />
      <button
        ref={triggerRef}
        type="button"
        aria-label="Select language"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={openMenuFromKeyboard}
        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 text-sm font-medium text-navy transition hover:bg-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span aria-hidden="true">{selectedLanguage.flag}</span>
        <span>{selectedLanguage.code.toUpperCase()}</span>
        <ChevronDown
          aria-hidden="true"
          size={14}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Select language"
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-[60] mt-2 min-w-36 rounded-xl border border-border bg-white p-1.5 shadow-lg"
        >
          {languages.map(({ code, label, flag }) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              aria-checked={language === code}
              disabled={!isReady}
              onClick={() => selectLanguage(code)}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition disabled:cursor-wait disabled:opacity-60 ${
                language === code
                  ? "bg-orange-50 font-semibold text-primary"
                  : "text-dark hover:bg-light"
              }`}
            >
              <span aria-hidden="true">{flag}</span>
              <span className="flex-1">{label}</span>
              <span className="text-xs font-medium text-gray">
                {code.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      )}

      {loadError && (
        <span role="alert" className="sr-only">
          The language selector could not be loaded.
        </span>
      )}
      <LanguageChangeLoader isLoading={isTranslating} />
    </div>
  );
}
