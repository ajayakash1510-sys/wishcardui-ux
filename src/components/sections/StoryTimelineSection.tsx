import React from 'react';
import { TimelineMilestone } from '../../types/prototype';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';
import { ImagePlaceholder } from '../ImagePlaceholder';

interface StoryTimelineSectionProps {
  milestones: TimelineMilestone[];
  onUpdateMilestone: (
    id: string,
    patch: Partial<Pick<TimelineMilestone, 'dateOrYear' | 'heading' | 'description' | 'imageDataUrl'>>
  ) => void;
}

export const StoryTimelineSection: React.FC<StoryTimelineSectionProps> = ({
  milestones,
  onUpdateMilestone,
}) => {
  return (
    <section
      id="our-story"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="02"
          title="Our Story"
          subtitle="Five milestone cards arranged chronologically. Click any field to edit labels or add descriptions later."
        />

        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Vertical timeline hairline */}
          <div
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-px bg-[#2A1F24]"
            aria-hidden="true"
          />

          {milestones.map((milestone, index) => (
            <article
              key={milestone.id}
              className="relative bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-8 transition-colors duration-150 hover:border-[#3D2D34]"
            >
              {/* Timeline marker */}
              <div
                className="absolute -left-[22px] sm:-left-[34px] top-8 w-3.5 h-3.5 rounded-full bg-[#6A1D30] border-2 border-[#D8BE8D]"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Text column */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#C88F88]">
                    <span className="font-mono tabular-nums text-[#D8BE8D]">
                      Milestone {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Timeline Entry</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="block text-xs text-[#A69994]">
                        Date or Year
                      </label>
                      <EditableText
                        value={milestone.dateOrYear}
                        onChange={(val) =>
                          onUpdateMilestone(milestone.id, { dateOrYear: val })
                        }
                        placeholder="[ Date or year ]"
                        ariaLabel={`Date or year for milestone ${index + 1}`}
                        className="text-sm font-medium text-[#D8BE8D]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs text-[#A69994]">
                        Short Heading
                      </label>
                      <EditableText
                        value={milestone.heading}
                        onChange={(val) =>
                          onUpdateMilestone(milestone.id, { heading: val })
                        }
                        placeholder="[ Milestone heading ]"
                        ariaLabel={`Heading for milestone ${index + 1}`}
                        className="font-display text-xl font-semibold text-[#F3EDE4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs text-[#A69994]">
                      Description Placeholder
                    </label>
                    <EditableText
                      value={milestone.description}
                      onChange={(val) =>
                        onUpdateMilestone(milestone.id, { description: val })
                      }
                      placeholder="[ Empty milestone description placeholder — add memory details later ]"
                      multiline
                      rows={3}
                      ariaLabel={`Description for ${milestone.heading}`}
                      className="text-sm"
                    />
                  </div>
                </div>

                {/* Optional small image placeholder */}
                <div className="lg:col-span-4 space-y-1.5">
                  <span className="block text-xs text-[#A69994]">
                    Optional Small Image
                  </span>
                  <ImagePlaceholder
                    imageDataUrl={milestone.imageDataUrl}
                    onChange={(dataUrl) =>
                      onUpdateMilestone(milestone.id, { imageDataUrl: dataUrl })
                    }
                    label={milestone.heading || `Milestone ${index + 1}`}
                    aspectClass="aspect-[4/3]"
                    compact
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
