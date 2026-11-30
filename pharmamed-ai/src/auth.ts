import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import connectDb from "./config/db";
import User from "./models/user.model";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
providers: [
Credentials({
credentials: {
email: {
label: "Email",
type: "email",
},
password: {
label: "Password",
type: "password",
},
},
  async authorize(credentials) {
    await connectDb();

    const email = credentials?.email as string;
    const password = credentials?.password as string;

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("User does not exist");
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      throw new Error("Password doesn't match");
    }

    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      mobile: user.mobile,
    };
  },
}),

Google({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
}),

],

callbacks: {
  
async signIn({ user, account }) {
if (account?.provider === "google") {
await connectDb();

    let dbUser = await User.findOne({
      email: user.email,
    });

    if (!dbUser) {
      dbUser = await User.create({
        name: user.name,
        email: user.email,
        image: user.image,
      });
    }

    user.id = dbUser._id.toString();
    user.role = dbUser.role;

  }

  return true;
},

async jwt({ token, user, trigger, session }) {
  if (user) {
    token.id = user.id;
    token.name = user.name;
    token.email = user.email;
    token.role = user.role;
  }

  if (trigger === "update" && session) {
    if (session.role !== undefined) {
      token.role = session.role;
    }

    if (session.mobile !== undefined) {
      token.mobile = session.mobile;
    }
  }

  return token;
},

async session({ session, token }) {
  if (session.user) {
    session.user.id = token.id as string;
    session.user.name = token.name as string;
    session.user.email = token.email as string;
    session.user.role = token.role as string;
  }

  return session;
},

},

pages: {
signIn: "/login",
error: "/login",
},

session: {
strategy: "jwt",
maxAge: 24 * 60 * 60,
},

secret: process.env.AUTH_SECRET,
});
