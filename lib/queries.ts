export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  site_title, site_tagline, email, website_url,
  instagram_url, linkedin_url, behance_url
}`

export const heroQuery = `*[_type == "hero"][0]{
  label, title_line_1, title_line_2, title_line_3,
  italic_words, description,
  primary_cta_label, primary_cta_url,
  secondary_cta_label, secondary_cta_url,
  stats[]{ number, label },
  background_mode, topo_enabled,
  "mountain_svg_url": mountain_svg.asset->url
}`

export const marqueeQuery = `*[_type == "marquee"] | order(order asc){ _id, text, order }`

export const aboutQuery = `*[_type == "about"][0]{
  section_label, heading, heading_emphasis_words,
  "sticky_visual_svg_url": sticky_visual_svg.asset->url,
  blocks[]{ _key, number, title, body }
}`

export const servicesQuery = `*[_type == "service"] | order(order asc){
  _id, number, title, description, tags, order,
  "icon_svg_url": icon_svg.asset->url
}`

export const processQuery = `*[_type == "processStep"] | order(order asc){
  _id, step_number, label, title, body, deliverables, order
}`

export const projectsQuery = `*[_type == "project"] | order(order asc){
  _id, project_name,
  slug{ current },
  cover_image{
    "asset_url": image.asset->url,
    alt_text, use_svg_background, bg_gradient
  },
  tags, description, case_study_url, 
  "html_file_url": htmlFile.asset->url,
  featured, grid_size, order
}`

export const testimonialQuery = `*[_type == "testimonial"][0]{
  quote, highlighted_words, name, role, avatar_initial, background_word
}`
