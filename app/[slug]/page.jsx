import { Suspense } from "react";
import SitePage from "../../components/global/SitePage";

export default function Pages({ params }) {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <PageContent params={params} />
    </Suspense>
  );
}

async function PageContent({ params }) {
  const { slug } = await params;

  return <SitePage slug={slug} />;
}
