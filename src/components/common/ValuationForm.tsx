
import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type DragEvent,
} from "react";
import { CloudUpload, Import, Info, ArrowLeft } from "lucide-react";
import Button from "./Button";

type ChangeEv =
  | ChangeEvent<HTMLInputElement>
  | ChangeEvent<HTMLSelectElement>
  | ChangeEvent<HTMLTextAreaElement>;

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: ChangeEv) => void;
  placeholder?: string;
  options?: string[];
  type?: string;
  error?: string;
  required?: boolean;
};

const inputClass =
  "mt-[10px] p-[15px] w-full rounded-md border border-[#E1E5EB] bg-white px-3 text-[12px] leading-[12px] text-dark outline-none placeholder:text-[#8293AA] focus:border-primary";

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  options,
  type = "text",
  error,
  required = true,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[12px] leading-[14px] font-medium text-navy"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-[#F17612]">*</span>
        )}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`${inputClass} cursor-pointer ${
            error ? "border-red-500" : ""
          }`}
        >
          <option value="" disabled>
            Select option
          </option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${inputClass} ${
            error ? "border-red-500" : ""
          }`}
        />
      )}

      {error && (
        <p className="mt-1 text-[11px] leading-4 text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

const thisYear = new Date().getFullYear();

const years = Array.from({ length: 30 }, (_, i) =>
  String(thisYear - i)
);

// Replace with your actual city list/API options.
const cities = [
  "Madrid",
  "Barcelona",
  "Valencia",
  "Sevilla",
  "Zaragoza",
  "Málaga",
  "Murcia",
  "Bilbao",
];

export default function ValuationForm() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const [data, setData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const v = (name: string) => data[name] ?? "";

  // Handle input changes
  const handleChange = (e: ChangeEv) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate current step
  const validateStep = () => {
    const requiredFields =
      step === 1
        ? [
            "make",
            "model",
            "year",
            "mileage",
            "transmission",
            "tipper",
          ]
        : ["name", "email", "phone", "city"];

    const newErrors: Record<string, string> = {};

    requiredFields.forEach((field) => {
      if (!v(field).trim()) {
        newErrors[field] = "This field is required.";
      }
    });

    // Email validation
    if (step === 2 && v("email").trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(v("email"))) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    // Phone validation
    if (step === 2 && v("phone").trim()) {
      const phoneDigits = v("phone").replace(/\D/g, "");

      if (phoneDigits.length < 8) {
        newErrors.phone = "Please enter a valid phone number.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle photo upload
  const handlePhoto = (file?: File) => {
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setPhotoError("Please upload a JPG or PNG image.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setPhotoError("Maximum file size is 50MB.");
      return;
    }

    setPhoto(file);
    setPhotoError("");
  };

  // Handle drag and drop
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    handlePhoto(e.dataTransfer.files[0]);
  };

  // Form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateStep()) return;

    if (step === 1) {
      setStep(2);
      return;
    }

    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (photo) {
      formData.append("photo", photo);
    }

    console.log("Valuation Form Data:", formData);

    // TODO: Send formData to your API.
    setDone(true);
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
        <h3 className="text-lg font-semibold text-navy">
          Thank you!
        </h3>

        <p className="mt-2 text-sm text-gray">
          Our team will review your details and contact you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 shadow-lg md:p-7"
    >
      {/* Step Header */}
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#F176120D] px-[15px] py-[10px] text-[14px] leading-[14px] font-medium uppercase tracking-wide text-primary">
          <span className="mr-1.5">•</span>
          Step {step}
        </span>

        <div className="flex gap-[10px]">
          <span
            className={`h-[12px] w-[25px] rounded-[60px] ${
              step === 1 ? "bg-primary" : "bg-[#E7E7E8]"
            }`}
          />

          <span
            className={`h-[12px] w-[25px] rounded-full ${
              step === 2 ? "bg-primary" : "bg-[#E7E7E8]"
            }`}
          />
        </div>
      </div>

      {/* Heading */}
      <h3 className="mt-[15px] text-[26px] leading-[26px] font-semibold text-navy">
        {step === 1 ? "Truck Details" : "Contact Details"}
      </h3>

      {/* Form Fields */}
      <div className="mt-[40px] grid grid-cols-1 gap-x-[20px] gap-y-[21px] sm:grid-cols-2">
        {step === 1 ? (
          <>
            <Field
              label="Make"
              name="make"
              value={v("make")}
              onChange={handleChange}
              placeholder="Enter truck brand (e.g. Volvo, Scania)"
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

            <Field
              label="Registration Year"
              name="year"
              value={v("year")}
              onChange={handleChange}
              options={years}
              error={errors.year}
            />

            <Field
              label="Mileage (km)"
              name="mileage"
              value={v("mileage")}
              onChange={handleChange}
              placeholder="e.g. 150,000 km"
              error={errors.mileage}
            />

            <Field
              label="Transmission"
              name="transmission"
              value={v("transmission")}
              onChange={handleChange}
              options={["Manual", "Automatic"]}
              error={errors.transmission}
            />

            <Field
              label="Basculante (Tipper)"
              name="tipper"
              value={v("tipper")}
              onChange={handleChange}
              options={["Yes", "No"]}
              error={errors.tipper}
            />
          </>
        ) : (
          <>
            {/* Full Name */}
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

            {/* Email */}
            <Field
              label="Email"
              name="email"
              value={v("email")}
              onChange={handleChange}
              placeholder="Enter your email"
              type="email"
              error={errors.email}
            />

            {/* Phone */}
            <Field
              label="Phone Number"
              name="phone"
              value={v("phone")}
              onChange={handleChange}
              placeholder="Enter your phone number"
              type="tel"
              error={errors.phone}
            />

            {/* City */}
            <Field
              label="City"
              name="city"
              value={v("city")}
              onChange={handleChange}
              options={cities}
              error={errors.city}
            />

            {/* Minimum Price */}
            <div>
              <label
                htmlFor="minimum_price"
                className="flex items-center gap-1.5 text-xs font-medium text-navy"
              >
                Minimum price

                <span title="Enter the minimum price you expect for your truck.">
                  <Info size={12} className="text-[#999999]" />
                </span>
              </label>

              <input
                id="minimum_price"
                type="number"
                name="minimum_price"
                value={v("minimum_price")}
                onChange={handleChange}
                placeholder="Enter minimum price"
                className={inputClass}
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-xs font-medium text-navy">
                Photo upload
              </label>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`mt-2 flex h-[170px] flex-col items-center justify-center rounded-lg border p-2 ${
                  photoError
                    ? "border-red-500"
                    : "border-[#E1E5EB]"
                } ${
                  isDragging ? "bg-primary/5" : "bg-white"
                }`}
              >
                <label
                  htmlFor="truck-photo"
                  className="flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#D0D0D0] bg-[#F3F3F3] px-2 text-center"
                >
                  <CloudUpload
                    size={21}
                    strokeWidth={1.5}
                    className="text-[#777777]"
                  />

                  <span className="mt-2 max-w-full truncate text-[11px] font-medium text-dark">
                    {photo
                      ? photo.name
                      : "Choose a file or drag & drop it here"}
                  </span>

                  <span className="mt-1 text-[9px] text-[#999999]">
                    JPEG, and PNG formats, up to 50MB
                  </span>

                  <span className="mt-3 rounded-full border border-primary px-3 py-1 text-[10px] font-medium text-primary">
                    Browse File
                  </span>

                  <input
                    id="truck-photo"
                    type="file"
                    accept="image/jpeg,image/png"
                    className="hidden"
                    onChange={(e) =>
                      handlePhoto(e.target.files?.[0])
                    }
                  />
                </label>
              </div>

              {photoError && (
                <p className="mt-1 text-[11px] leading-4 text-red-500">
                  {photoError}
                </p>
              )}
            </div>

            {/* Damages */}
            <div>
              <label
                htmlFor="damages"
                className="block text-xs font-medium text-navy"
              >
                Any damages?
              </label>

              <textarea
                id="damages"
                name="damages"
                value={v("damages")}
                onChange={handleChange}
                placeholder="Provide an explanation for the damage."
                className="mt-2 h-[170px] w-full resize-y rounded-md border border-[#E1E5EB] bg-white px-3 py-3 text-xs text-dark outline-none placeholder:text-[#8293AA] focus:border-primary"
              />
            </div>
          </>
        )}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-3">
        {step === 2 && (
          <Button
            type="button"
            variant="outlineDark"
            onClick={() => {
              setStep(1);
              setErrors({});
            }}
          >
           <ArrowLeft strokeWidth={1.25} />
          </Button>
        )}

        <Button type="submit">
          {step === 1 ? "Next Step" : "Request My Valuation"}
        </Button>
      </div>
    </form>
  );
}
