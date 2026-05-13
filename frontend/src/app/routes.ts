import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { HomePage } from "./components/HomePage";
import { SubjectPage } from "./components/SubjectPage";
import { TopicPage } from "./components/TopicPage";
import { Leaderboard } from "./components/Leaderboard";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "subject/:subjectId", Component: SubjectPage },
      { path: "subject/:subjectId/topic/:topicId", Component: TopicPage },
      { path: "leaderboard", Component: Leaderboard },
      { path: "*", Component: NotFound },
    ],
  },
]);
