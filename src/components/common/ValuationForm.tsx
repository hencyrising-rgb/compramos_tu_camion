import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Search,
  X,
} from "lucide-react";
import Button from "./Button";
import LanguageChangeLoader  from "./LanguageChangeLoader";

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const MAX_PHOTOS = 10;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5MB each (10 x 5MB = 50MB total)
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Fields that accept digits only
const NUMERIC_FIELDS = ["mileage", "phone", "minimum_price"];

const thisYear = new Date().getFullYear();
const years = Array.from({ length: 30 }, (_, i) => String(thisYear - i));

const makes = [
  "Volvo",
  "Scania",
  "MAN",
  "Mercedes-Benz",
  "DAF",
  "Iveco",
  "Renault Trucks",
  "Ford Trucks",
  "Volkswagen",
  "Isuzu",
  "Mitsubishi Fuso",
  "Hino",
  "Nissan",
  "Pegaso",
  "Kenworth",
  "Peterbilt",
  "Freightliner",
  "Other",
];

// Spanish cities only (provincial capitals + the biggest cities)
const cities = [
  "A Coruña",
  "Albacete",
  "Alcalá de Henares",
  "Alcorcón",
  "Alicante",
  "Almería",
  "Ávila",
  "Badajoz",
  "Badalona",
  "Barcelona",
  "Bilbao",
  "Burgos",
  "Cáceres",
  "Cádiz",
  "Cartagena",
  "Castellón de la Plana",
  "Ceuta",
  "Ciudad Real",
  "Córdoba",
  "Cuenca",
  "Elche",
  "Fuenlabrada",
  "Getafe",
  "Gijón",
  "Girona",
  "Granada",
  "Guadalajara",
  "Huelva",
  "Huesca",
  "Jaén",
  "Jerez de la Frontera",
  "L'Hospitalet de Llobregat",
  "Las Palmas de Gran Canaria",
  "Leganés",
  "León",
  "Lleida",
  "Logroño",
  "Lugo",
  "Madrid",
  "Málaga",
  "Marbella",
  "Melilla",
  "Móstoles",
  "Murcia",
  "Ourense",
  "Oviedo",
  "Palencia",
  "Palma",
  "Pamplona",
  "Pontevedra",
  "Sabadell",
  "Salamanca",
  "San Cristóbal de La Laguna",
  "San Sebastián",
  "Santa Cruz de Tenerife",
  "Santander",
  "Segovia",
  "Sevilla",
  "Soria",
  "Tarragona",
  "Terrassa",
  "Teruel",
  "Toledo",
  "Valencia",
  "Valladolid",
  "Vigo",
  "Vitoria-Gasteiz",
  "Zamora",
  "Zaragoza",
].sort((a, b) => a.localeCompare(b, "es"));

// Lowercase + strip accents so "malaga" matches "Málaga"
const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* -------------------------------------------------------------------------- */
/*  Shared styles                                                             */
/* -------------------------------------------------------------------------- */

const inputClass =
  "h-[47px] w-full rounded-[10px] border border-[#E1E5EB] bg-white px-[15px] text-[12px] text-dark outline-none placeholder:text-[#8293AA] focus:border-primary";

const labelClass =
  "block text-[12px] leading-[14px] font-medium text-navy";

const errorClass = "mt-1 text-[11px] leading-4 text-red-500";

/* -------------------------------------------------------------------------- */
/*  Text input                                                                */
/* -------------------------------------------------------------------------- */

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  maxLength?: number;
  error?: string;
  required?: boolean;
};

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
  maxLength,
  error,
  required = true,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span className="ml-0.5 text-[#F17612]">*</span>}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        className={`${inputClass} mt-2 ${error ? "border-red-500" : ""}`}
      />

      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Custom dropdown (optional search)                                         */
/* -------------------------------------------------------------------------- */

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  options: string[];
  onSelect: (name: string, value: string) => void;
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  error?: string;
  required?: boolean;
};

