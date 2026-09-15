import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import EmbassyFooter from "./components/EmbassyFooter"
import EmbassyNav from "./components/EmbassyNav"

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [EmbassyNav()],
  afterBody: [],
  footer: EmbassyFooter(),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [Component.DesktopOnly(Component.Explorer())],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [Component.DesktopOnly(Component.Explorer())],
  right: [],
}
