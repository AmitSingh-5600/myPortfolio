import { links } from "../data";
function Navbar() {
  return (
    <nav className="fixed bg-white/50 z-20 w-full">
      <div className="px-8 py-2 md:flex items-baseline gap-8">
        <h1 className="text-5xl font-bold text-add-shadow">
          Web<span className="text-emerald-600">Dev</span>
        </h1>
        <div className="flex gap-4">
          {links.map((link) => {
            const { id, href, text } = link;
            return (
              <a
                key={id}
                href={href}
                className="capitalize text-lg tracking-wide text-gray-700 hover:text-emerald-600 text-add-shadow"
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
