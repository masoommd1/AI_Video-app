import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "./db";
import User from "@/model/user";
import bcrypt from "bcryptjs";

// All settings for NextAuth are inside this object
export const authOptions: NextAuthOptions = {

  // 👉 1. Providers = Login methods (Google, GitHub, Credentials etc.)
  providers: [
    CredentialsProvider({
      name: "Credentials", // This will show "Sign in with Credentials"

      // 👉 Inputs on login form
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "password" },
      },

      // 👉 authorize() runs when the user clicks LOGIN button
      async authorize(credentials) {

        // ❗ Step 1: Check if email & password are provided
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        try {
          // ❗ Step 2: Connect to the database
          await connectToDatabase();

          // ❗ Step 3: Find user by email
          const user = await User.findOne({ email: credentials.email });

          if (!user) {
            throw new Error("No user Found with this email!");
          }

          // ❗ Step 4: Compare password using bcrypt
          const isValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isValid) {
            throw new Error("Invalid Password");
          }

          // ❗ Step 5: Return user object → This logs user in
          return {
            id: user._id.toString(),
            email: user.email,
          };

        } catch (error) {
          console.log("Auth error", error);
          throw error;
        }
      },
    }),
  ],

  // 👉 2. Callbacks (control JWT + session)
  callbacks: {
    // 🔥 Runs when token is created or updated
    async jwt({ token, user }) {
      if (user) {
        // Save user ID into JWT token
        token.id = user.id;
      }
      return token;
    },

    // 🔥 Runs when session is returned to the browser
    async session({ session, token }) {
      if (session.user) {
        // Attach token.id → session.user.id (so frontend can access it)
        session.user.id = token.id as string;
      }
      return session;
    },
  },

  // 👉 3. Custom pages
  pages: {
    signIn: "/login",  // If user needs to login → go to /login
    error: "/login",   // If error → show on same page
  },

  // 👉 4. Session settings
  session: {
    strategy: "jwt",     // Use JWT instead of database session
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // 👉 5. Secret key for encryption
  secret: process.env.NEXTAUTH_SECRET,
};
