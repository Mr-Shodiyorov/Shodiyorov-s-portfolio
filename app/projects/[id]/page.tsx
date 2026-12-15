import projects from "../../projects";
import Portfolio from "../../portfolio";
export function generateStaticParams() {
  return projects.map(({ id }) => ({ id: String(id) }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <Portfolio archive initialId={Number((await params).id)} />;
}
