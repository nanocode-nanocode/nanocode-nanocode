const stage = process.env.SST_STAGE || "dev"

export default {
  url: stage === "production" ? "https://nanocode.ai" : `https://${stage}.nanocode.ai`,
  console: stage === "production" ? "https://nanocode.ai/auth" : `https://${stage}.nanocode.ai/auth`,
  email: "help@nanocode.ai",
  socialCard: "https://social-cards.sst.dev",
  github: "https://github.com/nanocode-nanocode/nanocode-nanocode",
  discord: "https://nanocode.ai/discord",
  headerLinks: [
    { name: "app.header.home", url: "/" },
    { name: "app.header.docs", url: "/docs/" },
  ],
}
