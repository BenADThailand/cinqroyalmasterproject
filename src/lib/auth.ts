import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "./db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  pages: {
    signIn: "/register",
  },
  providers: [
    Credentials({
      id: "passport-pin",
      name: "Passport PIN",
      credentials: {
        keyCode: { label: "Key Code", type: "text" },
        pin: { label: "PIN", type: "text" },
      },
      async authorize(credentials) {
        const keyCode = credentials?.keyCode as string;
        const pin = credentials?.pin as string;

        if (!keyCode || !pin) return null;

        // Find passport key with user
        const passportKey = await db.passportKey.findUnique({
          where: { keyCode },
          include: { user: true },
        });

        if (!passportKey) return null;

        // Verify PIN
        const valid = await bcrypt.compare(pin, passportKey.pinHash);
        if (!valid) return null;

        const user = passportKey.user;

        return {
          id: user.id,
          name: user.fullName,
          email: user.email,
          image: null,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        // Fetch full user data
        const dbUser = await db.user.findUnique({
          where: { id: user.id as string },
          select: { role: true, phone: true, status: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.phone = dbUser.phone;
          token.status = dbUser.status;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
        (session.user as any).phone = token.phone;
        (session.user as any).status = token.status;
      }
      return session;
    },
  },
});
