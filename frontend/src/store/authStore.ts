import axios from "axios";
import { create } from "zustand";
import {
  fetchCurrentUser,
  loginUser,
  registerUser,
  type AuthUser,
} from "../features/auth/api/authApi";
import { passwordRules } from "../features/auth/lib/passwordRules";
import { getStoredMerchantToken, setStoredMerchantToken } from "../lib/apiClient";
import { getApiErrorMessage } from "../lib/apiError";

export type SignupStep = "details" | "password";

type AuthStore = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthLoading: boolean;
  authError: string | null;
  loginEmail: string;
  loginPassword: string;
  signupStep: SignupStep;
  name: string;
  organisationName: string;
  signupEmail: string;
  signupPassword: string;
  isPasswordStrong: () => boolean;
  setLoginEmail: (loginEmail: string) => void;
  setLoginPassword: (loginPassword: string) => void;
  setSignupStep: (signupStep: SignupStep) => void;
  setName: (name: string) => void;
  setOrganisationName: (organisationName: string) => void;
  setSignupEmail: (signupEmail: string) => void;
  setSignupPassword: (signupPassword: string) => void;
  setAuthError: (error: string | null) => void;
  clearAuthError: () => void;
  goToPreviousSignupStep: () => void;
  login: () => Promise<boolean>;
  register: () => Promise<boolean>;
  fetchMe: () => Promise<AuthUser | null>;
  logout: () => void;
  resetAuth: () => void;
};

const initialFormState = {
  loginEmail: "",
  loginPassword: "",
  signupStep: "details" as SignupStep,
  name: "",
  organisationName: "",
  signupEmail: "",
  signupPassword: "",
  authError: null as string | null,
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  accessToken: getStoredMerchantToken(),
  isAuthLoading: false,
  ...initialFormState,

  isPasswordStrong: () => passwordRules.every(({ test }) => test(get().signupPassword)),
  setLoginEmail: (loginEmail) => set({ loginEmail, authError: null }),
  setLoginPassword: (loginPassword) => set({ loginPassword, authError: null }),
  setSignupStep: (signupStep) => set({ signupStep, authError: null }),
  setName: (name) => set({ name }),
  setOrganisationName: (organisationName) => set({ organisationName }),
  setSignupEmail: (signupEmail) => set({ signupEmail, authError: null }),
  setSignupPassword: (signupPassword) => set({ signupPassword, authError: null }),
  setAuthError: (authError) => set({ authError }),
  clearAuthError: () => set({ authError: null }),
  goToPreviousSignupStep: () => set({ signupStep: "details", authError: null }),

  login: async () => {
    const email = get().loginEmail.trim().toLowerCase();
    const password = get().loginPassword;

    if (!email || !password) {
      set({ authError: "Please enter your email and password." });
      return false;
    }

    set({ isAuthLoading: true, authError: null });
    try {
      const response = await loginUser({ email, password });
      setStoredMerchantToken(response.accessToken);
      set({
        accessToken: response.accessToken,
        user: response.user,
        isAuthLoading: false,
        authError: null,
        loginPassword: "",
      });
      return true;
    } catch (error) {
      set({
        isAuthLoading: false,
        authError: getApiErrorMessage(error, "Unable to log in. Please try again."),
      });
      return false;
    }
  },

  register: async () => {
    const email = get().signupEmail.trim().toLowerCase();
    const password = get().signupPassword;

    if (!email) {
      set({ authError: "Please enter your email address." });
      return false;
    }

    if (password.length < 6) {
      set({ authError: "Password must be at least 6 characters." });
      return false;
    }

    set({ isAuthLoading: true, authError: null });
    try {
      const response = await registerUser({ email, password, role: "MERCHANT" });
      setStoredMerchantToken(response.accessToken);
      set({
        accessToken: response.accessToken,
        user: response.user,
        isAuthLoading: false,
        authError: null,
        signupStep: "details",
        signupPassword: "",
      });
      return true;
    } catch (error) {
      set({
        isAuthLoading: false,
        authError: getApiErrorMessage(error, "Unable to create account. Please try again."),
      });
      return false;
    }
  },

  fetchMe: async () => {
    const token = get().accessToken ?? getStoredMerchantToken();
    if (!token) {
      set({ user: null, accessToken: null });
      return null;
    }

    try {
      const { user } = await fetchCurrentUser();
      set({ user, accessToken: token });
      return user;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setStoredMerchantToken(null);
        set({ user: null, accessToken: null });
      }
      return null;
    }
  },

  logout: () => {
    setStoredMerchantToken(null);
    set({
      user: null,
      accessToken: null,
      isAuthLoading: false,
      ...initialFormState,
    });
  },

  resetAuth: () => set({ ...initialFormState }),
}));
