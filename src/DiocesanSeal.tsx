type DiocesanSealProps = {
  size?: number
}

export default function DiocesanSeal({ size = 72 }: DiocesanSealProps) {
  return (
    <img
      src="/archdiocese-caceres-seal-128.png"
      alt="Archdiocese of Caceres coat of arms"
      width={size}
      height={size}
      className="object-contain"
    />
  )
}
