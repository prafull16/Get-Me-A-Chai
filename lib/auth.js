import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "github" || account.provider === "google") {
        try {
          await connectDb();

          // Check if the user already exists in MongoDB
          const currentUser = await User.findOne({ email: user.email });

          if (!currentUser) {
            // Create a simple default username from the email
            let baseUsername = user.email
              .split("@")[0]
              .toLowerCase()
              .replace(/[^a-z0-9_-]/g, "");

            if (!baseUsername) {
              baseUsername = "user";
            }

            let username = baseUsername;
            const existingUsername = await User.findOne({ username });
            if (existingUsername) {
              username = `${baseUsername}${Math.floor(100 + Math.random() * 900)}`;
            }

            await User.create({
              email: user.email,
              username: username,
              name: user.name || username,
              profilepic: user.image || "",
            });

            console.log("New user created:", username);
          }

          return true;
        } catch (error) {
          console.error("Error during signIn callback:", error);
          return false;
        }
      }
      return true;
    },

    async session({ session }) {
      try {
        await connectDb();
        const dbUser = await User.findOne({ email: session.user.email });

        if (dbUser) {
          session.user.username = dbUser.username;
          session.user.name = dbUser.name || dbUser.username;
        }
      } catch (error) {
        console.error("Error during session callback:", error);
      }

      return session;
    },
  },
};
