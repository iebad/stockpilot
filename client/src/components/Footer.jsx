import WordmarkFooter from "./WordmarkFooter";

const Footer = () => {
    const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#docs" },
      { label: "Support", href: "mailto:support@stockpilot.com" },
    ],
  },
];

    return (

        <WordmarkFooter
        name="STOCKPILOT"
        year={2026}
        description="A smarter way to manage your inventory and grow your business."
        email="support@stockpilot.com"
        status="All systems normal"
        columns={footerColumns}
        credit={{ label: "Back to top ↑", href: "#top" }}
        />

        // <footer className="dark:bg-[#050505] bg-[#f1f1f1]">

        //     <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">

        //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">

        //             {/* Brand */}
        //             <div className="lg:col-span-2">

        //                 <Link to="/" className="flex items-center gap-2 w-fit">
        //                         <img className="size-10 sm:size-15" src="./src/public/images/stockpilot-icon.png" alt="StockPilot Image" />
        //                         <div className="stockpilot text-2xl sm:text-3xl tracking-tighter text-[#050505] dark:text-[#f1f1f1]">stockpilot</div>
        //                 </Link>

        //                 <p className="text-[#050505] dark:text-[#f1f1f1] text-sm leading-7 mt-6 max-w-sm">
        //                     Simplify inventory management, track sales,
        //                     and understand your business performance
        //                     with everything in one place.
        //                 </p>

        //             </div>

        //             {/* Quick Links */}
        //             <div>
        //                 <h3 className="font-semibold text-[#050505] dark:text-[#f1f1f1] mb-6">
        //                     Quick Links
        //                 </h3>

        //                 <ul className="space-y-4 text-sm text-[#050505] dark:text-[#f1f1f1]">
        //                     <li>
        //                         <Link to="/" className="hover:text-[#019c59] transition">
        //                             Home
        //                         </Link>
        //                     </li>

        //                     <li>
        //                         <a href="/#features" className="hover:text-[#019c59] transition">
        //                             Features
        //                         </a>
        //                     </li>

        //                     <li>
        //                         <a href="/#how-it-works" className="hover:text-[#019c59] transition">
        //                             How It Works
        //                         </a>
        //                     </li>
        //                 </ul>
        //             </div>

        //             {/* Account */}
        //             <div>
        //                 <h3 className="font-semibold text-[#050505] dark:text-[#f1f1f1] mb-6">
        //                     Account
        //                 </h3>

        //                 <ul className="space-y-4 text-sm text-[#050505] dark:text-[#f1f1f1]">
        //                     <li>
        //                         <Link to="/login" className="hover:text-[#019c59] transition">
        //                             Login
        //                         </Link>
        //                     </li>

        //                     <li>
        //                         <Link to="/register" className="hover:text-[#019c59] transition">
        //                             Create Account
        //                         </Link>
        //                     </li>

        //                     <li>
        //                         <Link
        //                             to="/register"
        //                             className="inline-flex items-center gap-2 text-[#019c59] hover:text-[#050505] dark:hover:text-[#f1f1f1] transition"
        //                         >
        //                             Get Started <ArrowUpRight size={15} />
        //                         </Link>
        //                     </li>
        //                 </ul>
        //             </div>

        //         </div>

        //         {/* Bottom Footer */}
        //         <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">

        //             <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
        //                 © {new Date().getFullYear()} StockPilot. All rights reserved.
        //             </p>

        //             <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
        //                 Built for smarter business management.
        //             </p>

        //         </div>

        //     </div>

        // </footer>
    );
};

export default Footer;
