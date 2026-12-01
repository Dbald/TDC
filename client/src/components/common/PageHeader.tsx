import Reveal from "./Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  lede?: string;
};

/** The opening block on every interior page. */
const PageHeader = ({ eyebrow, title, lede }: PageHeaderProps) => (
  <header className="pt-32 md:pt-40 pb-10 md:pb-12">
    <div className="container mx-auto px-4 md:px-6">
      <Reveal>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="display text-4xl md:text-6xl mb-6 max-w-4xl">{title}</h1>
        {lede && <p className="lede max-w-2xl">{lede}</p>}
      </Reveal>
    </div>
  </header>
);

export default PageHeader;
