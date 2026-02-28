import { FormEvent, useEffect, useState } from "react";

interface FormDataType {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  dateOfBirth: string;
}

const emptyFormData: FormDataType = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  password: "",
  dateOfBirth: "",
};

const validationFields: Array<{ key: keyof FormDataType; label: string }> = [
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "phone", label: "Phone number" },
  { key: "email", label: "Email" },
  { key: "password", label: "Password" },
  { key: "dateOfBirth", label: "Date of birth" },
];

export default function LoginPanel({
  isRegistering,
  setIsRegistering,
  errorMessage,
  setErrorMessage,
}: {
  isRegistering: boolean;
  setIsRegistering: (value: boolean) => void;
  errorMessage: string;
  setErrorMessage: (value: string) => void;
}) {
  const [fetchData, setFetchData] = useState<FormDataType>(emptyFormData);
  const [formData, setFormData] = useState<FormDataType>(emptyFormData);

  const readString = (value: unknown) =>
    typeof value === "string" ? value : "";

  const toFormData = (payload: unknown): FormDataType => {
    if (!payload || typeof payload !== "object") return emptyFormData;
    const data = payload as Record<string, unknown>;

    return {
      firstName: readString(data.firstName ?? data.firstname),
      lastName: readString(data.lastName ?? data.lastname),
      phone: readString(data.phone),
      email: readString(data.email),
      password: readString(data.password),
      dateOfBirth: readString(data.dateOfBirth),
    };
  };

  const showError = (message: string) => {
    setErrorMessage(message);
  };

  useEffect(() => {
    fetch("/data.json")
      .then((response) => response.json())
      .then((payload) => {
        console.log("Fetched Data:", payload);
        setFetchData(toFormData(payload));
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        showError("Unable to load profile data. Please try again.");
      });
  }, []);

  useEffect(() => {
    if (!errorMessage) return;
    const timer = setTimeout(() => setErrorMessage(""), 3500);
    return () => clearTimeout(timer);
  }, [errorMessage]);

  const normalizeValue = (key: keyof FormDataType, value: unknown) => {
    const normalized = typeof value === "string" ? value.trim() : "";
    if (key === "email") return normalized.toLowerCase();
    return normalized;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isDataLoaded = validationFields.some(
      ({ key }) => normalizeValue(key, fetchData[key]) !== "",
    );

    if (!isDataLoaded) {
      showError("Validation data is not ready yet. Please try again.");
      return;
    }

    for (const { key, label } of validationFields) {
      if (normalizeValue(key, formData[key]) === "") {
        showError(`${label} is required.`);
        return;
      }
    }

    for (const { key, label } of validationFields) {
      const formValue = normalizeValue(key, formData[key]);
      const expectedValue = normalizeValue(key, fetchData[key]);
      if (formValue !== expectedValue) {
        showError(`${label} is incorrect.`);
        return;
      }
    }
    setIsRegistering(true);
  };

  return (
    <div className="norothy-card norothy-card-enter w-full max-w-xl bg-white/80 p-7 ring-1 ring-white/80 backdrop-blur-xl md:p-10">
      <h2 className="norothy-fade-up norothy-delay-2 font-serif text-4xl text-[#1d2142]">
        Hello, Mak
      </h2>
      <p className="norothy-fade-up norothy-delay-3 mt-2 text-sm text-[#61678a]">
        Please register here ...
      </p>

      <form
        className="norothy-fade-up norothy-delay-5 mt-7 space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="norothy-field">
            <input
              id="firstName"
              type="text"
              className="norothy-input peer"
              placeholder=" "
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
            <label htmlFor="firstName" className="norothy-label">
              First Name
            </label>
          </div>
          <div className="norothy-field">
            <input
              id="lastName"
              type="text"
              className="norothy-input peer"
              placeholder=" "
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
            <label htmlFor="lastName" className="norothy-label">
              Last Name
            </label>
          </div>
          <div className="norothy-field">
            <input
              id="phone"
              type="tel"
              className="norothy-input peer"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder=" "
            />
            <label htmlFor="phone" className="norothy-label">
              Phone
            </label>
          </div>
          <div className="norothy-field">
            <input
              id="email"
              type="email"
              className="norothy-input peer"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder=" "
            />
            <label htmlFor="email" className="norothy-label">
              Email
            </label>
          </div>
          <div className="norothy-field">
            <input
              id="password"
              type="password"
              className="norothy-input peer"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder=" "
            />
            <label htmlFor="password" className="norothy-label">
              Password
            </label>
          </div>
          <div className="norothy-field">
            <input
              id="confirmPassword"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) =>
                setFormData({ ...formData, dateOfBirth: e.target.value })
              }
              className="norothy-input peer"
              placeholder=" "
            />
            <label htmlFor="confirmPassword" className="norothy-label">
              Date
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="norothy-submit cursor-pointer mt-1 h-14 w-full rounded-xl bg-linear-to-r from-[#9ea8ff] to-[#7c87ff] text-xl font-medium text-white transition hover:from-[#8f98ff] hover:to-[#6f79ff]"
        >
          <span className="norothy-submit-text">Register</span>
        </button>
      </form>
    </div>
  );
}
