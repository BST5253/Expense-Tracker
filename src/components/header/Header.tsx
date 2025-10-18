import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
	{ href: "/", label: "Home" },
	{ href: "/expenses", label: "Expenses" },
	{ href: "/reports", label: "Reports" },
	{ href: "/settings", label: "Settings" },
];

const Header: React.FC = () => {
	const [open, setOpen] = useState(false);
	const navRef = useRef<HTMLElement | null>(null);

	// Close on Escape and when clicking outside
	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === "Escape") setOpen(false);
		}
		function onClick(e: MouseEvent) {
			if (!open) return;
			const target = e.target as Node;
			if (navRef.current && !navRef.current.contains(target))
				setOpen(false);
		}
		document.addEventListener("keydown", onKey);
		document.addEventListener("click", onClick);
		return () => {
			document.removeEventListener("keydown", onKey);
			document.removeEventListener("click", onClick);
		};
	}, [open]);

	return (
		<header
			className="w-full bg-white border-b border-slate-200 sticky top-0 z-50"
			role="banner"
		>
			<div className="max-w-6xl mx-auto h-16 flex items-center justify-between px-4">
				<div className="flex items-center">
					<Link
						href="/"
						className="text-slate-900 font-semibold text-lg"
						aria-label="Expense Tracker - Home"
					>
						Expense Tracker
					</Link>
				</div>

				<button
					className="inline-flex items-center justify-center w-10 h-10 md:hidden rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-400"
					aria-controls="main-navigation"
					aria-expanded={open}
					aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen((v) => !v)}
				>
					{/* Hamburger decorative lines */}
					<span className="relative w-5 h-px bg-slate-900 block">
						<span className="absolute left-0 top-[-6px] w-5 h-px bg-slate-900 block" />
						<span className="absolute left-0 top-[6px] w-5 h-px bg-slate-900 block" />
					</span>
				</button>

				<nav
					id="main-navigation"
					ref={navRef}
					className={`items-center md:flex ${
						open ? "block" : "hidden"
					} w-full md:w-auto md:static absolute md:translate-y-0 left-0 right-0 top-16 bg-white md:bg-transparent border-b md:border-0 md:pb-0 pb-4 md:pt-0 pt-0`}
					role="navigation"
					aria-label="Main navigation"
				>
					<ul className="flex flex-col md:flex-row md:gap-4 gap-0 md:items-center md:space-x-4 px-4 md:px-0">
						{NAV_LINKS.map((link) => (
							<li
								key={link.href}
								className="w-full md:w-auto"
							>
								<Link
									href={link.href}
									className="block text-slate-900 rounded-md px-2 py-2 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
									onClick={() => setOpen(false)}
								>
									{link.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
};

export default Header;
