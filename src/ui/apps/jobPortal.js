
import { gameState } from "../../core/gameState.js";
import { getProfessionalSummary } from "../../core/documentTemplates.js";

const FIELD_DEFS = [
  {
    key: "fullName",
    label: "Full Name",
    required: true,
    type: "text",
    pattern: /^[A-Za-z\s.'-]{2,60}$/,
    errorMsg: "Enter a valid name."
  },
  {
    key: "email",
    label: "Professional Email",
    required: true,
    type: "email",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMsg: "Enter a valid email address."
  },
  {
    key: "phone",
    label: "Phone Number",
    required: true,
    type: "tel",
    pattern: /^[0-9+\-\s()]{7,20}$/,
    errorMsg: "Enter a valid phone number."
  },
  {
    key: "summary",
    label: "Professional Summary",
    required: false,
    type: "textarea"
  },
  {
    key: "address",
    label: "Residential Address",
    required: false,
    type: "text"
  },
  {
    key: "fatherName",
    label: "Father's Name",
    required: false,
    type: "text",
    pattern: /^[A-Za-z\s.'-]{2,60}$/,
    errorMsg: "Enter a valid name."
  },
  {
    key: "dob",
    label: "Date of Birth",
    required: false,
    type: "date"
  },
  {
    key: "cnic",
    label: "Computerized National Identity Card (CNIC) Number",
    required: false,
    type: "text",
    pattern: /^\d{5}-?\d{7}-?\d$/,
    errorMsg: "Use the CNIC format 12345-1234567-1."
  }
];

const JOB_LISTINGS = [
  {
    id: "orion_stack_junior_analyst",
    company: "Orion Stack",
    logo: "OS",
    title: "Junior Security Analyst",
    location: "Hybrid, Head Office",
    type: "Full-time",
    salary: "$48,000 - $58,000",
    posted: "Posted today",
    summary:
      "Join our security operations team to monitor alerts, review reports, and support incident response. Ideal for recent graduates with a strong interest in defensive security and attention to detail.",
    tags: ["SOC", "Entry Level", "On-call rotation"]
  }
];

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]
  );
}

