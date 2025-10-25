// import NextAuth from 'next-auth';
// import Github from 'next-auth/providers/github';

// export const {} = NextAuth any: any({
// providers :[Github],
// });

import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
});

export { handler as GET, handler as POST };
