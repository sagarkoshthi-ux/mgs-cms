export interface PortableTextSpan {
  _type: 'span'
  _key: string
  text: string
  marks: string[]
}
export interface PortableTextBlock {
  _type: 'block'
  _key: string
  style: string
  markDefs: unknown[]
  children: PortableTextSpan[]
}
export interface HeroStat { number: string; label: string }
export interface HeroData {
  label: string
  title_line_1: string
  title_line_2: string
  title_line_3: string
  italic_words: string[]
  description: string
  primary_cta_label: string
  primary_cta_url: string
  secondary_cta_label: string
  secondary_cta_url: string
  stats: HeroStat[]
  background_mode: string
  topo_enabled: boolean
  mountain_svg_url: string
}
export interface MarqueeItem { _id: string; text: string; order: number }
export interface AboutBlock {
  _key: string
  number: string
  title: string
  body: PortableTextBlock[]
}
export interface AboutData {
  section_label: string
  heading: string
  heading_emphasis_words: string[]
  sticky_visual_svg_url: string
  blocks: AboutBlock[]
}
export interface ServiceData {
  _id: string
  number: string
  icon_svg_url: string
  title: string
  description: string
  tags: string[]
  order: number
}
export interface ProcessStep {
  _id: string
  step_number: string
  label: string
  title: string
  body: PortableTextBlock[]
  deliverables: string[]
  order: number
}
export interface ProjectCoverImage {
  asset_url: string
  alt_text: string
  use_svg_background: boolean
  bg_gradient: string
}
export interface ProjectData {
  _id: string
  project_name: string
  slug: { current: string }
  cover_image: ProjectCoverImage
  tags: string[]
  description: string
  case_study_url?: string
  html_file_url?: string
  featured: boolean
  grid_size: string
  order: number
}
export interface TestimonialData {
  quote: string
  highlighted_words: string[]
  name: string
  role: string
  avatar_initial: string
  background_word: string
}
export interface SiteSettingsData {
  site_title: string
  site_tagline: string
  email: string
  website_url: string
  instagram_url: string
  linkedin_url: string
  behance_url: string
}
