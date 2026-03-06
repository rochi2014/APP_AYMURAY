import logoImage from 'figma:asset/6e88065566268657961ba6bb64d8dc5140f6b7d7.png';

export function AgroRedLogo() {
  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      <img src={logoImage} alt="AgroRed Logo" className="w-28 h-28" />
      <div className="text-left">
        <h1 className="text-black text-3xl">AgroRed</h1>
        <p className="text-sm text-[#2d8659]">Conectamos el campo con el futuro</p>
      </div>
    </div>
  );
}