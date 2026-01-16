import { FC } from "react";

const Footer: FC = () => {
  return (
    <footer className="bg-orange-500 text-white p-5 text-center">
      Manav Market &copy; {new Date().getFullYear()} Tüm Hakları Saklıdır.
    </footer>
  );
};

export default Footer;