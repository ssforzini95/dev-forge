import Logo from '@/assets/DevForgeLogoCropped.png'

export default function BrandMark() {
  return (
    <a href="/frontend/public" className="flex items-center gap-2.75 no-underline text-ink">
      <img src={Logo} alt="Logo" width={600} className={'rounded-3xl'}/>
    </a>
  )
}