function SelectField({
  label,
  name,
  value,
  options,
  onSelect,
  placeholder = "Select option",
  searchable = false,
  searchPlaceholder = "Search...",
  error,
  required = true,
}: SelectFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = options.filter((o) =>
    normalize(o).includes(normalize(query.trim()))
  );

  const openMenu = () => {
    setQuery("");
    setActive(Math.max(options.indexOf(value), 0));
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setQuery("");
  };

  const choose = (option: string) => {
    onSelect(name, option);
    closeMenu();
  };

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  // Focus the search box when the menu opens
  useEffect(() => {
    if (open && searchable) searchRef.current?.focus();
  }, [open, searchable]);

  // Keep the active option visible
  useEffect(() => {
    if (!open) return;

    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filtered[active]) choose(filtered[active]);
        break;
      case "Escape":
      case "Tab":
        closeMenu();
        break;
    }
  };

  return (
    <div ref={wrapRef} onKeyDown={handleKeyDown}>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span className="ml-0.5 text-[#F17612]">*</span>}
      </label>

      <div className="relative mt-2">
        {/* Trigger */}
        <button
          id={name}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => (open ? closeMenu() : openMenu())}
          className={`${inputClass} flex cursor-pointer items-center justify-between gap-2 text-left ${
            error ? "border-red-500" : ""
          } ${open ? "border-primary" : ""}`}
        >
          <span
            className={`truncate ${value ? "text-dark" : "text-[#8293AA]"}`}
          >
            {value || placeholder}
          </span>

          {open ? (
            <ChevronUp size={16} strokeWidth={1.5} className="shrink-0 text-primary" />
          ) : (
            <ChevronDown size={16} strokeWidth={1.5} className="shrink-0 text-[#6B7280]" />
          )}
        </button>

        {/* Menu */}
        {open && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 overflow-hidden rounded-xl border border-[#E1E5EB] bg-white">
            {searchable && (
              <div className="flex items-center gap-2 border-b border-[#E1E5EB] px-3.5 py-3">
                <Search size={14} strokeWidth={1.5} className="shrink-0 text-[#8293AA]" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent text-[12px] text-dark outline-none placeholder:text-[#8293AA]"
                />
              </div>
            )}

            <ul
              ref={listRef}
              role="listbox"
              className="max-h-[220px] overflow-y-auto p-1.5 [scrollbar-color:#C4C9D2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#C4C9D2]"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-4 text-center text-[12px] text-[#8293AA]">
                  No results found
                </li>
              )}

              {filtered.map((option, index) => {
                const selected = option === value;

                return (
                  <li
                    key={option}
                    role="option"
                    aria-selected={selected}
                    data-index={index}
                    onClick={() => choose(option)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-[12px] leading-[14px] ${
                      selected
                        ? "bg-primary/10 font-medium text-primary"
                        : index === active
                          ? "bg-[#F5F6F8] text-dark"
                          : "text-dark hover:bg-[#F5F6F8]"
                    }`}
                  >
                    <span className="truncate">{option}</span>
                    {selected && (
                      <Check size={14} strokeWidth={2} className="shrink-0" />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {error && <p className={errorClass}>{error}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Form                                                                      */
/* -------------------------------------------------------------------------- */

type Photo = {
  id: string;
  file: File;
  url: string;
};

export default function ValuationForm() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [data, setData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
const [submitError, setSubmitError] = useState("");

  const photosRef = useRef<Photo[]>([]);

  const v = (name: string) => data[name] ?? "";

  // Revoke preview URLs on unmount
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    return () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url));
  }, []);

  /* ----------------------------- field handlers ---------------------------- */

  const setField = (name: string, value: string) => {
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    // Digits only for km / phone / price
    setField(
      name,
      NUMERIC_FIELDS.includes(name) ? value.replace(/\D/g, "") : value
    );
  };

  /* ------------------------------- validation ------------------------------ */

  const validateStep = () => {
    const requiredFields =
      step === 1
        ? ["make", "model", "year", "mileage", "transmission", "tipper"]
        : ["name", "email", "phone", "city"];

    const newErrors: Record<string, string> = {};

    requiredFields.forEach((field) => {
      if (!v(field).trim()) {
        newErrors[field] = "This field is required.";
      }
    });

    if (step === 2 && v("email").trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(v("email"))) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (step === 2 && v("phone").trim()) {
      if (v("phone").length < 8) {
        newErrors.phone = "Please enter a valid phone number.";
      }
    }

    let photosValid = true;

    if (step === 2 && photos.length === 0) {
      setPhotoError("Please upload at least one photo.");
      photosValid = false;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0 && photosValid;
  };

  /* --------------------------------- photos -------------------------------- */

  const addPhotos = (fileList: FileList | File[] | null) => {
    const files = Array.from(fileList ?? []);
    if (files.length === 0) return;

    let error = "";
    const valid: File[] = [];

    for (const file of files) {
      if (!ACCEPTED_TYPES.includes(file.type)) {
        if (!error) error = "Only JPG, PNG or WEBP images are allowed.";
        continue;
      }

      if (file.size > MAX_PHOTO_SIZE) {
        if (!error) error = "Each photo must be 5MB or less.";
        continue;
      }

      valid.push(file);
    }

    const slotsLeft = Math.max(MAX_PHOTOS - photos.length, 0);

    if (valid.length > slotsLeft) {
      error = `You can upload a maximum of ${MAX_PHOTOS} photos.`;
    }

    const accepted = valid.slice(0, slotsLeft);

    if (accepted.length > 0) {
      setPhotos((prev) => [
        ...prev,
        ...accepted.map((file) => ({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          file,
          url: URL.createObjectURL(file),
        })),
      ]);
    }

    setPhotoError(error);
  };

  const removePhoto = (id: string) => {
    const photo = photos.find((p) => p.id === id);
    if (photo) URL.revokeObjectURL(photo.url);

    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setPhotoError("");
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    addPhotos(e.dataTransfer.files);
  };

  const totalMB = (
    photos.reduce((sum, p) => sum + p.file.size, 0) /
    (1024 * 1024)
  ).toFixed(1);

  /* ------------------------------- navigation ------------------------------ */

  const goToStep1 = () => {
    setStep(1);
    setErrors({});
    setPhotoError("");
  };

  // Clicking the 2nd dot validates step 1 first
  const goToStep2 = () => {
    if (step === 2) return;
    if (validateStep()) setStep(2);
  };

 
const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (isSubmitting) return;

  if (!validateStep()) return;

  // First step: validate and move to contact details.
  if (step === 1) {
    setStep(2);
    return;
  }

  setIsSubmitting(true);
  setSubmitError("");

  try {
    const formData = new FormData();

    // Truck details
    formData.append("make", v("make"));
    formData.append("model", v("model"));
    formData.append("registration_year", v("year"));
    formData.append("mileage", v("mileage"));
    formData.append("transmission", v("transmission"));
    formData.append("basculante", v("tipper").toLowerCase());

    // Contact details
    formData.append("full_name", v("name"));
    formData.append("email", v("email"));
    formData.append("phone_number", v("phone"));
    formData.append("city", v("city"));

    // Additional details
    formData.append("minimum_price", v("minimum_price"));
    formData.append("any_damages", v("damages"));

    // Multiple photos
    photos.forEach((photo) => {
      formData.append("photos[]", photo.file);
    });

    const response = await fetch(
      "http://192.168.1.21/truck-valuation/valuation.php",
      {
        method: "POST",
        body: formData,
      }
    );

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      result = responseText;
    }

    if (!response.ok) {
      throw new Error(
        typeof result === "object" && result?.message
          ? result.message
          : "Unable to submit your valuation request. Please try again."
      );
    }

    console.log("Valuation API Response:", result);

    navigate("/thank-you");
  } catch (error) {
    console.error("Valuation API Error:", error);

    setSubmitError(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setIsSubmitting(false);
  }
};


  /* --------------------------------- render -------------------------------- */

  return (
 
<form
  noValidate
  onSubmit={handleSubmit}
  className="relative rounded-2xl bg-white px-5 py-8 md:px-[30px] md:py-[55px]"
>
  <LanguageChangeLoader  isLoading={isSubmitting} />

  {/* Step header */}
  <div className="flex items-center justify-between">
    <span className="rounded-full bg-[#F176120D] px-[15px] py-[10px] text-[14px] leading-[14px] font-medium uppercase tracking-wide text-primary">
      <span className="mr-1.5">•</span>
      Step {step}
    </span>

    <div className="flex gap-[10px]">
      <button
        type="button"
        aria-label="Go to step 1"
        onClick={goToStep1}
        className={`h-[12px] w-[25px] cursor-pointer rounded-full transition-colors ${
          step === 1 ? "bg-primary" : "bg-[#E7E7E8]"
        }`}
      />

      <button
        type="button"
        aria-label="Go to step 2"
        onClick={goToStep2}
        className={`h-[12px] w-[25px] cursor-pointer rounded-full transition-colors ${
          step === 2 ? "bg-primary" : "bg-[#E7E7E8]"
        }`}
      />
    </div>
  </div>

  {/* Heading */}
  <div className="mt-[15px] flex items-center justify-between gap-3">
    <h3 className="text-[26px] leading-[32px] font-semibold text-navy">
      {step === 1 ? "Truck Details" : "Contact Details"}
    </h3>

    {step === 2 && (
      <button
        type="button"
        onClick={goToStep1}
        className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] leading-[14px] font-medium text-primary hover:underline"
      >
        <ArrowLeft size={12} strokeWidth={1.5} />
        Back to step 1
      </button>
    )}
  </div>

  {/* Fields */}
  <div
    className={`grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 ${
      step === 1 ? "mt-[45px]" : "mt-6"
    }`}
  >
    {step === 1 ? (
      <>
        <SelectField
          label="Make"
          name="make"
          value={v("make")}
          onSelect={setField}
          options={makes}
          placeholder="Select make"
          searchable
          searchPlaceholder="Search make..."
          error={errors.make}
        />

        <Field
          label="Model"
          name="model"
          value={v("model")}
          onChange={handleChange}
          placeholder="Enter truck model (e.g. FH 500, R450)"
          error={errors.model}
        />

        <SelectField
          label="Year of registration"
          name="year"
          value={v("year")}
          onSelect={setField}
          options={years}
          placeholder="Select year"
          searchable
          searchPlaceholder="Search year..."
          error={errors.year}
        />

        <Field
          label="Mileage (km)"
          name="mileage"
          value={v("mileage")}
          onChange={handleChange}
          placeholder="e.g. 150000"
          inputMode="numeric"
          error={errors.mileage}
        />

        <SelectField
          label="Transmission"
          name="transmission"
          value={v("transmission")}
          onSelect={setField}
          options={["Manual", "Automatic"]}
          error={errors.transmission}
        />

        <SelectField
          label="Tipper"
          name="tipper"
          value={v("tipper")}
          onSelect={setField}
          options={["Yes", "No"]}
          error={errors.tipper}
        />
      </>
    ) : (
      <>
        <div className="sm:col-span-2">
          <Field
            label="Full name"
            name="name"
            value={v("name")}
            onChange={handleChange}
            placeholder="Enter your full name"
            error={errors.name}
          />
        </div>

        <Field
          label="Email"
          name="email"
          value={v("email")}
          onChange={handleChange}
          placeholder="Enter your email"
          type="email"
          error={errors.email}
        />

        <Field
          label="Phone number"
          name="phone"
          value={v("phone")}
          onChange={handleChange}
          placeholder="Enter your phone number"
          type="tel"
          inputMode="numeric"
          maxLength={15}
          error={errors.phone}
        />

        <SelectField
          label="City"
          name="city"
          value={v("city")}
          onSelect={setField}
          options={cities}
          placeholder="Select your city"
          searchable
          searchPlaceholder="Search city..."
          error={errors.city}
        />

        {/* Minimum price */}
        <div>
          <label
            htmlFor="minimum_price"
            className={`${labelClass} flex items-center gap-1.5`}
          >
            Minimum price
            <span title="Enter the minimum price you expect for your truck.">
              <Info size={12} className="text-[#999999]" />
            </span>
          </label>

          <input
            id="minimum_price"
            type="text"
            inputMode="numeric"
            name="minimum_price"
            value={v("minimum_price")}
            onChange={handleChange}
            placeholder="e.g. 25000"
            className={`${inputClass} mt-2`}
          />
        </div>

        {/* Photo upload */}
        <div>
          <label htmlFor="truck-photo" className={labelClass}>
            Photo upload
            <span className="ml-0.5 text-[#F17612]">*</span>
          </label>

          <div
            className={`mt-2 flex flex-col gap-3 rounded-[10px] border bg-white p-2.5 ${
              photoError ? "border-red-500" : "border-[#E1E5EB]"
            }`}
          >
            <label
              htmlFor="truck-photo"
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex min-h-0 flex-1 cursor-pointer flex-col items-center rounded-lg border border-dashed px-[35px] py-[30px] text-center transition-colors ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-[#D0D0D0] bg-[#F3F3F3]"
              }`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.33 8.08697C17.3132 4.0364 13.2053 1.57705 9.15479 2.59384C5.98937 3.38846 3.69092 6.12428 3.4541 9.37928C1.20652 9.74993 -0.31505 11.8724 0.0556011 14.12C0.385092 16.1181 2.11646 17.5814 4.14152 17.5734H7.57865V16.1985H4.14152C2.62292 16.1985 1.39183 14.9674 1.39183 13.4488C1.39183 11.9302 2.62292 10.6991 4.14152 10.6991C4.5212 10.6991 4.82895 10.3914 4.82895 10.0117C4.82551 6.59483 7.5927 3.8221 11.0096 3.8187C13.9674 3.81574 16.5136 5.9068 17.0857 8.80872C17.1133 8.95003 17.1845 9.07912 17.2893 9.17779C17.3942 9.27646 17.5273 9.33972 17.67 9.35866C19.5494 9.62628 20.8559 11.3667 20.5883 13.246C20.348 14.9335 18.9072 16.19 17.2026 16.1985H14.4529V17.5734H17.2026C19.8602 17.5654 22.008 15.4044 22 12.7468C21.9933 10.5346 20.479 8.61194 18.33 8.08697Z"
                  fill="#6C6F73"
                />
                <path
                  d="M10.5309 10.8984L7.78125 13.6481L8.75052 14.6174L10.3316 13.0432V19.6356H11.7064V13.0432L13.2806 14.6174L14.2499 13.6481L11.5002 10.8984C11.2321 10.6318 10.7991 10.6318 10.5309 10.8984Z"
                  fill="#6C6F73"
                />
              </svg>

              <span className="mt-[11px] max-w-full text-[11px] leading-[11px] font-medium text-dark">
                {photos.length > 0
                  ? `${photos.length}/${MAX_PHOTOS} photos selected (${totalMB} MB)`
                  : "Choose files or drag & drop them here"}
              </span>

              <span className="mt-[10px] max-w-[260px] text-[10px] leading-[10px] text-[#9D9FA2]">
                JPEG, and PNG formats, up to 50MB
              </span>

              <span className="mt-[15px] rounded-full border border-primary px-[15px] py-[9px] text-[11px] leading-[11px] font-medium text-primary">
                {photos.length > 0
                  ? `Add more photos (${photos.length}/${MAX_PHOTOS})`
                  : "Browse Files"}
              </span>

              <input
                id="truck-photo"
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  addPhotos(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>

            {photos.length > 0 && (
              <div className="grid shrink-0 grid-cols-5 gap-2">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative aspect-square">
                    <img
                      src={photo.url}
                      alt={photo.file.name}
                      className="size-full rounded-md border border-[#E1E5EB] object-cover"
                    />

                    <button
                      type="button"
                      aria-label={`Remove ${photo.file.name}`}
                      onClick={() => removePhoto(photo.id)}
                      className="absolute -right-1 -top-1 flex size-4 cursor-pointer items-center justify-center rounded-full bg-[#333333] text-white"
                    >
                      <X size={10} strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {photoError && <p className={errorClass}>{photoError}</p>}
        </div>

        {/* Damages */}
        <div>
          <label htmlFor="damages" className={labelClass}>
            Any damages?
          </label>

          <textarea
            id="damages"
            name="damages"
            value={v("damages")}
            onChange={handleChange}
            placeholder="Provide an explanation for the damage."
            className="mt-2 h-[195px] w-full resize-none rounded-[10px] border border-[#E1E5EB] bg-white p-[15px] text-[12px] text-dark outline-none placeholder:text-[#8293AA] focus:border-primary"
          />
        </div>
      </>
    )}
  </div>

  {/* API Error */}
  {submitError && (
    <p className="mt-4 text-center text-sm text-red-500">
      {submitError}
    </p>
  )}

  {/* Button */}
  <div className="mt-[35px] flex justify-center">
    <Button type="submit">
  {step === 1
    ? "Next Step"
    : isSubmitting
      ? "Submitting..."
      : "Request My Valuation"}
</Button>
  </div>
</form>

  );
}
