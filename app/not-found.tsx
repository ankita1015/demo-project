import Link from "next/link";
import { PageHead } from "@/components/Blocks";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found">This page doesn’t exist or has moved.</PageHead>
      <div className="wrap section"><Link className="btn btn-green" href="/">Go to the home page</Link></div>
    </>
  );
}
