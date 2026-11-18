import { Feedback } from "./Feedback";

export type BoardStatus = "review" | "opened" | "in progress" | "closed";

export interface Board {
    id: string;
    title: string;
    status: BoardStatus;
    description: string;
    feedbacks: Feedback[];
}
