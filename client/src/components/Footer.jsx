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
        year={new Date().getFullYear()}
        description="A smarter way to manage your inventory and grow your business."
        email="support@stockpilot.com"
        status="All systems normal"
        columns={footerColumns}
        credit={{
          label: "Back to top ↑",
          onClick: () => document.documentElement.scrollTo({ top: 0, behavior: "smooth"})
        }}
        />

    );
};

export default Footer;
