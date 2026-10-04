import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preschool Franchise in India | Motherhood Preschool & Daycare",
  description: "Start your own preschool with Motherhood Preschool & Daycare. Explore our preschool franchise opportunity with setup, training, marketing, and admission support in India.",
  keywords: "preschool franchise, best preschool franchise in India, preschool franchise opportunity, start your own preschool, low investment preschool franchise, Montessori preschool franchise, preschool and daycare franchise, daycare franchise in India, no royalty preschool franchise, preschool franchise investment, preschool business opportunity, preschool setup support, preschool franchise training, preschool marketing support, affordable preschool franchise, Motherhood Preschool and Daycare franchise",
};

export default function FranchiseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
