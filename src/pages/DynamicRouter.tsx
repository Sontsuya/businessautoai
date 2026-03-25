import { useRoute } from "wouter";
import NotFound from "./not-found";
import { bestListsData, reviewsData, comparisonsData, guidesData, hubsData } from "@/lib/data";

import CategoryHub from "./templates/CategoryHub";
import BestToolsTemplate from "./templates/BestToolsTemplate";
import ReviewTemplate from "./templates/ReviewTemplate";
import ComparisonTemplate from "./templates/ComparisonTemplate";
import GuideTemplate from "./templates/GuideTemplate";

export default function DynamicRouter() {
  const [match, params] = useRoute("/:slug");
  
  if (!match || !params?.slug) return <NotFound />;
  
  const slug = params.slug;
  
  if (hubsData[slug]) return <CategoryHub slug={slug} />;
  if (bestListsData[slug]) return <BestToolsTemplate slug={slug} />;
  if (reviewsData[slug]) return <ReviewTemplate slug={slug} />;
  if (comparisonsData[slug]) return <ComparisonTemplate slug={slug} />;
  if (guidesData[slug]) return <GuideTemplate slug={slug} />;
  
  return <NotFound />;
}
