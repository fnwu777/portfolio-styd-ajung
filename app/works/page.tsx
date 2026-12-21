import { getPublishedWorks } from "@/data/works";

export default function WorksPage() {
  const works = getPublishedWorks();

  return (
    <div className="flex flex-col gap-6 px-31.5 lg:px-12 pt-17.5">
      <h1 className="text-[48px] leading-tight font-extrabold">전체작업</h1>
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
        {works.map((work) => (
          <p key={work.slug}>{work.title}</p>
        ))}
      </div>
    </div>
  );
}
