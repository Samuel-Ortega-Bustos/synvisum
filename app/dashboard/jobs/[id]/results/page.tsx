import { JobResultsContent } from "@/components/dashboard/jobs/job-results-content"

interface JobResultsPageProps {
  params: Promise<{ id: string }>
}

export default async function JobResultsPage({ params }: JobResultsPageProps) {
  const { id } = await params

  return <JobResultsContent id={id} />
}
