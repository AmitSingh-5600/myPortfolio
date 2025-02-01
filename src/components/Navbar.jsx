import { links } from "../data";
function Navbar() {
  return (
    <nav className="fixed bg-white/0 z-10">
      <div className="px-8 py-2 md:flex items-baseline gap-8">
        <h2 className="text-5xl font-bold">
          Web<span className="text-emerald-600">Dev</span>
        </h2>
        <div className="flex gap-4">
          {links.map((link) => {
            const { id, href, text } = link;
            return (
              <a
                key={id}
                href={href}
                className="capitalize text-lg tracking-wide text-gray-700 hover:text-emerald-600"
              >
                {text}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
