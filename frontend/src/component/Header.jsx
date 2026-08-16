import logo_img from "../assets/logo.jpg";

export default function Header() {
  return (
    <header className="h-24  flex justify-center items-center gap-4 px-6 bg-white ">
      <img
        src={logo_img}
        alt="Cheffy logo"
        className="w-18"
      />
      <h1 className="text-3xl text-green-700 font-bold">Mr.Cheffy</h1>
    </header>
  );
}