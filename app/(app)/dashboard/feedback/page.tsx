import { FeedbackTable } from "@/components/feedback/feedback-table"

export const metadata = {
  title: "Customer Feedback | Echo",
  description: "Browse, filter, and triage customer feedback suggestions across all boards.",
}

export default function AllFeedbackPage() {
  return <FeedbackTable />
}
