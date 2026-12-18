"use client";
import { useRouter } from "next/navigation";
import { useApplications } from "@/context/ApplicationsContext";
import ApplicationForm from "@/components/ApplicationForm";

export default function NewApplicationPage() {
  const router = useRouter();
  const { addApplication } = useApplications();

  const handleSubmit = async (data) => {
    const created = await addApplication(data);
    router.push(`/applications/${created.id}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Add application</h1>
        <p className="text-slate-500 dark:text-slate-400">Fill it in yourself, or let AI do it from the job description.</p>
      </div>
      <ApplicationForm onSubmit={handleSubmit} submitLabel="Save application" />
    </div>
  );
}
