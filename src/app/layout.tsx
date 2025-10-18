import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const fontInter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	title: "Expense Tracker",
	description: "Track your expenses effortlessly with BST's Expense Tracker.",
	openGraph: {
		title: "Expense Tracker",
		description:
			"Track your expenses effortlessly with BST's Expense Tracker.",
		url: "https://bst-expense-tracker.vercel.app/",
		authors: ["Burhanuddin Tinwala"],
		siteName: "Expense Tracker",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				suppressHydrationWarning={true}
				className={`${fontInter.variable} font-inter !pointer-events-auto antialiased`}
			>
				<main>{children}</main>
			</body>
		</html>
	);
}
