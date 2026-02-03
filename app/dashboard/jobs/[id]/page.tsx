import { JobMonitorContent } from "@/components/dashboard/jobs/job-monitor-content"

interface JobMonitorPageProps {
  params: Promise<{ id: string }>
}

export default async function JobMonitorPage({ params }: JobMonitorPageProps) {
  const { id } = await params

  return <JobMonitorContent id={id} />
}
