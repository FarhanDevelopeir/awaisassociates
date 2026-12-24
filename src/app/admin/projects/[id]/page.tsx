import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminHeader, AdminLoading } from "@/components/admin/AdminHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/auth";
import type { ProjectRow } from "@/lib/types";

type EditProjectPageProps = { params: Promise<{ id: string }> };

export default function EditProjectPage({ params }: EditProjectPageProps) {
  return (
    <>
      <AdminHeader />
      <Suspense fallback={<AdminLoading />}>
        <EditProject params={params} />
      </Suspense>
    </>
  );
}

async function EditProject({ params }: EditProjectPageProps) {
  const supabase = await requireAdmin();
  const { id } = await params;
  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  return <ProjectForm key={id} project={data as ProjectRow} />;
}
