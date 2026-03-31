"use client";

import { useState } from "react";
import { defaultClientProfile } from "./navigation";

export type ClientProfile = typeof defaultClientProfile & {
  createdAt?: string;
};

const registrationKey = "zenithpay-registration";
const sessionKey = "zenithpay-session";
const rememberEmailKey = "zenithpay-remember-email";

export function readStoredProfile(): ClientProfile {
  if (typeof window === "undefined") {
    return defaultClientProfile;
  }

  try {
    const sessionData = window.localStorage.getItem(sessionKey);
    const registrationData = window.localStorage.getItem(registrationKey);
    const source = sessionData ?? registrationData;

    if (!source) {
      return defaultClientProfile;
    }

    const parsed = JSON.parse(source) as Partial<ClientProfile>;

    return {
      ...defaultClientProfile,
      ...parsed,
      city: parsed.city?.trim() || defaultClientProfile.city,
    };
  } catch {
    return defaultClientProfile;
  }
}

export function useClientProfile() {
  const [profile] = useState<ClientProfile>(() => readStoredProfile());
  return profile;
}

export function storeSessionProfile(profile: ClientProfile) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(sessionKey, JSON.stringify(profile));
}

export function storeRememberedEmail(email: string | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (email) {
    window.localStorage.setItem(rememberEmailKey, email);
  } else {
    window.localStorage.removeItem(rememberEmailKey);
  }
}

export function readRememberedEmail() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.localStorage.getItem(rememberEmailKey) ?? "";
}
