import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import Instagram from "next-auth/providers/instagram";

const authSecret =
  process.env.AUTH_SECRET ||
  process.env.NEXTAUTH_SECRET ||
  "fallback-auth-secret-change-in-env";

function buildProviders() {
  const list = [];

  if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
    list.push(
      Google({
        clientId: process.env.AUTH_GOOGLE_ID,
        clientSecret: process.env.AUTH_GOOGLE_SECRET,
      })
    );
  }

  if (process.env.AUTH_FACEBOOK_ID && process.env.AUTH_FACEBOOK_SECRET) {
    list.push(
      Facebook({
        clientId: process.env.AUTH_FACEBOOK_ID,
        clientSecret: process.env.AUTH_FACEBOOK_SECRET,
      })
    );
  }

  if (process.env.AUTH_INSTAGRAM_ID && process.env.AUTH_INSTAGRAM_SECRET) {
    list.push(
      Instagram({
        clientId: process.env.AUTH_INSTAGRAM_ID,
        clientSecret: process.env.AUTH_INSTAGRAM_SECRET,
      })
    );
  }

  if (!process.env.AUTH_GOOGLE_ID || !process.env.AUTH_GOOGLE_SECRET) {
    console.warn("[auth] Google provider env missing");
  }
  console.log("[auth] Providers enabled:", list.map((p) => p.id));

  return list;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: authSecret,
  trustHost: true,
  providers: buildProviders(),
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
        token.provider = account.provider;
        token.idToken = account.id_token;
        token.providerAccountId = account.providerAccountId;
      }
      if (profile) {
        if (profile.picture) token.picture = profile.picture;
        if (profile.email) token.email = profile.email;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.provider = token.provider;
      session.idToken = token.idToken;
      session.providerAccountId = token.providerAccountId;
      if (token.picture && session.user) session.user.image = token.picture;
      return session;
    },
  },
});
