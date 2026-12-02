import { COMMUNITY_LINK } from "@/config/constants";
import { notFound, redirect } from "next/navigation";

export default function Community() {

  if (!COMMUNITY_LINK) {
    notFound();
  }

  redirect(COMMUNITY_LINK);
}