import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, MapPin, X } from 'lucide-react';
import { HIGHLIGHT_EXTRA_PROJECTS, PROJECTS, ProjectItem } from '../data/expoFusionData';
import { MediaImage } from './MediaImage';
import { SectionHeading } from './SectionHeading';

const FILTERS = [
  'All Projects',
  'Exhibition Stalls',
  'Corporate Events',
  'Branding',
  'India',
  'International',
] as const;

type FilterOption = (typeof FILTERS)[number];

interface PortfolioSectionProps {
  selectedProjectModalId: string | null;
  onSelectProjectModalId: (id: string | null) => void;
  onEnquireSimilar: (project: ProjectItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  selectedProjectModalId,
  onSelectProjectModalId,
  onEnquireSimilar,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Projects');
  const [seoExpanded, setSeoExpanded] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return PROJECTS;
    if (activeFilter === 'Exhibition Stalls') {
      return PROJECTS.filter((p) => p.category === 'Exhibition Stalls' && !p.allProjectsOnly);
    }
    if (activeFilter === 'India' || activeFilter === 'International') {
      return PROJECTS.filter((p) => p.region === activeFilter);
    }
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const activeModalProject = useMemo(
    () =>
      [...PROJECTS, ...HIGHLIGHT_EXTRA_PROJECTS].find((p) => p.id === selectedProjectModalId) ||
      null,
    [selectedProjectModalId]
  );

  return (
    <>
      <section id="portfolio" className="scroll-mt-20 bg-[#042A5A] py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kickerTop="Portfolio"
              kickerGold="Selected Works"
              title="Exhibition & Event Masterpieces"
              theme="dark"
            />

            {/* Minimal Studio Underline Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-[#E8DCC8]/18"
              role="group"
              aria-label="Filter projects by category or region"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`relative pb-3 text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#F3ECE0]' : 'text-[#DDD0BA]/75 hover:text-[#F3ECE0]'
                    }`}
                  >
                    {filter}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#D4BA92]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Image-First Borderless Editorial Portfolio Grid */}
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProjectModalId(project.id)}
                  className={`relative ${
                    activeFilter === 'Branding' ? 'aspect-square' : 'aspect-[16/10]'
                  } w-full overflow-hidden bg-[#021734] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4BA92]`}
                >
                  <MediaImage
                    src={project.image}
                    alt={`${project.title} — ${project.category} in ${project.city}, ${project.country} by EXPOFUSION`}
                    fallbackTitle={project.title}
                    className={`h-full w-full object-cover ${
                      project.imagePosition || 'object-center'
                    } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between border-b border-[#E8DCC8]/18 pt-5 pb-6 transition-colors duration-200 group-hover:border-[#D4BA92]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#DDD0BA]/85">
                      <span className="font-medium text-[#D4BA92]">{project.category}</span>
                      <span aria-hidden="true" className="text-[#E8DCC8]/35">
                        ·
                      </span>
                      <span>
                        {project.city}, {project.country}
                      </span>
                      <span aria-hidden="true" className="text-[#E8DCC8]/35">
                        ·
                      </span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-[19px] font-medium leading-snug text-[#F3ECE0]">
                      <button
                        type="button"
                        onClick={() => onSelectProjectModalId(project.id)}
                        className="text-left transition-colors hover:text-[#D4BA92] cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-[14px] leading-[1.65] text-[#DDD0BA]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#F3ECE0] tabular-nums">
                      {project.category === 'Branding'
                        ? project.displayMeta || 'Outdoor Branding'
                        : `${project.sqm.toLocaleString()} ${
                            project.category === 'Corporate Events' ? 'Delegates' : 'SQM'
                          }`}
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectProjectModalId(project.id)}
                      className="inline-flex items-center gap-1 font-medium text-[#F3ECE0] transition-colors group-hover:text-[#D4BA92] cursor-pointer"
                    >
                      <span>Case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Expandable Editorial Capabilities Note */}
          <div className="mt-20 border-t border-[#E8DCC8]/18 pt-10">
            <h3 className="font-display text-[20px] font-medium text-[#F3ECE0]">
              What Makes EXPOFUSION an Integrated Exhibition Partner?
            </h3>
            <div className="mt-3 max-w-4xl space-y-3 text-[14.5px] leading-[1.75] text-[#DDD0BA]">
              <p>
                Whether you need custom exhibition stall design in Mumbai or Delhi NCR, a corporate
                conference stage in Hyderabad or Bengaluru, or a multi-country touring pavilion in
                Dubai or Hannover, EXPOFUSION delivers one unified production standard.
              </p>

              {seoExpanded && (
                <div className="space-y-3 pt-1">
                  <p>
                    Our 42,000 sq ft workshops fabricate wooden custom builds, Octanorm and Maxima
                    modular stands, double-deck pavilions, suspended lighting rings, and bespoke
                    retail millwork without outsourcing critical finishes.
                  </p>
                  <ul className="list-disc space-y-1.5 pl-5">
                    <li>100% in-house CNC, carpentry, metalwork, spray finishing, and print</li>
                    <li>Photo-real 3D concepts and transparent line-item BOQs in 3 working days</li>
                    <li>Organiser manual compliance, rigging engineering, and fire-code clearance</li>
                    <li>
                      Dedicated project manager on WhatsApp through build, show days, and dismantle
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSeoExpanded((prev) => !prev)}
              className="mt-4 inline-flex items-center gap-1.5 border-b border-[#D4BA92]/55 pb-0.5 text-[13.5px] font-medium text-[#D4BA92] transition-colors hover:border-[#F3ECE0] hover:text-[#F3ECE0] cursor-pointer"
            >
              <span>{seoExpanded ? 'Show less' : 'Read more'}</span>
              {seoExpanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Deep Logo Navy Production Standard Band */}
      <section className="relative isolate overflow-hidden border-t border-[#E8DCC8]/15 bg-[#021734] py-24 text-[#F3ECE0] lg:py-28">
        <div className="absolute inset-0 opacity-25">
          <MediaImage
            src="/images/expofusion/realHall1.jpg"
            alt="Completed exhibition hall builds by EXPOFUSION"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#021734]/95 via-[#042A5A]/80 to-[#021734]/95" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-col items-center px-6 text-center md:px-10">
          <p className="text-[13px] font-medium tracking-[0.06em] text-[#D4BA92]">
            In-House Workshop Standard · Noida &amp; Mumbai
          </p>
          <h2 className="mt-4 text-balance font-display text-[clamp(1.85rem,3.4vw,3rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#F3ECE0]">
            42,000 sq ft in-house production with an on-time handover guarantee.
          </h2>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.7] text-[#DDD0BA]">
            Locked build schedules with daily photographic progress updates — if we ever miss a
            committed handover window, the onsite crew cost is on us.
          </p>
          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#E8DCC8] px-7 py-3.5 text-[14px] font-medium text-[#042A5A] transition-colors duration-200 hover:bg-[#0268DA] hover:text-[#F3ECE0] whitespace-nowrap"
          >
            <span>Request Project Proposal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Project Case Study Modal (Dark Logo Navy & Warm Cream) */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#021229]/88 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => onSelectProjectModalId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#E8DCC8]/20 bg-[#042A5A] text-[#F3ECE0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onSelectProjectModalId(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DCC8]/35 bg-[#021734]/90 text-[#F3ECE0] backdrop-blur-xs transition-colors hover:border-[#E8DCC8] hover:bg-[#E8DCC8] hover:text-[#042A5A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className={`w-full bg-[#021734] ${
                activeModalProject.category === 'Branding'
                  ? 'flex max-h-[65vh] items-center justify-center overflow-hidden'
                  : 'aspect-[16/9]'
              }`}
            >
              <MediaImage
                src={activeModalProject.image}
                alt={`${activeModalProject.title} — ${activeModalProject.category} in ${activeModalProject.city}, ${activeModalProject.country} by EXPOFUSION`}
                className={
                  activeModalProject.category === 'Branding'
                    ? 'max-h-[65vh] w-full object-contain'
                    : `h-full w-full object-cover ${
                        activeModalProject.imagePosition || 'object-center'
                      }`
                }
              />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#DDD0BA]">
                <span className="font-medium text-[#D4BA92]">{activeModalProject.category}</span>
                <span aria-hidden="true" className="text-[#E8DCC8]/35">
                  ·
                </span>
                <span>{activeModalProject.industry}</span>
                <span aria-hidden="true" className="text-[#E8DCC8]/35">
                  ·
                </span>
                <span className="tabular-nums">{activeModalProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-[26px] font-medium text-[#F3ECE0]"
              >
                {activeModalProject.title}
              </h3>

              <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] text-[#DDD0BA]">
                <MapPin className="h-4 w-4 text-[#D4BA92]" aria-hidden="true" />
                {activeModalProject.city}, {activeModalProject.country}
              </p>

              <p className="mt-5 text-[15px] leading-[1.75] text-[#DDD0BA]">
                {activeModalProject.summary}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-6 border-y border-[#E8DCC8]/18 py-5 text-sm">
                <div>
                  <p className="text-[12px] text-[#D4BA92]">Client</p>
                  <p className="mt-1 font-display font-medium text-[#F3ECE0]">
                    {activeModalProject.client}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#D4BA92]">Scope</p>
                  <p className="mt-1 font-display font-medium text-[#F3ECE0]">
                    {activeModalProject.scope}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const proj = activeModalProject;
                    onSelectProjectModalId(null);
                    onEnquireSimilar(proj);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8DCC8] px-6 py-3 text-[13.5px] font-medium text-[#042A5A] transition-colors hover:bg-[#0268DA] hover:text-[#F3ECE0] cursor-pointer"
                >
                  <span>Enquire About a Similar Build</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProjectModalId(null)}
                  className="px-4 py-2 text-[13.5px] font-medium text-[#DDD0BA] transition-colors hover:text-[#F3ECE0] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
