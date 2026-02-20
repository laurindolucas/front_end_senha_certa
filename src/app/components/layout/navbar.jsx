import Avatar from "../ui/avatar";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-white">
      <h1 className="text-lg font-bold">VaultOne</h1>
      <Avatar name="Lucas" />
    </nav>
  );
}