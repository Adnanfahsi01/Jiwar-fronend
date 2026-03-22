import { Search } from "lucide-react";
import { Input } from "../ui/Input";

export const SearchBar = ({ value, onChange, placeholder }) => (
  <div className="relative">
    <Search className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
    <Input className="pl-11" value={value} onChange={onChange} placeholder={placeholder} />
  </div>
);
