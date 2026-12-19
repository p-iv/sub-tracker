import Image from "next/image";
import Link from "next/link";
import logo from "@/public/icon.png";
import SearchBar from "./SearchBar";
import CurrencySelect from "./CurrencySelect";
import ImportFile from "./ImportFile";
import NewSubButton from "./NewSubButton";
import UserAvatar from "./UserAvatar";

export default function MainHeader() {
  return (
    <header className="bg-slate-900 text-slate-50 flex justify-between items-center p-3">
      <Link
        href="/dashboard"
        className="flex items-center justify-center space-x-2 font-bold"
      >
        <Image src={logo} alt="Logo" width={48} height={48} />
        <p className="text-2xl">SubTracker</p>
      </Link>

      <nav className="flex space-x-4 p-2">
        <ul className="flex space-x-4">
          <li>
            <SearchBar />
          </li>
          <li>
            <CurrencySelect />
          </li>
          <li>
            <ImportFile />
          </li>
          <li>
            <NewSubButton />
          </li>
          <li>
            <UserAvatar />
          </li>
        </ul>
      </nav>
    </header>
  );
}
