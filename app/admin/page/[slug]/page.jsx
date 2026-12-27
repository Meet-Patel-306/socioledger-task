export const instant = false;

import PuckEditor from "../../../../components/puck-builder/PuckEditor";

export default async function PageEditor({ params }) {
  const { slug } = await params;
  console.log("SLug ", slug);

  return <PuckEditor slug={slug} />;
}
