import NextAuth from "next-auth"
import GitHubProvider from "next-auth/providers/github"

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: "Ov23liMtLS2aBhCOT7SO",
      clientSecret: "57a51fb6c161218d459a1c412710ab343d064bcb"
    })
  ]
})

export { handler as GET, handler as POST }
