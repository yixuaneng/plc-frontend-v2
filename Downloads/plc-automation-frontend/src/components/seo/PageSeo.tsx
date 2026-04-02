import { Helmet } from "react-helmet";

type PageSeoProps = {
  title: string;
  description: string;
};

const defaultTitleSuffix = "PLC Automation";

export default function PageSeo({ title, description }: PageSeoProps) {
  const fullTitle = `${title} | ${defaultTitleSuffix}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}
