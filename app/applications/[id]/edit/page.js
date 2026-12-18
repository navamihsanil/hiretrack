"use client";
import { useParams, useRouter } from "next/navigation";
import { useApplications } from "@/context/ApplicationsContext";
import ApplicationForm from "@/components/ApplicationForm";
import Loader from "@/components/Loader";
import EmptyState from "@/components/EmptyState";

export default function EditApplicationPage() {
  const { id } = useParams();
  const router = useRouter();
  const { applications, loading, editApplication } = useApplications();
  const application = applications.find((a) => a.id === id);

  if (loading) return <Loader />;
  if (!application) {
    return <EmptyState title="Application not found" message="It may have been deleted." actionLabel="Back to list" actionHref="/applications" />;
  }

  const handleSubmit = async (data) => {
    await editApplication(id, data);
    router.push(`/applications/${id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Edit application</h1>
      <ApplicationForm initialData={application} onSubmit={handleSubmit} submitLabel="Update application" isNew={false} />
    </div>
  );
}
