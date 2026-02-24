import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RegistrationData {
  role: string;
  fullName: string;
  referralCode: string;
  isReferral?: boolean;
}

interface AuthStore {
  registrationData: Partial<RegistrationData>;
  setRegistrationData: (data: Partial<RegistrationData>) => void;
  clearRegistrationData: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      registrationData: {},
      setRegistrationData: (data) =>
        set((state) => ({
          registrationData: { ...state.registrationData, ...data },
        })),
      clearRegistrationData: () =>
        set({ registrationData: {} }),
    }),
    {
      name: "cinq-royal-auth",
    }
  )
);