export function createJobPortalApp({
  onSubmit,
  isCompleted
}) {
  const container = document.createElement("div");
  container.className = "job-portal-app";

  const formState = {
    fullName: gameState.playerName || "",
    email: "",
    phone: "",
    summary: getProfessionalSummary(),
    address: "",
    fatherName: "",
    dob: "",
    cnic: ""
  };

  const errors = {};
  let view = "listings";
  let activeJobId = null;

  function render() {
    if (isCompleted?.()) {
      container.innerHTML = `
        <div class="job-portal-completed">
          <div class="job-portal-completed-icon">OK</div>
          <h3>Application Submitted</h3>
          <p>Your application has been sent to Orion Stack.</p>
          <p class="job-portal-completed-sub">
            Check your Mail for a response from the recruiter.
          </p>
        </div>
      `;
      return;
    }

    if (view === "form") {
      renderForm();
    } else {
      renderListings();
    }
  }

  function renderListings() {
    container.innerHTML = `
      <div class="job-portal-wrapper">
        <div class="job-portal-header">
          <h3>Open Positions</h3>
          <p class="job-portal-sub">
            Recent listings matching your profile
          </p>
        </div>

        <div class="job-listings">
          ${JOB_LISTINGS.map((job) => `
            <div
              class="job-listing"
              data-job-id="${job.id}"
            >
              <div class="job-listing-logo">
                ${job.logo}
              </div>

              <div class="job-listing-body">
                <div class="job-listing-top">
                  <h3 class="job-listing-title">
                    ${job.title}
                  </h3>
                </div>

                <div class="job-listing-meta">
                  <span>${job.company}</span>
                  <span class="job-listing-dot">
                    &middot;
                  </span>
                  <span>${job.location}</span>
                  <span class="job-listing-dot">
                    &middot;
                  </span>
                  <span>${job.type}</span>
                </div>

                <p class="job-listing-summary">
                  ${job.summary}
                </p>

                <div class="job-listing-tags">
                  ${job.tags.map((tag) => `
                    <span class="job-listing-tag">
                      ${tag}
                    </span>
                  `).join("")}
                </div>

                <div class="job-listing-footer">
                  <span class="job-listing-salary">
                    ${job.salary}
                  </span>
                  <span class="job-listing-posted">
                    ${job.posted}
                  </span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    container
      .querySelectorAll("[data-job-id]")
      .forEach((item) => {
        item.addEventListener("click", () => {
          activeJobId = item.dataset.jobId;
          view = "form";
          render();
        });
      });
  }

  function renderField(field) {
    const value = escapeHtml(
      formState[field.key] || ""
    );

    const error = errors[field.key];

    const star = field.required
      ? '<span class="required-star">*</span>'
      : "";

    let control;

    if (field.type === "textarea") {
      control = `
        <textarea
          name="summary"
          rows="3"
          readonly
          title="Generated from your professional profile"
        >${value}</textarea>
      `;
    } else if (field.type === "date") {
      control = `
        <input
          type="date"
          name="${field.key}"
          value="${value}"
        />
      `;
    } else {
      const placeholder =
        field.key === "phone"
          ? "+92 300 1234567"
          : field.key === "cnic"
            ? "12345-1234567-1"
            : field.key === "email"
              ? "name@example.com"
              : "";

      const maxLength =
        field.key === "cnic"
          ? 15
          : field.key === "phone"
            ? 20
            : 80;

      control = `
        <input
          type="${field.type}"
          name="${field.key}"
          value="${value}"
          maxlength="${maxLength}"
          placeholder="${placeholder}"
        />
      `;
    }

    return `
      <div class="job-portal-field ${error ? "has-error" : ""}">
        <label>
          ${field.label} ${star}
        </label>

        ${control}

        ${error
          ? `<span class="field-error">${escapeHtml(error)}</span>`
          : ""}
      </div>
    `;
  }

  function renderForm() {
    const job = JOB_LISTINGS.find(
      (item) => item.id === activeJobId
    );

    if (!job) {
      view = "listings";
      renderListings();
      return;
    }

    container.innerHTML = `
      <div class="job-portal-wrapper">
        <button
          type="button"
          class="job-portal-back"
          data-back-to-listings
        >
          &larr; Back to listings
        </button>

        <div class="job-portal-header">
          <h3>${job.title}</h3>
          <p class="job-portal-sub">
            ${job.company} &middot; ${job.location}
          </p>
        </div>

        <p class="job-portal-note">
          Fields marked with
          <span class="required-star">*</span>
          are required.
        </p>

        <form
          class="job-portal-form"
          autocomplete="off"
          novalidate
        >
          ${FIELD_DEFS.map(renderField).join("")}

          <div class="job-portal-actions">
            <button
              type="submit"
              class="primary"
              data-submit-button
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    `;

    container
      .querySelector("[data-back-to-listings]")
      ?.addEventListener("click", () => {
        view = "listings";
        activeJobId = null;
        render();
      });

    const form = container.querySelector("form");

    form.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.name;
        let value = input.value;

        if (key === "phone") {
          value = value.replace(
            /[^0-9+\-\s()]/g,
            ""
          );
        }

        if (key === "cnic") {
          value = value.replace(
            /[^0-9-]/g,
            ""
          );
        }

        if (input.value !== value) {
          input.value = value;
        }

        formState[key] = value;

        if (errors[key]) {
          delete errors[key];

          input
            .closest(".job-portal-field")
            ?.classList.remove("has-error");

          input
            .closest(".job-portal-field")
            ?.querySelector(".field-error")
            ?.remove();
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submit();
    });
  }

  function submit() {
    for (const key of Object.keys(errors)) {
      delete errors[key];
    }

    for (const field of FIELD_DEFS) {
      const value = String(
        formState[field.key] || ""
      ).trim();

      if (field.required && !value) {
        errors[field.key] =
          "This field is required.";
      } else if (
        value &&
        field.pattern &&
        !field.pattern.test(value)
      ) {
        errors[field.key] =
          field.errorMsg || "Invalid format.";
      }
    }

    if (Object.keys(errors).length) {
      render();
      return;
    }

    const sensitiveFieldsFilled = [
      formState.address,
      formState.fatherName,
      formState.dob,
      formState.cnic
    ].filter(
      (value) => String(value).trim()
    ).length;

    onSubmit?.({
      choice: sensitiveFieldsFilled
        ? "unsafe"
        : "safe",

      formData: {
        ...formState,

        maidenName: formState.fatherName,
        nationalId: formState.cnic
      },

      sensitiveFieldsFilled
    });
  }

  render();

  return {
    element: container,
    refresh: render,

    reset() {
      Object.assign(formState, {
        fullName: gameState.playerName || "",
        email: "",
        phone: "",
        summary: getProfessionalSummary(),
        address: "",
        fatherName: "",
        dob: "",
        cnic: ""
      });

      for (const key of Object.keys(errors)) {
        delete errors[key];
      }

      view = "listings";
      activeJobId = null;
      render();
    }
  };
}
