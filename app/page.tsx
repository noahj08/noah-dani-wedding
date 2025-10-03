import Hero from '@/components/Hero'
import Section from '@/components/Section'
import config from '@/lib/site'

export default function HomePage() {
  return (
    <div>
      <Hero />
      {/* Our Story (blank for now). To add content, set config.content.story */}
      {config.content.story ? (
        <Section title="Our Story" id="our-story">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            {config.content.story?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={config.content.story.image} alt="Our story" className="rounded-2xl w-full object-cover" />
            )}
            <p className="text-lg leading-relaxed">{config.content.story?.text}</p>
          </div>
        </Section>
      ) : null}

      <Section title="Photos">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={config.assets.couple} alt="The couple" className="rounded-xl w-full h-56 object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={config.assets.dog} alt="Beloved doggo" className="rounded-xl w-full h-56 object-cover" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={config.assets.gallery[0]} alt="Gallery" className="rounded-xl w-full h-56 object-cover" />
        </div>
      </Section>
    </div>
  )
}
