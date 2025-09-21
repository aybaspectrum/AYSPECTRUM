import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
  ],
  callbacks: {
    async session({ session, token }: { session: any; token: any }) {
      if (session?.user && token?.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user, account }: { token: any; user?: any; account?: any }) {
      if (user) {
        token.id = user.id;
      }
      if (account?.provider === 'google') {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async signIn({ user, account, profile }: { user: any; account?: any; profile?: any }) {
      // Handle temporary data migration after successful sign-in
      if (account?.provider === 'google' && user?.id) {
        // TODO: Trigger migration in the client-side after redirect
        console.log(`User ${user.email} signed in successfully`);
      }
      return true;
    }
  },
  pages: {
    signIn: '/instafolio/upload', // Redirect to upload page for sign in
    error: '/instafolio', // Redirect to main page on error
  },
  events: {
    async signIn({ user }: { user: any }) {
      console.log(`User signed in: ${user.email}`);
    },
    async signOut({ session }: { session: any }) {
      console.log(`User signed out: ${session?.user?.email}`);
    }
  },
  session: {
    strategy: 'jwt' as const,
  },
  debug: process.env.NODE_ENV === 'development',
};