import React from 'react';
import { PhotoMemoryCard } from '../../types/prototype';
import { SectionHeader } from '../SectionHeader';
import { ImagePlaceholder } from '../ImagePlaceholder';
import { EditableText } from '../EditableText';

interface PhotoMemoriesSectionProps {
  photos: PhotoMemoryCard[];
  onUpdatePhoto: (
    id: string,
    patch: Partial<Pick<PhotoMemoryCard, 'title' | 'caption' | 'imageDataUrl'>>
  ) => void;
}

export const PhotoMemoriesSection: React.FC<PhotoMemoriesSectionProps> = ({
  photos,
  onUpdatePhoto,
}) => {
  return (
    <section
      id="photo-memories"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="03"
          title="Photo Memories"
          subtitle="Four replaceable photo frames. Select any frame to insert a photograph later and edit its title or caption."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {photos.map((photo, index) => (
            <article
              key={photo.id}
              className="bg-[#110D11] border border-[#2A1F24] rounded-2xl p-5 sm:p-6 flex flex-col gap-5 hover:border-[#3D2D34] transition-colors duration-150"
            >
              <div className="flex items-center justify-between text-xs text-[#A69994]">
                <span className="font-mono tabular-nums text-[#D8BE8D]">
                  Photo {String(index + 1).padStart(2, '0')} of 04
                </span>
                <span>Replaceable Frame</span>
              </div>

              <ImagePlaceholder
                imageDataUrl={photo.imageDataUrl}
                onChange={(dataUrl) =>
                  onUpdatePhoto(photo.id, { imageDataUrl: dataUrl })
                }
                label={photo.title || `Photo ${index + 1}`}
                aspectClass="aspect-[4/3]"
              />

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs text-[#A69994]">
                    Photo Title Placeholder
                  </label>
                  <EditableText
                    value={photo.title}
                    onChange={(val) => onUpdatePhoto(photo.id, { title: val })}
                    placeholder="[ Photo title placeholder ]"
                    ariaLabel={`Photo title ${index + 1}`}
                    className="font-display text-xl font-semibold text-[#F3EDE4]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs text-[#A69994]">
                    Caption Placeholder
                  </label>
                  <EditableText
                    value={photo.caption}
                    onChange={(val) =>
                      onUpdatePhoto(photo.id, { caption: val })
                    }
                    placeholder="[ Empty caption placeholder — add photo caption later ]"
                    multiline
                    rows={2}
                    ariaLabel={`Caption for ${photo.title}`}
                    className="text-sm"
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
