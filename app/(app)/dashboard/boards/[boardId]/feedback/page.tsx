import { FeedbackTable } from "@/components/feedback/feedback-table"

export const metadata = {
  title: "Board Feedback | Echo",
  description: "Triage feedback items for this board.",
}

export default async function BoardFeedbackPage({
  params,
}: {
  params: Promise<{ boardId: string }>
}) {
  const { boardId } = await params
  return <FeedbackTable boardId={boardId} boardTitle="Board" />
}
