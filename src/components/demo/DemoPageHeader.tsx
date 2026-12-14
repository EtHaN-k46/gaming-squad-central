import Reveal from '@/components/demo/Reveal';

interface DemoPageHeaderProps {
  title: string;
  description: string;
}

const DemoPageHeader = ({ title, description }: DemoPageHeaderProps) => (
  <Reveal className="mb-10">
    <h1 className="font-display brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-3 tracking-tight">
      {title}
    </h1>
    <p className="text-brand-loam max-w-2xl leading-relaxed">{description}</p>
  </Reveal>
);

export default DemoPageHeader;
