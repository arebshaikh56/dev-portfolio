import { notFound } from "next/navigation";
import { teamMembers } from "../../data/team";
import MemberProfile from "../../components/MemberProfile";

// ✅ params is a Promise in Next.js 15
interface TeamMemberPageProps {
  params: Promise<{ slug: string }>;
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params; // 👈 must await
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) return notFound();

  return <MemberProfile member={member} />;
}

// ✅ Pre-render all slugs
export async function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

// ✅ SEO metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // 👈 must await
  const member = teamMembers.find((m) => m.slug === slug);

  if (!member) {
    return { title: "Team Member Not Found" };
  }

  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio,
  };
}
