import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Meridian-Quartz Configuration
 *
 * Key differences from vanilla Quartz:
 * - Content sourced from parent directory (workspace root)
 * - Meridian-specific ignore patterns
 * - Pre-configured for .quartz/ installation location
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "The Embassy",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: process.env.QUARTZ_BASE_URL ?? "wiki.embassy.community",
    ignorePatterns: [
      // Quartz infrastructure
      ".quartz/**",
      ".quartz-cache/**",

      // Meridian infrastructure
      ".meridian/**",

      // Development infrastructure
      ".github/**",
      ".git/**",
      ".gitignore",
      "node_modules/**",
      "package*.json",
      "yarn.lock",
      "tsconfig*.json",
      "*.config.{js,ts}",
      "vite.config.{js,ts}",
      "rollup.config.{js,ts}",
      "webpack.config.{js,ts}",

      // Build and temporary
      "dist/**",
      "build/**",
      "cache/**",
      "*.log",
      "tmp/**",
      "temp/**",
      ".cache/**",

      // IDE and system
      ".vscode/**",
      ".idea/**",
      "*.swp",
      "*.swo",
      ".DS_Store",
      "Thumbs.db",

      // Backup files
      "*~",
      "*.bak",
      "*.tmp",

      // Private content
      "private/**",
      "templates/**",
      ".obsidian/**",

      // Common documentation that shouldn't be published
      "CHANGELOG.md",
      "CONTRIBUTING.md",
      "INSTALL.md",
      "TODO.md",
      "ROADMAP.md",
    ],
    defaultDateType: "created",
    theme: {
      // Fontshare families loaded via custom.scss (not Google Fonts)
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        title: "system-ui",
        header: "system-ui",
        body: "system-ui",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#F7F2EA",
          lightgray: "#A3A3CC",
          gray: "#5C5C99",
          darkgray: "#292966",
          dark: "#292966",
          secondary: "#5C5C99",
          tertiary: "#A3A3CC",
          highlight: "rgba(41,41,102,0.08)",
          textHighlight: "rgba(163,163,204,0.45)",
        },
        darkMode: {
          light: "#F7F2EA",
          lightgray: "#A3A3CC",
          gray: "#5C5C99",
          darkgray: "#292966",
          dark: "#292966",
          secondary: "#5C5C99",
          tertiary: "#A3A3CC",
          highlight: "rgba(41,41,102,0.08)",
          textHighlight: "rgba(163,163,204,0.45)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({ priority: ["frontmatter", "filesystem"] }),
      Plugin.Latex({ renderEngine: "katex" }),
      Plugin.SyntaxHighlighting({
        theme: { light: "github-light", dark: "github-dark" },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({ enableSiteMap: true, enableRSS: true }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
