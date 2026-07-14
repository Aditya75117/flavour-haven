"use server";

export type ReservationState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<
    Record<"name" | "phone" | "date" | "time" | "guests" | "occasion", string>
  >;
};

function required(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function submitReservation(
  _prev: ReservationState,
  formData: FormData,
): Promise<ReservationState> {
  const name = required(formData.get("name"));
  const phone = required(formData.get("phone"));
  const date = required(formData.get("date"));
  const time = required(formData.get("time"));
  const guests = required(formData.get("guests"));
  const occasion = required(formData.get("occasion"));
  const notes = required(formData.get("notes"));

  const fieldErrors: ReservationState["fieldErrors"] = {};

  if (!name || name.length < 2) {
    fieldErrors.name = "Please enter your full name.";
  }
  if (!phone || phone.replace(/\D/g, "").length < 7) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }
  if (!date) {
    fieldErrors.date = "Please select a date.";
  } else {
    const selected = new Date(`${date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime()) || selected < today) {
      fieldErrors.date = "Please choose today or a future date.";
    }
  }
  if (!time) {
    fieldErrors.time = "Please select a time.";
  }
  if (!guests) {
    fieldErrors.guests = "Please select the number of guests.";
  }
  if (!occasion) {
    fieldErrors.occasion = "Please select an occasion.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  // In-memory / console persistence for Phase 1 — swap for a store later
  console.info("[reservation]", {
    name,
    phone,
    date,
    time,
    guests,
    occasion,
    notes,
    receivedAt: new Date().toISOString(),
  });

  return {
    status: "success",
    message:
      "Thank you! Your reservation request is in. We'll confirm within 2 hours.",
  };
}
