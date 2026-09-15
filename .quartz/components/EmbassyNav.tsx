import Search from "../quartz/components/Search"
import { pathToRoot } from "../quartz/util/path"
import { concatenateResources } from "../quartz/util/resources"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../quartz/components/types"

const SearchComponent = Search()

const EmbassyNav: QuartzComponent = (props: QuartzComponentProps) => {
  const baseDir = pathToRoot(props.fileData.slug!)

  return (
    <nav class="embassy-nav" aria-label="Site">
      <a class="embassy-nav__home" href={baseDir} aria-label="Home" title="Home">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3.1 2.8 10.4a1 1 0 0 0-.3.7V21a1 1 0 0 0 1 1h6.2v-6.5h4.6V22H20.5a1 1 0 0 0 1-1v-9.9a1 1 0 0 0-.3-.7L12 3.1Z" />
        </svg>
      </a>
      <SearchComponent {...props} />
    </nav>
  )
}

EmbassyNav.css = concatenateResources(SearchComponent.css)
EmbassyNav.afterDOMLoaded = SearchComponent.afterDOMLoaded
EmbassyNav.beforeDOMLoaded = SearchComponent.beforeDOMLoaded

export default (() => EmbassyNav) satisfies QuartzComponentConstructor
