import { HeroSection } from '@/components/sections/HeroSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { StackSection } from '@/components/sections/StackSection'
import { ActivitySection } from '@/components/sections/ActivitySection'
import { PlaygroundSection } from '@/components/sections/PlaygroundSection'
import { ArcadeSection } from '@/components/sections/ArcadeSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { FooterSection } from '@/components/sections/FooterSection'

const HomePage = () => (
  <>
    <HeroSection />
    <ProjectsSection />
    <StackSection />
    <ActivitySection />
    <PlaygroundSection />
    <ArcadeSection />
    <AboutSection />
    <ContactSection />
    <FooterSection />
  </>
)

export default HomePage
