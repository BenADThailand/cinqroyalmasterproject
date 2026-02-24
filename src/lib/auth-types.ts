import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string | null;
      email: string | null;
      image: string | null;
      role: string;
      phone: string | null;
      status: string;
    };
  }

  interface User {
    role?: string;
    phone?: string | null;
    status?: string;
  }
}
