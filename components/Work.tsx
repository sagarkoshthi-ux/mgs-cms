import Image from 'next/image'
import { ProjectData } from '../lib/types'

interface WorkProps {
  data: ProjectData[] | null
}

function isSvgUrl(url: string): boolean {
  return url.toLowerCase().includes('.svg') || url.toLowerCase().includes('svg')
}

const FALLBACK_PROJECTS: ProjectData[] = [
  {
    _id: 'w1',
    project_name: 'Terraware Collective',
    slug: { current: 'terraware-collective' },
    cover_image: {
      asset_url: '',
      alt_text: 'Terraware Collective',
      use_svg_background: true,
      bg_gradient: 'linear-gradient(135deg, #1A3329 0%, #2D4A3E 50%, #3D6B5A 100%)',
    },
    tags: ['Brand Identity', 'GTM'],
    description: '',
    case_study_url: '#',
    featured: true,
    grid_size: 'large',
    order: 1,
  },
  {
    _id: 'w2',
    project_name: 'Apex Studio',
    slug: { current: 'apex-studio' },
    cover_image: {
      asset_url: '',
      alt_text: 'Apex Studio',
      use_svg_background: true,
      bg_gradient: 'linear-gradient(135deg, #2A1F18 0%, #4A3020 100%)',
    },
    tags: ['Web Design'],
    description: '',
    case_study_url: '#',
    featured: false,
    grid_size: 'small',
    order: 2,
  },
  {
    _id: 'w3',
    project_name: 'Verdant Foods',
    slug: { current: 'verdant-foods' },
    cover_image: {
      asset_url: '',
      alt_text: 'Verdant Foods',
      use_svg_background: true,
      bg_gradient: 'linear-gradient(135deg, #0E1A16 0%, #1D3328 100%)',
    },
    tags: ['Brand', 'Content'],
    description: '',
    case_study_url: '#',
    featured: false,
    grid_size: 'small',
    order: 3,
  },
]

const FALLBACK_SVG_VISUALS: React.ReactNode[] = [
  <svg key="wv1" width="280" height="280" viewBox="0 0 280 280" fill="none">
    <circle cx="140" cy="140" r="120" stroke="rgba(200,217,211,0.15)" strokeWidth="1"/>
    <circle cx="140" cy="140" r="80" stroke="rgba(200,217,211,0.1)" strokeWidth="1"/>
    <path d="M60 210 L140 70 L220 210" stroke="rgba(200,217,211,0.4)" strokeWidth="2" fill="none"/>
    <circle cx="140" cy="70" r="6" fill="#C05A38"/>
  </svg>,
  <svg key="wv2" width="200" height="200" viewBox="0 0 200 200" fill="none">
    <rect x="30" y="30" width="140" height="140" stroke="rgba(184,164,140,0.2)" strokeWidth="1"/>
    <rect x="55" y="55" width="90" height="90" stroke="rgba(184,164,140,0.15)" strokeWidth="1"/>
    <rect x="80" y="80" width="40" height="40" fill="rgba(192,90,56,0.3)"/>
    <path d="M30 100 L170 100" stroke="rgba(184,164,140,0.1)" strokeWidth="0.5"/>
    <path d="M100 30 L100 170" stroke="rgba(184,164,140,0.1)" strokeWidth="0.5"/>
  </svg>,
  <svg key="wv3" width="200" height="200" viewBox="0 0 200 200" fill="none">
    <circle cx="100" cy="100" r="70" stroke="rgba(200,217,211,0.12)" strokeWidth="60"/>
    <circle cx="100" cy="100" r="25" fill="rgba(192,90,56,0.4)"/>
    <circle cx="100" cy="100" r="8" fill="rgba(247,243,238,0.6)"/>
  </svg>,
]

export default function Work({ data }: WorkProps) {
  const projects = (data && data.length > 0) ? data : FALLBACK_PROJECTS

  return (
    <section id="work">
      <div className="work-header">
        <div>
          <div className="section-label reveal">Selected Work</div>
          <h2 className="work-heading reveal reveal-delay-1">Brands we&apos;ve<br />helped <em>climb.</em></h2>
        </div>
        <a href="#cta" className="btn-primary reveal reveal-delay-2" style={{ alignSelf: 'flex-end' }}>
          <span>Start a project</span><span>→</span>
        </a>
      </div>

      <div className="work-grid">
        {projects.map((project, i) => {
          const isFeatured = project.featured || i === 0
          const hasImage = project.cover_image?.asset_url

          return (
            <div
              className="work-card"
              key={project._id}
              style={isFeatured ? { gridRow: 'span 2' } : undefined}
            >
              <div className="wc-bg">
                {hasImage ? (
                  isSvgUrl(project.cover_image.asset_url) ? (
                    <img
                      src={project.cover_image.asset_url}
                      alt={project.cover_image.alt_text}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                      <Image
                        src={project.cover_image.asset_url}
                        alt={project.cover_image.alt_text}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  )
                ) : (
                  <div
                    className="wc-visual"
                    style={{
                      background: project.cover_image?.bg_gradient ?? 'var(--sage)',
                    }}
                  >
                    {FALLBACK_SVG_VISUALS[i] ?? null}
                  </div>
                )}
              </div>
              <div className="wc-overlay"></div>
              <div className="wc-content">
                <div className="wc-tags-row">
                  {(project.tags ?? []).map((tag, ti) => (
                    <span className="wc-tag" key={ti}>{tag}</span>
                  ))}
                </div>
                <div
                  className="wc-title"
                  style={i > 0 ? { fontSize: '22px' } : undefined}
                >
                  {project.project_name.includes(' ') && i === 0
                    ? project.project_name.split(' ').reduce((acc: React.ReactNode[], word, wi, arr) => {
                        if (wi === Math.floor(arr.length / 2)) {
                          acc.push(<br key="br" />)
                        }
                        acc.push(wi > 0 && wi !== Math.floor(arr.length / 2) ? ' ' + word : word)
                        return acc
                      }, [])
                    : project.project_name
                  }
                </div>
                {project.html_file_url || project.case_study_url ? (
                  <a 
                    href={project.html_file_url ? `/preview?file=${encodeURIComponent(project.html_file_url)}` : project.case_study_url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="wc-link"
                  >
                    View case study{' '}
                    {i === 0 ? (
                      <svg width="10" height="10" viewBox="0 0 10 10">
                        <path d="M2 8 L8 2 M8 2 H4 M8 2 V6" stroke="#C05A38" strokeWidth="1.2" fill="none"/>
                      </svg>
                    ) : '→'}
                  </a>
                ) : (
                  <span className="wc-link">
                    View case study{' '}
                    {i === 0 ? (
                      <svg width="10" height="10" viewBox="0 0 10 10">
                        <path d="M2 8 L8 2 M8 2 H4 M8 2 V6" stroke="#C05A38" strokeWidth="1.2" fill="none"/>
                      </svg>
                    ) : '→'}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
