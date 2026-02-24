import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { col, docRef, docToObj, query, where, limit, getDoc, getDocs } from "./db";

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

        // Find passport key by keyCode
        const pkSnap = await getDocs(
          query(col("passportKeys"), where("keyCode", "==", keyCode), limit(1))
        );
        if (pkSnap.empty) return null;

        const passportKey = docToObj(pkSnap.docs[0]);

        // Verify PIN
        const valid = await bcrypt.compare(pin, passportKey.pinHash as string);
        if (!valid) return null;

        // Fetch the user
        const userSnap = await getDoc(docRef("users", passportKey.userId as string));
        if (!userSnap.exists()) return null;

        const user = docToObj(userSnap);

        return {
          id: user.id,
          name: user.fullName as string,
          email: (user.email as string) || null,
          image: null,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        const userSnap = await getDoc(docRef("users", user.id as string));
        if (userSnap.exists()) {
          const dbUser = docToObj(userSnap);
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
