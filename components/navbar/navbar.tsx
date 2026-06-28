import Link from "next/link";

const Navbar = () => {
    const options : { label: string; url: string }[] = [
        {
            label: "Technologies",
            url: "/technologies",
        },
        {
            label: "Projects",
            url: "/projects",
        }
    ]
  return (
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-6 z-30">
          <Link href={"/"}>
              <div className="text-3xl text-white font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
                  HP<span className="text-white">.</span>
              </div>
          </Link>

          <div className="flex gap-8 text-sm font-medium text-white/70">
              {options.map((option, index) => (
                  <Link key={index} href={option.url}>
                      <div className="hover:text-black transition-colors font-black">
                          {option.label}
                      </div>
                  </Link>
              ))}
          </div>
      </nav>
  );
};

export default Navbar;