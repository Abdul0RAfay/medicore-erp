import "server-only";

import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { connectDB } from "@/lib/db";
import { Organization } from "@/modules/organizations/models/organization.model";
import { User } from "@/modules/organizations/models/user.model";

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        await connectDB();
        const email = parsed.data.email.toLowerCase();
        const user = await User.findOne({ email }).select("+passwordHash");
        if (!user || user.status !== "active") return null;

        const valid = await compare(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        const organization = await Organization.findById(user.organizationId).lean();
        if (!organization || organization.status !== "active") return null;

        return {
          id: String(user._id),
          email: user.email,
          name: user.name,
          role: user.role,
          organizationId: String(organization._id),
          organizationName: organization.name,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.organizationId = user.organizationId;
        token.organizationName = user.organizationName;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        if (token.role) session.user.role = token.role;
        if (token.organizationId) session.user.organizationId = token.organizationId;
        if (token.organizationName) session.user.organizationName = token.organizationName;
      }
      return session;
    },
  },
});
