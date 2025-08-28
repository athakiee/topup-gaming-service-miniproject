import Product from "@/components/pages/product";
import "@/app/globals.css";
import { useRouter } from "next/router";
import DashboardLayout from "@/components/layouts";

export default function productSlug() {
  const router = useRouter();
  const { slug } = router.query;
  return (
    <DashboardLayout>
      <Product slug={slug} />
    </DashboardLayout>
  );
}
