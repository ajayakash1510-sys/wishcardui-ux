import React from 'react';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';
import { ImagePlaceholder } from '../ImagePlaceholder';

interface ThankYouSectionProps {
  message: string;
  imageDataUrl: string | null;
  onChangeMessage: (val: string) => void;
  onChangeImage: (dataUrl: string | null) => void;
}

export const ThankYouSection: React.FC<ThankYouSectionProps> = ({
  message,
  imageDataUrl,
  onChangeMessage,
  onChangeImage,
}) => {
  return (
    <section
      id="thank-you"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="08"
          title="A Little Thank You"
          subtitle="Dedicated gratitude section with a decorative illustration frame and a large personal message area."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Decorative Illustration / Optional Image Placeholder */}
          <div className="lg:col-span-5 bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between text-xs text-[#A69994]">
              <span className="text-[#C88F88]">Decorative Illustration</span>
              <span>Optional Upload</span>
            </div>

            {imageDataUrl ? (
              <ImagePlaceholder
                imageDataUrl={imageDataUrl}
                onChange={onChangeImage}
                label="Gratitude Illustration"
                aspectClass="aspect-[4/3] lg:flex-1"
              />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-6">
                {/* Tasteful Botanical / Editorial Line-Art SVG */}
                <svg
                  viewBox="0 0 200 180"
                  className="w-44 h-40 text-[#D8BE8D]"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="90"
                    r="66"
                    stroke="#34262B"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="100"
                    cy="90"
                    r="52"
                    stroke="#6A1D30"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M100 135 C100 105, 100 75, 100 48"
                    stroke="#D8BE8D"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M100 108 C80 104, 70 90, 74 78 C86 80, 96 92, 100 108 Z"
                    stroke="#C88F88"
                    strokeWidth="1.4"
                    fill="#171217"
                  />
                  <path
                    d="M100 94 C120 90, 130 76, 126 64 C114 66, 104 78, 100 94 Z"
                    stroke="#D8BE8D"
                    strokeWidth="1.4"
                    fill="#171217"
                  />
                  <path
                    d="M100 66 C90 56, 92 44, 100 38 C108 44, 110 56, 100 66 Z"
                    stroke="#E7D3AA"
                    strokeWidth="1.4"
                    fill="#6A1D30"
                    fillOpacity="0.45"
                  />
                </svg>

                <div className="w-full">
                  <ImagePlaceholder
                    imageDataUrl={imageDataUrl}
                    onChange={onChangeImage}
                    label="Replace with custom illustration"
                    aspectClass="h-24"
                    compact
                  />
                </div>
              </div>
            )}
          </div>

          {/* Large Empty Text Area for Personal Message */}
          <div className="lg:col-span-7 bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-[#241A1E] pb-4">
              <h3 className="font-display text-2xl font-semibold text-[#F3EDE4]">
                Gratitude Message Area
              </h3>
              <span className="text-xs text-[#C88F88]">Editable</span>
            </div>

            <label className="block text-xs text-[#A69994] pt-1">
              Personal Message Placeholder
            </label>
            <EditableText
              value={message}
              onChange={onChangeMessage}
              placeholder="[ Large empty text area — write your thank you message here later ]"
              multiline
              rows={9}
              ariaLabel="Thank you personal message area"
              className="text-sm sm:text-base flex-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
