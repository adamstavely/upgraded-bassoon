import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '../../../tokens/tokens.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/doc.css'
import './mach1/mach1.css'
import Layout from './Layout.vue'
import 'virtual:group-icons.css'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'

// Markdown components
import IsoFigure from './components/IsoFigure.vue'
import CapabilityBar from './components/CapabilityBar.vue'
import CardGrid from './components/CardGrid.vue'
import ConceptCard from './components/ConceptCard.vue'
import StepList from './components/StepList.vue'
import StepItem from './components/StepItem.vue'
import DesignStats from './components/DesignStats.vue'
import DesignGallery from './components/DesignGallery.vue'
import DesignFindings from './components/DesignFindings.vue'
import ComponentProps from './components/ComponentProps.vue'
import ComponentUsage from './components/ComponentUsage.vue'
import ComponentTabs from './components/ComponentTabs.vue'

// MACH1 architecture: body blocks (the figures render in DocTop)
import Mach1Layers from './mach1/Mach1Layers.vue'
import Mach1Ways from './mach1/Mach1Ways.vue'
import Mach1FlowTiles from './mach1/Mach1FlowTiles.vue'
import Mach1PlatformList from './mach1/Mach1PlatformList.vue'
import Mach1Services from './mach1/Mach1Services.vue'
import Mach1Enterprise from './mach1/Mach1Enterprise.vue'
import Mach1ScenarioSteps from './mach1/Mach1ScenarioSteps.vue'

// Page layouts chosen by frontmatter.layout
import HomeEo from './layouts/HomeEo.vue'
import LearnIndex from './layouts/LearnIndex.vue'
import BlogIndex from './layouts/BlogIndex.vue'
import OpenIndex from './layouts/OpenIndex.vue'
import DesignIndex from './layouts/DesignIndex.vue'
import AgileIndex from './layouts/AgileIndex.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    enhanceAppWithTabs(app)
    const md = { IsoFigure, CapabilityBar, CardGrid, ConceptCard, StepList, StepItem, DesignStats, DesignGallery, DesignFindings, ComponentProps, ComponentUsage, ComponentPreview: ComponentTabs }
    for (const [name, c] of Object.entries(md)) app.component(name, c)
    const mach1 = { Mach1Layers, Mach1Ways, Mach1FlowTiles, Mach1PlatformList, Mach1Services, Mach1Enterprise, Mach1ScenarioSteps }
    for (const [name, c] of Object.entries(mach1)) app.component(name, c)

    app.component('home-eo', HomeEo)
    app.component('learn-index', LearnIndex)
    app.component('blog-index', BlogIndex)
    app.component('open-index', OpenIndex)
    app.component('design-index', DesignIndex)
    app.component('agile-index', AgileIndex)
  }
} satisfies Theme
