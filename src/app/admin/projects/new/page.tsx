import { Suspense } from "react";
import { AdminHeader, AdminLoading } from "@/components/admin/AdminHeader";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/auth";

export default function NewProjectPage() {
  return (
    <>
      <AdminHeader />
      <Suspense fallback={<AdminLoading />}>
        <NewProject />
      </Suspense>
    </>
  );
}

async function NewProject() {
  await requireAdmin();
  return <ProjectForm />;
}
